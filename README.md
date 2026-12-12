This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Setup: quote emails (Resend)

Quote requests (including customer photos) are emailed through [Resend](https://resend.com) by `app/api/quote/route.ts`.

1. **Create an API key:** Resend dashboard → API Keys → Create API Key (sending access is enough).
2. **Verify the sending domain:** Resend → Domains → Add `lordcleaners.com`, then add the DNS records it shows (SPF/DKIM) at your DNS provider and wait for "Verified".
3. **Set environment variables in Vercel** (Project → Settings → Environment Variables), enabled for **Production** and **Preview**:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the key from step 1 (mark as Sensitive) |
   | `QUOTE_TO_EMAIL` | `lordkiqs@gmail.com` |
   | `QUOTE_FROM_EMAIL` | `Lord Cleaners <quotes@lordcleaners.com>` (must use the verified domain) |

4. Redeploy so the variables take effect. For local testing, copy `.env.example` to `.env.local` and fill it in. Never commit real keys.

If the variables are missing, the form tells visitors to email lordkiqs@gmail.com or call (407) 536-7428.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
