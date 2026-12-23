import { createClient } from "@supabase/supabase-js";
import { FiCalendar, FiMail, FiUser, FiBriefcase } from "react-icons/fi";

export default async function AdminPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !secretKey) {
    throw new Error("Supabase-konfiguration saknas.");
  }

  const supabaseAdmin = createClient(supabaseUrl, secretKey);

  const { data: bookings, error } = await supabaseAdmin
    .from("booking_requests")
    .select(
      `
      id,
      name,
      email,
      company,
      service,
      preferred_date,
      status,
      created_at
      `
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Kunde inte hämta bokningsförfrågningar.");
  }

  return (
    <main className="min-h-screen bg-[#f5f8fb] text-[#08223d]">
      <header className="bg-[#071b2f] text-white">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-6">
          <p className="text-xl font-black tracking-tight">
            Lever<span className="text-cyan-300">Cloud</span>
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Admin · Bokningsförfrågningar
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-600">
            Adminpanel
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Bokningsförfrågningar
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Hantera inkommande kunder och skapa offerter.
          </p>
        </div>

        <div className="mt-8 grid gap-5">
          {bookings && bookings.length > 0 ? (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                        <FiUser />
                      </div>

                      <div>
                        <h2 className="font-black text-[#08223d]">
                          {booking.name}
                        </h2>

                        <p className="text-sm text-slate-500">
                          {booking.company}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
                      <span className="flex items-center gap-2">
                        <FiMail />
                        {booking.email}
                      </span>

                      <span className="flex items-center gap-2">
                        <FiBriefcase />
                        {booking.service}
                      </span>

                      <span className="flex items-center gap-2">
                        <FiCalendar />
                        {booking.preferred_date}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-cyan-50 px-3 py-2 text-xs font-black uppercase tracking-wide text-cyan-700">
                      {booking.status}
                    </span>

                    <a
                      href={`/admin/bookings/${booking.id}`}
                      className="rounded-xl bg-[#08223d] px-5 py-3 text-sm font-black text-white transition hover:bg-[#0d3154]"
                    >
                      Öppna
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
              Inga bokningsförfrågningar ännu.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}