// Usage: ELEVENLABS_WEBHOOK_SECRET=test-secret node scripts/test-elevenlabs-webhook.mjs [baseUrl]
// Start the site first with the SAME secret: ELEVENLABS_WEBHOOK_SECRET=test-secret npm run dev
import { createHmac } from "node:crypto";

const base = process.argv[2] || "http://localhost:3000";
const secret = process.env.ELEVENLABS_WEBHOOK_SECRET || "test-secret";
const url = `${base}/api/elevenlabs/post-call`;

const field = (value) => ({ value, rationale: "test" });
const payload = {
  type: "post_call_transcription",
  event_timestamp: Math.floor(Date.now() / 1000),
  data: {
    agent_id: "agent_4901m9mayrs2fqn8arrbsh8b42r2",
    conversation_id: "conv_test_123",
    transcript: [],
    metadata: { call_duration_secs: 187, phone_call: { external_number: "+14075550123" } },
    analysis: {
      call_successful: "success",
      transcript_summary: "Caller wants a deep clean for a 3 bed / 2 bath home in Kissimmee. <script>alert(1)</script>",
      data_collection_results: {
        caller_name: field("Jane Test"),
        callback_phone: field("407-555-0123"),
        email: field("jane@example.com"),
        service_city_or_zip: field("34741"),
        service_type: field("Deep Cleaning"),
        home_size: field("1,400 sq ft"),
        preferred_date_time: field("Saturday morning"),
        urgent_followup: field(true),
        lead_quality: field("hot"),
      },
    },
  },
};

function sign(body, ts = Math.floor(Date.now() / 1000), s = secret) {
  return `t=${ts},v0=${createHmac("sha256", s).update(`${ts}.${body}`).digest("hex")}`;
}

async function post(name, body, signature, expect) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "ElevenLabs-Signature": signature },
    body,
  });
  const text = (await res.text()).slice(0, 120);
  const ok = expect.includes(res.status);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: HTTP ${res.status} ${text}`);
  return ok;
}

const body = JSON.stringify(payload);
const results = [
  // 200 = emailed. 500/503 = signature passed but Resend isn't configured/failed locally (expected without a key).
  await post("valid signature passes verification", body, sign(body), [200, 500, 503]),
  await post("bad signature -> 401", body, sign(body, undefined, "wrong-secret"), [401]),
  await post("stale timestamp -> 401", body, sign(body, Math.floor(Date.now() / 1000) - 3600), [401]),
  await post("missing signature -> 401", body, "", [401]),
  await (async () => {
    const other = JSON.stringify({ ...payload, type: "post_call_audio" });
    return post("wrong type -> 200 ignored", other, sign(other), [200]);
  })(),
  await (async () => {
    const other = JSON.stringify({ ...payload, data: { ...payload.data, agent_id: "agent_other" } });
    return post("other agent -> 200 ignored", other, sign(other), [200]);
  })(),
];
process.exit(results.every(Boolean) ? 0 : 1);
