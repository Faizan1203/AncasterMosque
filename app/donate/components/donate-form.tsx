"use client";

import { useCallback, useState } from "react";

type DonateFormProps = {
  presetAmountsCad: readonly number[];
};

function formatPresetValue(amt: number) {
  return `$ ${amt}`;
}

export function DonateForm({ presetAmountsCad }: DonateFormProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [amount, setAmount] = useState("");

  const applyPreset = useCallback((amt: number) => {
    setSelectedPreset(amt);
    setAmount(formatPresetValue(amt));
  }, []);

  const onAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setAmount(next);
    const digits = next.replace(/[^\d.]/g, "");
    const num = parseFloat(digits);
    if (!Number.isFinite(num)) {
      setSelectedPreset(null);
      return;
    }
    const match = presetAmountsCad.find((p) => p === num);
    setSelectedPreset(match ?? null);
  };

  return (
    <form className="mt-10 space-y-5" method="post" action="#">
      <div>
        <div className="flex flex-wrap justify-center gap-3">
          {presetAmountsCad.map((amt) => {
            const isSelected = selectedPreset === amt;
            return (
              <button
                key={amt}
                type="button"
                onClick={() => applyPreset(amt)}
                className={`min-w-[4.5rem] cursor-pointer rounded-lg border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-green)] ${
                  isSelected
                    ? "border-[var(--color-green)] bg-[var(--color-green)] text-white shadow-sm hover:brightness-110 active:brightness-95"
                    : "border-[var(--color-tan-border)] bg-[var(--color-tan)] text-zinc-800 hover:border-[var(--color-green)]/50 hover:bg-[#ddd5c4] hover:shadow-md active:scale-[0.98]"
                }`}
              >
                ${amt}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-center text-xs font-medium text-zinc-500">
          Amount (CAD)
        </p>
      </div>

      <div>
        <label htmlFor="amount" className="text-xs font-semibold text-zinc-700">
          Amount (CAD)
        </label>
        <input
          id="amount"
          name="amount"
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={onAmountChange}
          placeholder="$ Enter amount"
          className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/80 px-4 py-3 text-sm outline-none ring-[var(--color-green)] transition placeholder:text-zinc-400 focus:border-[var(--color-green)] focus:bg-white focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="name" className="text-xs font-semibold text-zinc-700">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-[var(--color-green)] transition placeholder:text-zinc-400 focus:border-[var(--color-green)] focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-xs font-semibold text-zinc-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="your@email.com"
          className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-[var(--color-green)] transition placeholder:text-zinc-400 focus:border-[var(--color-green)] focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-xs font-semibold text-zinc-700">
          Message (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Leave a message or dedication"
          className="mt-1.5 w-full resize-y rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-[var(--color-green)] transition placeholder:text-zinc-400 focus:border-[var(--color-green)] focus:ring-2"
        />
      </div>
      <button
        type="submit"
        className="w-full cursor-pointer rounded-lg bg-[var(--color-gold)] py-3.5 text-sm font-semibold text-[var(--color-green-deep)] shadow transition hover:brightness-105"
      >
        Donate Now
      </button>
    </form>
  );
}
