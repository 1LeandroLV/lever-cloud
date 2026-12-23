import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import QuoteForm from "./QuoteForm";
import {
  FiArrowLeft,
  FiFileText,
  FiMail,
  FiUser,
  FiBriefcase,
} from "react-icons/fi";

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

  const { data: booking, error } = await supabaseAdmin
    .from("booking_requests")
    .select(
      `
      id,
      name,
      email,
      company,
      service
      `
    )
    .eq("id", id)
    .single();

  if (error || !booking) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f5f8fb] text-[#08223d]">
      <header className="bg-[#071b2f] text-white">
        <div className="mx-auto max-w-5xl px-5 py-6 sm:px-6">
          <p className="text-xl font-black tracking-tight">
            Lever<span className="text-cyan-300">Cloud</span>
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Admin · Skapa offert
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-6">
        <a
          href={`/admin/bookings/${booking.id}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#08223d]"
        >
          <FiArrowLeft />
          Tillbaka till kundförfrågan
        </a>

        <div className="mt-7">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">
            Offert
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Skapa offert
          </h1>

          <p className="mt-3 text-slate-500">
            Skapa en personlig offert till {booking.name}.
          </p>
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-[0.7fr_1.3fr]">
          {/* KUND */}
          <aside className="h-fit rounded-[1.75rem] bg-[#08223d] p-7 text-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/10 text-xl text-cyan-300">
              <FiUser />
            </div>

            <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
              Kund
            </p>

            <h2 className="mt-2 text-2xl font-black">
              {booking.name}
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3 text-slate-300">
                <FiMail className="mt-0.5 shrink-0 text-cyan-300" />
                <span className="break-all">{booking.email}</span>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <FiBriefcase className="mt-0.5 shrink-0 text-cyan-300" />
                <span>{booking.company || "Inget företag angivet"}</span>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <FiFileText className="mt-0.5 shrink-0 text-cyan-300" />
                <span>{booking.service}</span>
              </div>
            </div>
          </aside>

          {/* OFFERTFORMULÄR */}
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">
              Offertuppgifter
            </p>

            <h2 className="mt-2 text-2xl font-black">
              Fyll i offerten
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Kunduppgifterna är redan kopplade till bokningen. Fyll i
              offertens innehåll och pris.
            </p>

            <QuoteForm
              bookingRequestId={booking.id}
              customerName={booking.name}
              customerEmail={booking.email}
              company={booking.company}
              service={booking.service}
            />
          </div>
        </div>
      </section>
    </main>
  );
}