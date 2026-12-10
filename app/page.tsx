"use client";

import { useState } from "react";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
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
      "Digital utbildningsplattform för företag och utbildningsverksamheter. Plattformen samlar kursinnehåll, elevframsteg och administration på ett ställe med rollbaserad åtkomst.",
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

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#020714] text-white">
      {/* NAVBAR */}
      <nav className="border-b border-white/10 bg-[#050914]">
        <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-black">
              lever<span className="text-blue-400">.cloud</span>
            </Link>

            <div className="hidden gap-6 text-sm font-semibold text-white/80 md:flex">
              <Link href="/">Hem</Link>

              <Link
                href="/projects"
                className="transition hover:text-blue-400"
              >
                Projekt
              </Link>

              <Link href="/about">Om mig</Link>
              <Link href="/services">Tjänster</Link>
              <Link href="/contact">Kontakt</Link>
            </div>

            <Link
              href="/contact"
              className="hidden rounded-2xl border border-blue-400 px-6 py-3 text-sm font-bold shadow-[0_0_20px_rgba(59,130,246,0.45)] hover:bg-blue-500/10 sm:block"
            >
              Kontakta mig
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xl text-white md:hidden"
              aria-label="Öppna meny"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>

          {menuOpen && (
            <div className="mt-6 grid gap-3 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5 text-sm font-semibold text-white/80 md:hidden">
              <Link href="/" className="rounded-xl bg-white/5 p-4">
                🏠 Hem
              </Link>

              <Link href="/projects" className="rounded-xl bg-white/5 p-4">
                📁 Projekt
              </Link>

              <Link href="/about" className="rounded-xl bg-white/5 p-4">
                👤 Om mig
              </Link>

              <Link href="/services" className="rounded-xl bg-white/5 p-4">
                🚀 Tjänster
              </Link>

              <Link
                href="/contact"
                className="rounded-xl bg-blue-500 p-4 text-white"
              >
                ✉️ Kontakt
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 sm:px-8 md:grid-cols-2">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Premium digitala lösningar för smarta företag
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-7xl">
              Bygg ett företag som känns{" "}
              <span className="bg-gradient-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent">
                professionellt.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              lever.cloud bygger moderna bokningssystem, premium hemsidor och
              digitala lösningar som får ditt företag att växa. Rent, snabbt
              och skräddarsytt för dig.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/projects"
                className="rounded-xl bg-blue-600 px-7 py-4 text-center text-sm font-bold shadow-[0_0_30px_rgba(37,99,235,0.55)] hover:bg-blue-500"
              >
                Se mina projekt →
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-blue-400/50 px-7 py-4 text-center text-sm font-bold hover:bg-blue-500/10"
              >
                Kontakta mig
              </Link>
            </div>

            <div className="mt-8 flex gap-5">
              <a
                href="https://github.com/1LeandroLV"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-500/30 bg-white/5 text-2xl text-white shadow-[0_0_25px_rgba(37,99,235,0.35)] hover:bg-blue-500/20"
              >
                <FaGithub />
              </a>

              <a
                href="https://se.linkedin.com/in/leandro-v-37a970380"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-500/30 bg-white/5 text-2xl text-white shadow-[0_0_25px_rgba(37,99,235,0.35)] hover:bg-blue-500/20"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://www.instagram.com/1leandro.v"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-500/30 bg-white/5 text-2xl text-white shadow-[0_0_25px_rgba(37,99,235,0.35)] hover:bg-blue-500/20"
              >
                <FaInstagram />
              </a>

              <a
                href="mailto:leandro.lever.cloud@gmail.com"
                className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-500/30 bg-white/5 text-2xl text-white shadow-[0_0_25px_rgba(37,99,235,0.35)] hover:bg-blue-500/20"
              >
                <MdEmail />
              </a>
            </div>
          </div>

          {/* PROFILE */}
          <div className="relative flex h-[480px] items-center justify-center md:h-[540px]">
            <div className="relative z-10 h-[400px] w-[320px] overflow-hidden rounded-[2rem] shadow-[0_0_40px_rgba(37,99,235,0.25)] md:h-[500px] md:w-[430px] md:shadow-[0_0_60px_rgba(37,99,235,0.35)]">
              <Image
                src="/images/leandro-profile.jpg"
                alt="Leandro"
                fill
                priority
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section
        id="projects"
        className="border-b border-white/10 px-6 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
                Projekt
              </p>

              <h2 className="mt-4 text-4xl font-black md:text-5xl">
                Några utvalda projekt
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-400">
                Riktiga digitala lösningar byggda för företag och verksamheter.
              </p>
            </div>

            <Link
              href="/projects"
              className="w-fit rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold transition hover:border-blue-400/50 hover:bg-white/10"
            >
              Se alla projekt →
            </Link>
          </div>

          {/* MAX 3 PROJECTS */}
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project) => {
              const isLive = project.status === "live";

              return (
                <article
                  key={project.slug}
                  className="group flex overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_20px_60px_rgba(37,99,235,0.10)]"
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
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-black uppercase tracking-[0.16em] backdrop-blur-xl ${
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

                      <h3 className="mt-3 text-2xl font-black tracking-tight">
                        {project.title}
                      </h3>

                      <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                        {project.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] font-bold text-slate-300"
                          >
                            {tech}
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
                            Case study kommer snart
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="about" className="px-6 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
              Redo?
            </p>

            <h2 className="mt-4 max-w-lg text-4xl font-bold leading-tight">
              Redo att digitalisera ditt företag?
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-slate-400">
              Jag bygger moderna hemsidor, bokningssystem och adminpaneler för
              företag som vill växa snabbare och se mer professionella ut.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-400"
              >
                Kontakta mig →
              </Link>

              <Link
                href="/services"
                className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold hover:bg-white/10"
              >
                Se tjänster
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-8">
            <p className="text-sm uppercase tracking-widest text-blue-400">
              VARFÖR LEVER.CLOUD
            </p>

            <h3 className="mt-4 text-2xl font-bold">
              En kontaktperson. Ett komplett system.
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Från första designen till färdig lansering bygger jag hela
              lösningen åt dig. Hemsida, bokningssystem, betalningar och
              administration på ett ställe.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="border-t border-white/10 px-6 py-8 sm:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 lever.cloud. Alla rättigheter förbehållna.</p>

          <div className="flex gap-4">
            <a
              href="https://github.com/1LeandroLV"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sm text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-blue-500/20"
            >
              <FaGithub />
            </a>

            <a
              href="https://se.linkedin.com/in/leandro-v-37a970380"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sm text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-blue-500/20"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.instagram.com/1leandro.v"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sm text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-blue-500/20"
            >
              <FaInstagram />
            </a>

            <a
              href="mailto:leandro.lever.cloud@gmail.com"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sm text-white transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-blue-500/20"
            >
              <MdEmail />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}