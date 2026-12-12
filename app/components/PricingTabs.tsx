"use client";

import { useRef, useState, KeyboardEvent } from "react";
import {
  AIRBNB_ADDONS,
  SQFT_TIERS,
  formatPrice,
  tierPriceText,
  type ServiceId,
} from "@/lib/pricing";

const TABS: { id: ServiceId; label: string }[] = [
  { id: "standard", label: "Standard" },
  { id: "deep", label: "Deep" },
  { id: "moveInOut", label: "Move In/Out" },
  { id: "airbnb", label: "Airbnb" },
];

/** Phone version of the price table: one service at a time. */
export default function PricingTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Choose a service" className="grid grid-cols-4 gap-1 bg-secondary-light-blue p-1">
        {TABS.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`price-tab-${tab.id}`}
            aria-selected={active === i}
            aria-controls={`price-panel-${tab.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
            className={`rounded-full px-1 py-2.5 text-xs font-bold ${
              active === i ? "bg-primary-blue text-white" : "text-neutral-dark"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {TABS.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`price-panel-${tab.id}`}
          aria-labelledby={`price-tab-${tab.id}`}
          hidden={active !== i}
        >
          <dl className="divide-y divide-neutral-light">
            {SQFT_TIERS.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                <dt className="text-neutral-dark">{t.label}</dt>
                <dd className="font-bold text-primary-blue">{tierPriceText(t, tab.id)}</dd>
              </div>
            ))}
          </dl>
          {tab.id === "airbnb" && (
            <p className="border-t border-neutral-light px-4 py-2 text-xs text-neutral-gray">
              Optional add-ons: linens +{formatPrice(AIRBNB_ADDONS.linens)}, restock +
              {formatPrice(AIRBNB_ADDONS.supplyRestock)}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
