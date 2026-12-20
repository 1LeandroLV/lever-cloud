import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !secretKey) {
      return NextResponse.json(
        { error: "Supabase server config saknas." },
        { status: 500 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "RESEND_API_KEY saknas." },
        { status: 500 }
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, secretKey);

    const body = await req.json();

    const {
      service,
      company,
      name,
      email,
      phone,
      date,
      message,
    } = body;

    if (!service || !company || !name || !email || !date) {
      return NextResponse.json(
        { error: "Fyll i alla obligatoriska fält." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("booking_requests")
      .insert([
        {
          service,
          company,
          name,
          email,
          phone: phone || null,
          preferred_date: date,
          message: message || null,
          status: "new",
        },
      ])
      .select("id")
      .single();

    if (error) {
      console.error("SUPABASE ERROR:", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    const resendResult = await resend.emails.send({
      from: "LeverCloud <noreply@levercloud.se>",
      to: ["leandro.lever.cloud@gmail.com"],
      subject: `Ny bokningsförfrågan från ${name}`,
      html: `
        <h2>Ny bokningsförfrågan</h2>

        <p><strong>Namn:</strong> ${name}</p>
        <p><strong>Företag:</strong> ${company}</p>
        <p><strong>E-post:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone || "Ej angivet"}</p>
        <p><strong>Tjänst:</strong> ${service}</p>
        <p><strong>Önskat datum:</strong> ${date}</p>

        <p><strong>Meddelande:</strong></p>
        <p>${message || "Inget meddelande angivet."}</p>
      `,
    });

    console.log("RESEND DATA:", resendResult.data);
    console.log("RESEND ERROR:", resendResult.error);

    return NextResponse.json(
      {
        success: true,
        bookingId: data.id,
        emailSent: !resendResult.error,
        resendError: resendResult.error ?? null,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("BOOKING API ERROR:", error);

    return NextResponse.json(
      { error: "Kunde inte skapa bokningsförfrågan." },
      { status: 500 }
    );
  }
}