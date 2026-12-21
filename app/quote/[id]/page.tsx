import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import {
  FiCheckCircle,
  FiCreditCard,
  FiFileText,
  FiShield,
} from "react-icons/fi";
import AcceptQuoteButton from "./AcceptQuoteButton";

type QuotePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function QuotePage({ params }: QuotePageProps) {
  const { id } = await params;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !secretKey) {
    throw new Error("Supabase-konfiguration saknas.");
  }

  const supabaseAdmin = createClient(supabaseUrl, secretKey);

  const { data: quote, error } = await supabaseAdmin
    .from("quotes")
    .select(
      `
      id,
      customer_name,
      customer_email,
      company,
      title,
      description,
      amount,
      deposit_amount,
      remaining_amount,
      status,
      payment_status,
      accepted_at,
      created_at
      `
    )
    .eq("id", id)
    .single();

  if (error || !quote) {
    notFound();
  }

  const totalAmount = quote.amount / 100;
  const depositAmount = quote.deposit_amount / 100;
  const remainingAmount = quote.remaining_amount / 100;

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("sv-SE", {
      style: "currency",
      currency: "SEK",
      maximumFractionDigits: 0,
    }).format(amount);

  const isAccepted = quote.status === "accepted";

  return (
    <main className="min-h-screen bg-[#f5f8fb] text-[#08223d]">
      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#071b2f] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-6">
          <div>
            <p className="text-xl font-black tracking-tight">
              Lever<span className="text-cyan-300">Cloud</span>
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Digitala lösningar för moderna företag
            </p>
          </div>

          <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold text-cyan-200">
            Offert #{quote.id}
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <section className="px-5 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[1.3fr_0.7fr]">
          {/* MAIN QUOTE */}
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
            <div className="border-b border-slate-100 bg-gradient-to-r from-white to-cyan-50/50 p-7 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-xl text-cyan-600">
                  <FiFileText />
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-600">
                    Din offert
                  </p>

                  <h1 className="mt-2 text-3xl font-black tracking-tight text-[#08223d] sm:text-4xl">
                    {quote.title}
                  </h1>

                  <p className="mt-3 text-sm text-slate-500">
                    För {quote.customer_name}
                    {quote.company ? ` · ${quote.company}` : ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7 sm:p-8">
              <div>
                <h2 className="text-sm font-black uppercase tracking-[0.16em] text-slate-400">
                  Omfattning
                </h2>

                <p className="mt-4 whitespace-pre-line text-base leading-8 text-slate-600">
                  {quote.description}
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                    Totalpris
                  </p>

                  <p className="mt-2 text-2xl font-black text-[#08223d]">
                    {formatPrice(totalAmount)}
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-100 bg-cyan-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-700">
                    Förskott
                  </p>

                  <p className="mt-2 text-2xl font-black text-[#08223d]">
                    {formatPrice(depositAmount)}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                    Kvar efter förskott
                  </p>

                  <p className="mt-2 text-2xl font-black text-[#08223d]">
                    {formatPrice(remainingAmount)}
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#fbfdff] p-5">
                <div className="flex items-start gap-3">
                  <FiShield className="mt-1 shrink-0 text-cyan-600" />

                  <div>
                    <h3 className="font-black text-[#08223d]">
                      Tydligt innan projektstart
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      Förskottet reserverar projektet och startar arbetet.
                      Resterande belopp betalas enligt överenskommelse när
                      projektet når nästa betalningssteg.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="h-fit rounded-[1.75rem] bg-[#08223d] p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.14)] sm:p-7">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-300">
              Offertstatus
            </p>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4">
              <FiCheckCircle className="text-xl text-cyan-300" />

              <div>
                <p className="font-black">
                  {isAccepted ? "Offerten är accepterad" : "Offert skapad"}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {isAccepted
                    ? "Offerten har godkänts och är redo för nästa steg."
                    : "Nästa steg är att acceptera offerten."}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm text-slate-400">Att betala nu</p>

              <p className="mt-2 text-4xl font-black">
                {formatPrice(depositAmount)}
              </p>

              <p className="mt-2 text-xs leading-5 text-slate-400">
                {isAccepted
                  ? "Offerten är accepterad. Förskottsbetalningen kopplas på i nästa steg."
                  : "Förskottsbetalningen aktiveras efter att offerten accepterats."}
              </p>
            </div>

            {!isAccepted && <AcceptQuoteButton quoteId={quote.id} />}

            {isAccepted && (
              <div className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-6 py-4 text-sm font-black text-cyan-200">
                <FiCheckCircle />
                Offert accepterad
              </div>
            )}

            <button
              type="button"
              disabled
              className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-xl bg-slate-600 px-6 py-4 text-sm font-black text-white opacity-70"
            >
              <FiCreditCard />
              Betala förskott
            </button>

            <p className="mt-3 text-center text-xs text-slate-500">
              Betalningen aktiveras i nästa steg.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}