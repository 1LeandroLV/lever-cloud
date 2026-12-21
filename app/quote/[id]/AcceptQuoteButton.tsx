"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiCheckCircle } from "react-icons/fi";

type AcceptQuoteButtonProps = {
  quoteId: number;
};

export default function AcceptQuoteButton({
  quoteId,
}: AcceptQuoteButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function acceptQuote() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`/api/quotes/${quoteId}/accept`, {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Kunde inte acceptera offerten.");
      }

      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Något gick fel när offerten skulle accepteras."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-7">
      <button
        type="button"
        onClick={acceptQuote}
        disabled={loading}
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-300 px-6 py-4 text-sm font-black text-[#08223d] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <FiCheckCircle />

        {loading ? "Accepterar..." : "Acceptera offert"}
      </button>

      {error && (
        <p className="mt-3 text-center text-xs font-bold text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}