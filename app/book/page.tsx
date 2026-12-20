"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiCloud,
  FiCalendar,
  FiZap,
  FiSmartphone,
  FiCreditCard,
  FiLayout,
  FiSliders,
  FiSend,
  FiArrowRight,
  FiCheckCircle,
  FiShield,
  FiTrendingUp,
  FiLayers,
  FiCode,
} from "react-icons/fi";

export default function BookPage() {
  const [formData, setFormData] = useState({
    service: "",
    company: "",
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Kunde inte skicka förfrågan.");
      }

      setSubmitSuccess(true);

      setFormData({
        service: "",
        company: "",
        name: "",
        email: "",
        phone: "",
        date: "",
        message: "",
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Något gick fel. Försök igen.";

      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7fafc] text-[#071827]">
      {/* NAVBAR */}
      <nav className="relative z-50 border-b border-white/10 bg-[#071b2f]/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-black tracking-tight sm:text-xl"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <FiCloud className="text-xl text-cyan-300" />
            </div>

            <span>
              Lever<span className="text-cyan-300">Cloud</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-300 md:flex">
            <Link href="/" className="transition hover:text-white">
              Hem
            </Link>

            <Link href="/projects" className="transition hover:text-white">
              Projekt
            </Link>

            <Link href="/services" className="transition hover:text-white">
              Tjänster
            </Link>

            <Link href="/about" className="transition hover:text-white">
              Om oss
            </Link>

            <Link href="/contact" className="transition hover:text-white">
              Kontakt
            </Link>
          </div>

          <Link
            href="/book"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-cyan-400 px-4 py-3 text-xs font-black text-[#052033] shadow-[0_8px_30px_rgba(34,211,238,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(34,211,238,0.3)] sm:px-5 sm:text-sm"
          >
            <FiCalendar />
            <span className="hidden sm:inline">Boka möte</span>
            <span className="sm:hidden">Boka</span>
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#08223d] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-[-120px] h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[120px]" />
          <div className="absolute right-[-100px] top-[-80px] h-[520px] w-[520px] rounded-full bg-cyan-400/15 blur-[130px]" />
          <div className="absolute bottom-[-200px] left-1/2 h-[350px] w-[700px] -translate-x-1/2 rounded-full bg-blue-400/10 blur-[120px]" />

          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:50px_50px]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_0.95fr] lg:gap-14 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/[0.07] px-3 py-2 text-[11px] font-bold text-cyan-100 backdrop-blur-xl sm:px-4 sm:text-xs">
              <FiZap className="text-cyan-300" />
              Digital partner för företag som vill växa
            </div>

            <h1 className="mt-6 max-w-3xl text-[2.7rem] font-black leading-[0.98] tracking-[-0.04em] sm:mt-7 sm:text-5xl lg:text-[4.25rem]">
              Din nästa digitala lösning börjar med ett{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
                samtal.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
              LeverCloud bygger premiumhemsidor, bokningssystem, adminpaneler
              och skräddarsydda digitala lösningar för företag som vill arbeta
              smartare, stärka sitt varumärke och ge kunderna en bättre
              upplevelse.
            </p>

            <div className="mt-6 grid gap-3 text-sm font-semibold text-slate-300 sm:mt-7 sm:flex sm:flex-wrap sm:gap-x-6">
              <span className="flex items-center gap-2">
                <FiCheckCircle className="shrink-0 text-cyan-300" />
                Skräddarsydd lösning
              </span>

              <span className="flex items-center gap-2">
                <FiCheckCircle className="shrink-0 text-cyan-300" />
                Mobilanpassat från start
              </span>

              <span className="flex items-center gap-2">
                <FiCheckCircle className="shrink-0 text-cyan-300" />
                Personlig kontakt hela vägen
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#booking"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 py-4 text-sm font-black text-[#062033] shadow-[0_12px_35px_rgba(34,211,238,0.24)] transition hover:-translate-y-1 hover:bg-cyan-200 sm:w-auto"
              >
                <FiCalendar />
                Boka kostnadsfritt möte
                <FiArrowRight />
              </a>

              <span className="text-center text-xs leading-5 text-slate-400 sm:text-left">
                Ingen bindning.
                <br />
                Bara ett första samtal om ditt projekt.
              </span>
            </div>
          </div>

          {/* 3D LAPTOP */}
          <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[380px] lg:min-h-[430px]">
            <div className="absolute h-[240px] w-[240px] rounded-full bg-cyan-400/10 blur-[80px] sm:h-[330px] sm:w-[330px] sm:blur-[100px]" />

            <div
              className="relative w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[530px]"
              style={{
                perspective: "1400px",
              }}
            >
              <div
                className="relative transition duration-500 hover:scale-[1.02]"
                style={{
                  transform: "rotateY(-5deg) rotateX(2deg) rotateZ(-1deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="relative rounded-[1.2rem] border border-white/15 bg-gradient-to-br from-slate-500 via-slate-700 to-slate-950 p-[4px] shadow-[0_35px_80px_rgba(0,0,0,0.45)] sm:rounded-[1.6rem] sm:p-[5px]">
                  <div className="overflow-hidden rounded-[1rem] bg-[#050c15] sm:rounded-[1.3rem]">
                    <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0b1521] px-3 py-2 sm:gap-2 sm:px-4 sm:py-3">
                      <span className="h-2 w-2 rounded-full bg-red-400 sm:h-2.5 sm:w-2.5" />
                      <span className="h-2 w-2 rounded-full bg-yellow-300 sm:h-2.5 sm:w-2.5" />
                      <span className="h-2 w-2 rounded-full bg-green-400 sm:h-2.5 sm:w-2.5" />

                      <div className="ml-2 flex-1 rounded-md bg-white/[0.05] px-2 py-1 text-center text-[6px] tracking-wide text-slate-500 sm:ml-4 sm:px-3 sm:text-[8px]">
                        levercloud.se
                      </div>
                    </div>

                    <div className="relative grid min-h-[210px] grid-cols-[0.9fr_1.1fr] overflow-hidden bg-[#071827] sm:min-h-[270px] lg:min-h-[300px]">
                      <div className="absolute left-[-40px] top-[-40px] h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

                      <div className="relative flex flex-col justify-center p-4 sm:p-6 lg:p-8">
                        <div className="flex items-center gap-1.5">
                          <FiCloud className="text-[10px] text-cyan-300 sm:text-base" />

                          <span className="text-[6px] font-black uppercase tracking-[0.2em] text-cyan-300 sm:text-[8px] lg:text-[9px]">
                            LeverCloud
                          </span>
                        </div>

                        <h3 className="mt-3 text-[16px] font-black leading-[1.02] tracking-tight text-white sm:mt-4 sm:text-[22px] lg:mt-5 lg:text-[28px]">
                          Digitala
                          <br />
                          lösningar som
                          <br />
                          bygger företag.
                        </h3>

                        <p className="mt-2 max-w-[130px] text-[6px] leading-3 text-slate-400 sm:mt-3 sm:max-w-[160px] sm:text-[8px] sm:leading-4 lg:mt-4 lg:max-w-[180px] lg:text-[10px] lg:leading-5">
                          Från första idé till ett färdigt system byggt för din
                          verksamhet.
                        </p>

                        <div className="mt-3 flex h-6 w-20 items-center justify-center rounded-md bg-cyan-300 text-[6px] font-black text-[#071827] sm:mt-4 sm:h-8 sm:w-24 sm:text-[8px] lg:mt-5 lg:h-9 lg:w-28 lg:text-[9px]">
                          Starta projekt
                        </div>
                      </div>

                      <div className="m-2.5 rounded-lg border border-white/10 bg-[#f7fafc] p-2 shadow-xl sm:m-4 sm:rounded-xl sm:p-3 lg:m-5 lg:p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="h-1.5 w-8 rounded-full bg-slate-200 sm:w-12 lg:h-2 lg:w-14" />
                            <div className="mt-1.5 h-2 w-14 rounded-full bg-slate-300 sm:w-20 lg:mt-2 lg:h-3 lg:w-24" />
                          </div>

                          <div className="h-5 w-5 rounded-md bg-cyan-100 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
                        </div>

                        <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2 lg:mt-4 lg:gap-3">
                          <div className="rounded-md bg-white p-2 shadow-sm lg:rounded-lg lg:p-3">
                            <div className="h-1.5 w-6 rounded bg-slate-200 lg:h-2 lg:w-8" />
                            <div className="mt-2 h-5 w-8 rounded bg-slate-800 lg:mt-3 lg:h-7 lg:w-12" />
                          </div>

                          <div className="rounded-md bg-cyan-50 p-2 shadow-sm lg:rounded-lg lg:p-3">
                            <div className="h-1.5 w-6 rounded bg-cyan-200 lg:h-2 lg:w-8" />
                            <div className="mt-2 h-5 w-8 rounded bg-cyan-500 lg:mt-3 lg:h-7 lg:w-12" />
                          </div>
                        </div>

                        <div className="mt-2 rounded-md bg-white p-2 shadow-sm lg:mt-3 lg:rounded-lg lg:p-3">
                          <div className="flex items-end gap-1 sm:gap-1.5 lg:gap-2">
                            <div className="h-5 flex-1 rounded-t bg-cyan-100 lg:h-8" />
                            <div className="h-8 flex-1 rounded-t bg-cyan-200 lg:h-12" />
                            <div className="h-10 flex-1 rounded-t bg-cyan-300 lg:h-16" />
                            <div className="h-7 flex-1 rounded-t bg-blue-200 lg:h-10" />
                            <div className="h-9 flex-1 rounded-t bg-blue-300 lg:h-14" />
                          </div>
                        </div>

                        <div className="mt-2 grid grid-cols-3 gap-1 sm:gap-1.5 lg:mt-3 lg:gap-2">
                          <div className="h-6 rounded-md bg-slate-100 lg:h-10 lg:rounded-lg" />
                          <div className="h-6 rounded-md bg-slate-100 lg:h-10 lg:rounded-lg" />
                          <div className="h-6 rounded-md bg-cyan-50 lg:h-10 lg:rounded-lg" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="relative mx-auto h-[12px] w-[106%] -translate-x-[3%] rounded-b-[0.8rem] bg-gradient-to-b from-slate-400 via-slate-500 to-slate-700 shadow-[0_16px_30px_rgba(0,0,0,0.35)] sm:h-[15px] sm:w-[108%] sm:-translate-x-[4%] lg:h-[18px]"
                  style={{
                    transform: "translateZ(-8px)",
                  }}
                >
                  <div className="absolute left-1/2 top-1 h-[3px] w-12 -translate-x-1/2 rounded-full bg-slate-800/40 sm:w-16 lg:h-[4px] lg:w-20" />
                </div>

                <div
                  className="absolute -right-2 top-10 rounded-lg border border-white/15 bg-[#0d2944]/95 p-2 shadow-2xl backdrop-blur-xl sm:-right-5 sm:top-12 sm:rounded-xl sm:p-3 lg:-right-7 lg:top-16"
                  style={{
                    transform: "translateZ(60px)",
                  }}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-cyan-300/10 text-xs text-cyan-300 sm:h-9 sm:w-9 sm:rounded-lg sm:text-base">
                      <FiTrendingUp />
                    </div>

                    <div>
                      <p className="text-[6px] text-slate-400 sm:text-[8px] lg:text-[9px]">
                        Digital tillväxt
                      </p>

                      <p className="text-[8px] font-black text-white sm:text-[10px] lg:text-xs">
                        Byggt för resultat
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute -left-2 bottom-10 rounded-lg border border-white/15 bg-[#0d2944]/95 p-2 shadow-2xl backdrop-blur-xl sm:-left-5 sm:bottom-12 sm:rounded-xl sm:p-3 lg:-left-9 lg:bottom-14"
                  style={{
                    transform: "translateZ(70px)",
                  }}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-400/10 text-xs text-blue-300 sm:h-9 sm:w-9 sm:rounded-lg sm:text-base">
                      <FiLayers />
                    </div>

                    <div>
                      <p className="text-[6px] text-slate-400 sm:text-[8px] lg:text-[9px]">
                        Komplett system
                      </p>

                      <p className="text-[8px] font-black text-white sm:text-[10px] lg:text-xs">
                        Design + funktion
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TRUST STRIP */}
        <div className="relative border-t border-white/10 bg-black/10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-5 text-[11px] text-slate-300 sm:px-6 sm:text-xs lg:grid-cols-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <FiCode className="shrink-0 text-base text-cyan-300 sm:text-lg" />
              Modern teknik
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <FiShield className="shrink-0 text-base text-cyan-300 sm:text-lg" />
              Säker & stabil lösning
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <FiSmartphone className="shrink-0 text-base text-cyan-300 sm:text-lg" />
              Mobilanpassat
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <FiSliders className="shrink-0 text-base text-cyan-300 sm:text-lg" />
              Byggt efter verksamheten
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="relative px-5 py-14 sm:px-6 sm:py-16">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-cyan-100/40 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.45fr_0.75fr]">
          {/* FORM */}
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
            <div className="border-b border-slate-100 bg-gradient-to-r from-white to-cyan-50/50 p-6 sm:p-7 md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-xl text-cyan-600">
                  <FiCalendar />
                </div>

                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-600">
                    Kostnadsfritt första samtal
                  </p>

                  <h2 className="mt-2 text-3xl font-black tracking-tight text-[#08223d]">
                    Berätta vad du vill bygga.
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    Beskriv kort din verksamhet och vad du vill förbättra. Jag
                    återkommer med nästa steg och hjälper dig hitta rätt
                    lösning.
                  </p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid gap-5 p-6 sm:p-7 md:p-8"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Vad behöver du hjälp med?{" "}
                    <span className="text-cyan-500">*</span>
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  >
                    <option value="">Välj tjänst...</option>
                    <option value="Premium hemsida">Premium hemsida</option>
                    <option value="Bokningssystem">Bokningssystem</option>
                    <option value="Adminpanel">Adminpanel</option>
                    <option value="Gratis konsultation">
                      Gratis konsultation
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Företag <span className="text-cyan-500">*</span>
                  </label>

                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    placeholder="Ex. Ditt Företag AB"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Namn <span className="text-cyan-500">*</span>
                  </label>

                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ex. Anna Andersson"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    E-post <span className="text-cyan-500">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Ex. anna@foretag.se"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Telefon
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Ex. 070-123 45 67"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Önskat datum <span className="text-cyan-500">*</span>
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm text-slate-600 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Berätta kort om projektet
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Vad vill du bygga? Vilket problem vill du lösa? Finns det någon funktion eller idé som är extra viktig?"
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-1 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-300 to-sky-400 px-6 py-4 text-sm font-black text-[#062033] shadow-[0_12px_30px_rgba(6,182,212,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(6,182,212,0.28)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                <FiSend />

                {isSubmitting ? "Skickar..." : "Skicka min förfrågan"}

                {!isSubmitting && (
                  <FiArrowRight className="transition group-hover:translate-x-1" />
                )}
              </button>

              {submitSuccess && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-700">
                  Tack! Din förfrågan har skickats. Jag återkommer så snart som
                  möjligt.
                </div>
              )}

              {submitError && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-semibold text-red-600">
                  {submitError}
                </div>
              )}

              {!submitSuccess && !submitError && (
                <p className="text-center text-xs text-slate-400">
                  Kostnadsfritt och utan bindning. Jag återkommer så snart som
                  möjligt.
                </p>
              )}
            </form>
          </div>

          {/* VALUE PANEL */}
          <aside className="relative overflow-hidden rounded-[1.75rem] bg-[#08223d] p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.14)] sm:p-7">
            <div className="pointer-events-none absolute right-[-80px] top-[-80px] h-56 w-56 rounded-full bg-cyan-400/10 blur-[70px]" />

            <div className="relative">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-300">
                Varför LeverCloud?
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight">
                Mer än bara en snygg hemsida.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Målet är att bygga en digital lösning som både ser professionell
                ut och gör verksamheten enklare att driva.
              </p>

              <div className="mt-7 grid gap-3">
                {[
                  {
                    icon: <FiZap />,
                    title: "Snabb & tydlig kontakt",
                    text: "Tydlig kommunikation från första idé till färdig leverans.",
                  },
                  {
                    icon: <FiSmartphone />,
                    title: "Premium på alla skärmar",
                    text: "Designad för mobil, surfplatta och dator från första raden kod.",
                  },
                  {
                    icon: <FiCreditCard />,
                    title: "Smidiga kundflöden",
                    text: "Bokningar och betalningar kan integreras direkt i lösningen.",
                  },
                  {
                    icon: <FiLayout />,
                    title: "Kontroll bakom kulisserna",
                    text: "Adminpaneler som gör kunder, bokningar och innehåll enklare att hantera.",
                  },
                  {
                    icon: <FiSliders />,
                    title: "Byggt efter verksamheten",
                    text: "Ingen generisk lösning. Funktionerna anpassas efter hur företaget faktiskt arbetar.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="group flex gap-4 rounded-xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-cyan-300/20 hover:bg-white/[0.07]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/10 bg-cyan-300/10 text-xl text-cyan-300">
                      {item.icon}
                    </div>

                    <div>
                      <h3 className="font-black">{item.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-xl border border-cyan-300/15 bg-cyan-300/[0.07] p-5">
                <p className="text-sm font-bold text-cyan-100">
                  “En digital lösning ska inte bara se bra ut. Den ska skapa
                  värde varje dag.”
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-slate-200 bg-white px-5 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-cyan-600">
              Så går det till
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#08223d] md:text-4xl">
              Från idé till en lösning som känns genomtänkt från början.
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              En enkel och transparent process där du vet vad som händer innan
              utvecklingen börjar.
            </p>
          </div>

          <div className="relative mt-11 grid gap-5 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-[35px] hidden h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent md:block" />

            {[
              {
                number: "01",
                title: "Berätta vad du behöver",
                text: "Skicka din förfrågan och berätta om verksamheten, målet och vad du vill förbättra.",
                icon: <FiSend />,
              },
              {
                number: "02",
                title: "Vi formar rätt lösning",
                text: "Vi går igenom funktioner, design, kundresa och vad som faktiskt skapar värde för företaget.",
                icon: <FiLayers />,
              },
              {
                number: "03",
                title: "Du får plan & offert",
                text: "Du får ett tydligt upplägg med omfattning, nästa steg och pris innan något byggs.",
                icon: <FiLayout />,
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-[#fbfdff] p-7 transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_15px_40px_rgba(15,23,42,0.06)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-xl text-cyan-600">
                    {step.icon}
                  </div>

                  <span className="text-sm font-black tracking-[0.2em] text-slate-300">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-black text-[#08223d]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIUM STATEMENT */}
      <section className="px-5 py-12 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] border border-cyan-100 bg-gradient-to-r from-[#eefaff] via-white to-[#edf8ff] p-7 sm:p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-600">
                LeverCloud
              </p>

              <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight text-[#08223d]">
                Byggt för företag som vill se professionella ut — och arbeta
                smartare bakom kulisserna.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                Design, funktion och teknik samlas i en lösning som är byggd för
                verksamheten i stället för tvärtom.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-cyan-100 bg-white px-5 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-xl text-cyan-600">
                <FiCloud />
              </div>

              <div>
                <p className="font-black text-[#08223d]">LeverCloud</p>
                <p className="text-xs text-slate-400">
                  Hemsidor · Bokningar · Adminsystem
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#071b2f] px-5 py-12 text-white sm:px-6">
        <div className="pointer-events-none absolute right-[-120px] top-[-150px] h-80 w-80 rounded-full bg-cyan-400/10 blur-[90px]" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-300">
              Nästa steg
            </p>

            <h2 className="mt-2 text-3xl font-black">
              Har du en idé? Låt oss göra den konkret.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
              Berätta vad du vill bygga så tar vi fram nästa steg tillsammans.
              Det första samtalet är kostnadsfritt och utan bindning.
            </p>
          </div>

          <a
            href="#booking"
            className="group flex shrink-0 items-center justify-center gap-3 rounded-xl bg-cyan-300 px-7 py-4 text-sm font-black text-[#062033] shadow-[0_12px_35px_rgba(34,211,238,0.2)] transition hover:-translate-y-1 hover:bg-cyan-200"
          >
            <FiCalendar />
            Boka ett första möte
            <FiArrowRight className="transition group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </main>
  );
}