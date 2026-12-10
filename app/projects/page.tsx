import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    slug: "k-golv-stadservice",
    title: "K Golv & Städservice",
    category: "Bokningssystem & företagsplattform",
    image: "/kgolv-preview.png",
    description:
      "Komplett digital plattform för ett riktigt serviceföretag med premium hemsida, kundbokning, betalningar, adminpanel och personalsystem.",
    status: "live",
    statusText: "Live kundprojekt",
    tech: ["Next.js", "TypeScript", "Supabase", "Stripe"],
  },
  {
    slug: "elearning-platform",
    title: "ELearningPlatform",
    category: "Digital utbildningsplattform",
    image: "/elearningpreview.webp",
    description:
      "Digital utbildningsplattform för företag och utbildningsverksamheter. Plattformen samlar kursinnehåll, elevframsteg och administration på ett ställe med rollbaserad åtkomst. Elever kan läsa och slutföra lektioner medan administratörer hanterar kurser, publicering och organisationers elever.",
    status: "building",
    statusText: "Under utveckling",
    tech: [
      "React",
      "TypeScript",
      "ASP.NET Core",
      "C#",
      "Entity Framework Core",
      "SQL Server",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030816] text-white">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(37,99,235,0.18),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(14,165,233,0.12),transparent_28%)]" />

      {/* NAVBAR */}
      <nav className="relative z-10 border-b border-white/10 bg-[#030816]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight">
            lever<span className="text-blue-500">.cloud</span>
          </Link>

          <div className="hidden gap-9 text-sm font-semibold text-white/70 md:flex">
            <Link href="/" className="transition hover:text-white">
              Hem
            </Link>

            <Link href="/projects" className="text-blue-400">
              Projekt
            </Link>

            <Link href="/about" className="transition hover:text-white">
              Om mig
            </Link>

            <Link href="/services" className="transition hover:text-white">
              Tjänster
            </Link>

            <Link href="/contact" className="transition hover:text-white">
              Kontakt
            </Link>
          </div>

          <Link
            href="/contact"
            className="hidden rounded-full border border-blue-500/50 px-5 py-2.5 text-sm font-bold shadow-[0_0_25px_rgba(37,99,235,0.35)] transition hover:bg-blue-600/10 md:block"
          >
            Kontakta mig →
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-14 pt-20 md:pt-24">
        <div className="max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
            ● Mina projekt
          </p>

          <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
            System byggda för{" "}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
              riktiga verksamheter.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
            Här hittar du mina projekt, från produktionssatta kundsystem till
            större digitala plattformar som fortfarande utvecklas.
          </p>
        </div>

        {/* PROJECT GRID */}
        <div className="mt-16 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const isLive = project.status === "live";

            return (
              <article
                key={project.slug}
                className="group flex overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_0_50px_rgba(37,99,235,0.06)] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
              >
                <div className="flex w-full flex-col">
                  {/* IMAGE */}
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#07101f]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-contain object-center p-3 transition duration-500 group-hover:scale-[1.02]"
                    />

                    <div className="absolute left-5 top-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] backdrop-blur-xl ${
                          isLive
                            ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                            : "border-yellow-400/20 bg-yellow-400/10 text-yellow-300"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isLive ? "bg-emerald-400" : "bg-yellow-400"
                          }`}
                        />

                        {project.statusText}
                      </span>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-400">
                      {project.category}
                    </p>

                    <h2 className="mt-3 text-2xl font-black tracking-tight md:text-3xl">
                      {project.title}
                    </h2>

                    <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] font-bold text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 border-t border-white/10 pt-6">
                      {isLive ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-3 text-sm font-black text-white transition group-hover:text-blue-300"
                        >
                          Se hela projektet
                          <span className="text-blue-400">→</span>
                        </Link>
                      ) : (
                        <span className="text-sm font-bold text-slate-500">
                          Case study publiceras snart
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-16">
        <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-blue-600/15 via-white/[0.04] to-cyan-400/10 p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-400">
                ● Ditt projekt
              </p>

              <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-5xl">
                Vill du bygga nästa projekt tillsammans?
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                Jag bygger premium hemsidor, bokningssystem och interna
                företagslösningar utifrån verksamhetens behov.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-8 py-4 text-sm font-black shadow-[0_0_35px_rgba(37,99,235,0.45)] transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Kontakta mig →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}