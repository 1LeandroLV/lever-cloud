import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiUser,
} from "react-icons/fi";

type BookingPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BookingPage({ params }: BookingPageProps) {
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
      phone,
      company,
      service,
      preferred_date,
      message,
      status,
      created_at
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
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-6">
          <p className="text-xl font-black tracking-tight">
            Lever<span className="text-cyan-300">Cloud</span>
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Admin · Bokningsförfrågan #{booking.id}
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <a
          href="/admin"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-[#08223d]"
        >
          <FiArrowLeft />
          Tillbaka till bokningar
        </a>

        <div className="mt-7 grid gap-7 lg:grid-cols-[1fr_0.8fr]">
          {/* KUNDINFORMATION */}
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">
                  Kundförfrågan
                </p>

                <h1 className="mt-2 text-3xl font-black tracking-tight">
                  {booking.name}
                </h1>

                <p className="mt-2 text-slate-500">{booking.company}</p>
              </div>

              <span className="rounded-full bg-cyan-50 px-3 py-2 text-xs font-black uppercase tracking-wide text-cyan-700">
                {booking.status}
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-slate-500">
                  <FiMail />
                  <span className="text-xs font-black uppercase tracking-wide">
                    E-post
                  </span>
                </div>

                <p className="mt-3 break-all font-bold">{booking.email}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-slate-500">
                  <FiPhone />
                  <span className="text-xs font-black uppercase tracking-wide">
                    Telefon
                  </span>
                </div>

                <p className="mt-3 font-bold">
                  {booking.phone || "Ej angivet"}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-slate-500">
                  <FiBriefcase />
                  <span className="text-xs font-black uppercase tracking-wide">
                    Tjänst
                  </span>
                </div>

                <p className="mt-3 font-bold">{booking.service}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5">
                <div className="flex items-center gap-3 text-slate-500">
                  <FiCalendar />
                  <span className="text-xs font-black uppercase tracking-wide">
                    Önskat datum
                  </span>
                </div>

                <p className="mt-3 font-bold">{booking.preferred_date}</p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-3 text-slate-500">
                <FiMessageSquare />
                <span className="text-xs font-black uppercase tracking-wide">
                  Kundens meddelande
                </span>
              </div>

              <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
                {booking.message || "Kunden lämnade inget meddelande."}
              </p>
            </div>
          </div>

          {/* OFFERT */}
          <aside className="h-fit rounded-[1.75rem] bg-[#08223d] p-7 text-white shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/10 text-xl text-cyan-300">
              <FiUser />
            </div>

            <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
              Nästa steg
            </p>

            <h2 className="mt-2 text-2xl font-black">
              Skapa offert
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Skapa en personlig offert utifrån kundens förfrågan.
              Kunduppgifterna kommer att fyllas i automatiskt.
            </p>

            <a
              href={`/admin/bookings/${booking.id}/quote`}
              className="mt-7 block w-full rounded-xl bg-cyan-300 px-5 py-4 text-center text-sm font-black text-[#08223d] transition hover:bg-cyan-200"
            >
              Skapa offert
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}