import Image from "next/image";
import Link from "next/link";

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Stripe",
  "Webhooks",
  "Resend",
  "Vercel",
];

const features = [
  {
    number: "01",
    title: "Premium hemsida",
    text: "En modern och förtroendeingivande webbplats som presenterar företagets tjänster tydligt och gör det enkelt för kunden att gå vidare till bokning.",
    points: ["Responsiv design", "Tydliga tjänster", "Starka CTA"],
  },
  {
    number: "02",
    title: "Bokningssystem",
    text: "Kunden kan välja tjänst och skicka sin bokning direkt online istället för att hela processen behöver hanteras manuellt.",
    points: ["Digital bokning", "Kunduppgifter", "Strukturerat flöde"],
  },
  {
    number: "03",
    title: "Betalningsflöde",
    text: "Stripe används för betalningsflödet och systemet kan verifiera betalningar innan bokningen fortsätter i processen.",
    points: ["Stripe Checkout", "Betalstatus", "Webhook-flöde"],
  },
  {
    number: "04",
    title: "Adminpanel",
    text: "Företaget får en intern vy där bokningar och viktig information kan hanteras på ett mer strukturerat sätt.",
    points: ["Bokningsöversikt", "Intern kontroll", "Företagsdata"],
  },
  {
    number: "05",
    title: "Personalsystem",
    text: "Anställda kan arbeta i ett separat system med egen inloggning och tydligare information kring sina uppdrag.",
    points: ["Separat inloggning", "Jobböversikt", "Intern struktur"],
  },
  {
    number: "06",
    title: "Cloud & automation",
    text: "Systemet är byggt för produktion med databas, externa integrationer och automatiserade flöden mellan olika delar av plattformen.",
    points: ["Supabase", "Webhooks", "Deployment"],
  },
];

const workflow = [
  {
    number: "01",
    title: "Kunden väljer tjänst",
    text: "Besökaren går från hemsidan till ett tydligt bokningsflöde.",
  },
  {
    number: "02",
    title: "Bokningen registreras",
    text: "Kund- och bokningsinformation sparas strukturerat i systemet.",
  },
  {
    number: "03",
    title: "Betalning hanteras",
    text: "Stripe kopplas till bokningsflödet och betalstatus kan verifieras.",
  },
  {
    number: "04",
    title: "Företaget tar över",
    text: "Admin kan hantera bokningen och fortsätta den interna processen.",
  },
];

const businessValue = [
  {
    value: "01",
    title: "Mindre manuellt arbete",
    text: "Fler steg i kundresan kan hanteras digitalt istället för via meddelanden och telefonsamtal.",
  },
  {
    value: "02",
    title: "Bättre struktur",
    text: "Bokningar, betalningar och interna flöden samlas i ett mer organiserat system.",
  },
  {
    value: "03",
    title: "Professionell närvaro",
    text: "Företaget får en digital upplevelse som känns modern både för kunder och internt.",
  },
];

export default function KGolvCaseStudyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#030816] text-white">
      {/* BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-250px] top-[50px] h-[650px] w-[650px] rounded-full bg-blue-600/20 blur-[170px]" />
        <div className="absolute right-[-250px] top-[700px] h-[700px] w-[700px] rounded-full bg-cyan-500/10 blur-[190px]" />
        <div className="absolute bottom-[-300px] left-[30%] h-[700px] w-[700px] rounded-full bg-blue-700/10 blur-[190px]" />
      </div>

      {/* NAVBAR */}
      <nav className="relative z-50 border-b border-white/10 bg-[#030816]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight">
            lever<span className="text-blue-500">.cloud</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-semibold text-white/65 md:flex">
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
            className="hidden rounded-full border border-blue-500/40 bg-blue-500/5 px-5 py-2.5 text-sm font-bold transition hover:bg-blue-500/15 md:inline-flex"
          >
            Kontakta mig →
          </Link>
        </div>
      </nav>

      {/* BACK TO PROJECTS */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition hover:text-white"
        >
          ← Alla projekt
        </Link>
      </div>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          {/* COPY */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-300">
                Live kundprojekt
              </span>
            </div>

            <p className="mt-8 text-xs font-black uppercase tracking-[0.35em] text-blue-400">
              Case Study 01
            </p>

            <h1 className="mt-5 text-5xl font-black leading-[0.92] tracking-[-0.05em] md:text-7xl">
              K Golv &
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-200 bg-clip-text text-transparent">
                Städservice
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-xl font-semibold leading-9 text-slate-200">
              Från vanlig företagshemsida till en komplett digital plattform för
              bokning, betalning och intern hantering.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
              Projektet byggdes för ett riktigt serviceföretag med målet att
              skapa en professionell digital närvaro samtidigt som fler delar av
              verksamheten kunde hanteras i ett sammanhängande system.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="https://www.kgolvstadservice.se"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-7 py-4 text-sm font-black shadow-[0_0_35px_rgba(37,99,235,0.4)] transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Besök live-sidan →
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-black text-slate-200 transition hover:border-blue-500/40 hover:bg-white/[0.07]"
              >
                Jag vill ha något liknande
              </Link>
            </div>

            {/* QUICK FACTS */}
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 sm:grid-cols-4">
              <QuickFact label="Typ" value="Kundprojekt" />
              <QuickFact label="Status" value="Live" />
              <QuickFact label="Fokus" value="Fullstack" />
              <QuickFact label="Miljö" value="Production" />
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <div className="absolute -inset-8 rounded-[3rem] bg-blue-500/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-[#07101f] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[16/11] overflow-hidden rounded-[1.9rem] border border-white/10 bg-[#0a1427]">
                <Image
                  src="/kgolv-preview.png"
                  alt="K Golv & Städservice"
                  fill
                  priority
                  className="object-contain object-center p-2"
                />
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-2">
                <ProjectFocus text="Premium kundupplevelse" />
                <ProjectFocus text="Digital bokning" />
                <ProjectFocus text="Intern administration" />
                <ProjectFocus text="Betalningsflöde" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="relative z-10 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
              ● Utgångsläget
            </p>

            <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight md:text-5xl">
              Mer än bara en ny hemsida.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-9 text-slate-300">
              Projektet skulle inte bara ge företaget ett modernare utseende.
              Lösningen behövde också stödja hur verksamheten faktiskt fungerar
              — från första kundkontakt till bokning, betalning och intern
              hantering.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-400">
              Därför byggdes projektet som en sammanhängande digital plattform
              istället för en fristående presentationssida.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
            ● Lösningen
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Ett system byggt runt
            <span className="block text-slate-500">
              hela verksamheten.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Varje del har ett tydligt syfte — att göra kundresan enklare och
            samtidigt ge företaget bättre struktur bakom kulisserna.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-blue-400">
                  {feature.number}
                </span>

                <div className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_16px_rgba(96,165,250,0.8)]" />
              </div>

              <h3 className="mt-8 text-2xl font-black">
                {feature.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {feature.text}
              </p>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
                {feature.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 text-sm font-semibold text-slate-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    {point}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CUSTOMER FLOW */}
      <section className="relative z-10 border-y border-white/10 bg-[#061022]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
                ● Systemflöde
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
                Från besökare till hanterad bokning.
              </h2>

              <p className="mt-6 max-w-lg text-base leading-8 text-slate-400">
                Lösningen kopplar ihop kundens upplevelse med företagets interna
                hantering istället för att varje steg lever separat.
              </p>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              {workflow.map((step, index) => (
                <div
                  key={step.number}
                  className={`grid gap-4 p-6 sm:grid-cols-[80px_0.7fr_1fr] sm:items-center ${
                    index !== workflow.length - 1
                      ? "border-b border-white/10"
                      : ""
                  }`}
                >
                  <span className="font-mono text-sm font-black text-blue-400">
                    {step.number}
                  </span>

                  <h3 className="text-lg font-black">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-400">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS VALUE */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
            ● Affärsnytta
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Tekniken är bara värdefull
            <span className="block text-slate-500">
              om den löser något.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {businessValue.map((item) => (
            <article
              key={item.value}
              className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-600/10 to-white/[0.025] p-8"
            >
              <p className="text-5xl font-black text-blue-500/30">
                {item.value}
              </p>

              <h3 className="mt-7 text-2xl font-black">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section className="relative z-10 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
                ● Tech stack
              </p>

              <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
                Byggt för riktig produktion.
              </h2>

              <p className="mt-5 max-w-lg text-base leading-8 text-slate-400">
                Frontend, backend, databas, betalningar, integrationer och
                deployment är byggda som delar av samma produkt.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {stack.map((item) => (
                <span
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-slate-300 transition hover:border-blue-500/30 hover:text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
            ● Process
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Från verksamhetsbehov
            <span className="block text-slate-500">
              till fungerande produkt.
            </span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <ProcessCard
            number="01"
            title="Förstå"
            text="Först identifieras hur verksamheten fungerar och vilka problem lösningen faktiskt behöver hantera."
          />

          <ProcessCard
            number="02"
            title="Bygga"
            text="Design, systemlogik, databas och integrationer utvecklas som en sammanhängande produkt."
          />

          <ProcessCard
            number="03"
            title="Lansera"
            text="Produkten driftsätts och kan därefter fortsätta förbättras när verksamhetens behov förändras."
          />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-[2.7rem] border border-blue-500/20 bg-[#08172f] p-8 shadow-[0_30px_100px_rgba(0,0,0,0.3)] md:p-14">
          <div className="absolute right-[-150px] top-[-200px] h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[130px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-blue-400">
                ● Nästa projekt
              </p>

              <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] md:text-6xl">
                Vill du ha ett system som faktiskt passar ditt företag?
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Lever Cloud bygger premium hemsidor, bokningssystem och interna
                företagslösningar utifrån hur verksamheten faktiskt arbetar.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-8 py-4 text-sm font-black shadow-[0_0_35px_rgba(37,99,235,0.45)] transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Starta ett projekt →
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-8 py-4 text-sm font-black text-slate-200 transition hover:bg-white/[0.08]"
              >
                Se fler projekt
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 lever.cloud</p>

          <div className="flex gap-6">
            <Link href="/projects" className="transition hover:text-white">
              Projekt
            </Link>

            <Link href="/services" className="transition hover:text-white">
              Tjänster
            </Link>

            <Link href="/contact" className="transition hover:text-white">
              Kontakt
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function QuickFact({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="bg-[#07101f] p-4">
      <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-500">
        {label}
      </p>

      <p className="mt-2 text-sm font-black text-slate-200">
        {value}
      </p>
    </div>
  );
}

function ProjectFocus({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm font-bold text-slate-300">
      {text}
    </div>
  );
}

function ProcessCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-black text-blue-300">
        {number}
      </div>

      <h3 className="mt-7 text-2xl font-black">
        {title}
      </h3>

      <p className="mt-4 text-sm leading-7 text-slate-400">
        {text}
      </p>
    </article>
  );
}