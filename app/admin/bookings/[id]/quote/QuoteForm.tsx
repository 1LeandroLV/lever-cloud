"use client";

import { FormEvent, useState } from "react";
import {
  FiCheckCircle,
  FiFileText,
  FiSend,
} from "react-icons/fi";

type QuoteFormProps = {
  bookingRequestId: number;
  customerName: string;
  customerEmail: string;
  company: string | null;
  service: string;
};

export default function QuoteForm({
  bookingRequestId,
  customerName,
  customerEmail,
  company,
  service,
}: QuoteFormProps) {
  const [title, setTitle] = useState(service);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [depositAmount, setDepositAmount] = useState("");

  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");
  const [sendError, setSendError] = useState("");

  const [createdQuoteId, setCreatedQuoteId] = useState<number | null>(null);
  const [quoteSent, setQuoteSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingRequestId,
          customerName,
          customerEmail,
          company,
          title,
          description,
          amount,
          depositAmount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Kunde inte skapa offerten.");
      }

      setCreatedQuoteId(data.quoteId);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Något gick fel.");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSendQuote() {
    if (!createdQuoteId) {
      return;
    }

    setSending(true);
    setSendError("");

    try {
      const response = await fetch(
        `/api/quotes/${createdQuoteId}/send`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Kunde inte skicka offerten."
        );
      }

      setQuoteSent(true);
    } catch (error) {
      if (error instanceof Error) {
        setSendError(error.message);
      } else {
        setSendError("Något gick fel när offerten skulle skickas.");
      }
    } finally {
      setSending(false);
    }
  }

  if (createdQuoteId) {
    return (
      <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <FiCheckCircle className="text-3xl text-emerald-600" />

        <h3 className="mt-4 text-xl font-black text-emerald-900">
          Offerten är skapad
        </h3>

        <p className="mt-2 text-sm leading-6 text-emerald-700">
          Offert #{createdQuoteId} har sparats och är kopplad till kunden.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a
            href={`/quote/${createdQuoteId}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-[#08223d] px-5 py-3 text-sm font-black text-white transition hover:bg-[#0d3154]"
          >
            Förhandsgranska offert
          </a>

          <button
            type="button"
            onClick={handleSendQuote}
            disabled={sending || quoteSent}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-black text-[#08223d] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {quoteSent ? (
              <>
                <FiCheckCircle />
                Offert skickad
              </>
            ) : (
              <>
                <FiSend />
                {sending ? "Skickar..." : "Skicka offert till kund"}
              </>
            )}
          </button>
        </div>

        {quoteSent && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-4">
            <p className="font-black text-emerald-800">
              Offerten har skickats!
            </p>

            <p className="mt-1 text-sm text-emerald-700">
              Ett mejl har skickats till {customerEmail}.
            </p>
          </div>
        )}

        {sendError && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
            {sendError}
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="title"
          className="text-sm font-black text-[#08223d]"
        >
          Offerttitel
        </label>

        <input
          id="title"
          type="text"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-cyan-500"
          placeholder="Exempel: Premium hemsida"
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="text-sm font-black text-[#08223d]"
        >
          Beskrivning
        </label>

        <textarea
          id="description"
          required
          rows={6}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-cyan-500"
          placeholder="Beskriv vad som ingår i offerten..."
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="amount"
            className="text-sm font-black text-[#08223d]"
          >
            Totalpris (kr)
          </label>

          <input
            id="amount"
            type="number"
            required
            min="1"
            step="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-cyan-500"
            placeholder="15000"
          />
        </div>

        <div>
          <label
            htmlFor="depositAmount"
            className="text-sm font-black text-[#08223d]"
          >
            Förskott (kr)
          </label>

          <input
            id="depositAmount"
            type="number"
            min="0"
            step="1"
            value={depositAmount}
            onChange={(event) => setDepositAmount(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-cyan-500"
            placeholder="5000"
          />
        </div>
      </div>

      {amount && (
        <div className="rounded-xl bg-slate-50 p-4 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Totalpris</span>

            <span className="font-black">
              {Number(amount || 0).toLocaleString("sv-SE")} kr
            </span>
          </div>

          <div className="mt-2 flex justify-between gap-4">
            <span className="text-slate-500">Förskott</span>

            <span className="font-black">
              {Number(depositAmount || 0).toLocaleString("sv-SE")} kr
            </span>
          </div>

          <div className="mt-3 border-t border-slate-200 pt-3">
            <div className="flex justify-between gap-4">
              <span className="font-bold text-slate-600">
                Återstående
              </span>

              <span className="font-black text-[#08223d]">
                {Math.max(
                  Number(amount || 0) -
                    Number(depositAmount || 0),
                  0
                ).toLocaleString("sv-SE")}{" "}
                kr
              </span>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-4 text-sm font-black text-[#08223d] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <FiFileText />

        {loading ? "Skapar offert..." : "Skapa offert"}
      </button>
    </form>
  );
}