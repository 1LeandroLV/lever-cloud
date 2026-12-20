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

    // 1. Spara bokningen i Supabase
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

    // 2. Skicka adminmejl till LeverCloud
    const adminEmail = await resend.emails.send({
      from: "LeverCloud <noreply@levercloud.se>",
      to: ["leandro.lever.cloud@gmail.com"],
      replyTo: email,
      subject: `Ny bokningsförfrågan från ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2 style="color: #08223d;">Ny bokningsförfrågan</h2>

          <p><strong>Namn:</strong> ${name}</p>
          <p><strong>Företag:</strong> ${company}</p>
          <p><strong>E-post:</strong> ${email}</p>
          <p><strong>Telefon:</strong> ${phone || "Ej angivet"}</p>
          <p><strong>Tjänst:</strong> ${service}</p>
          <p><strong>Önskat datum:</strong> ${date}</p>

          <p><strong>Meddelande:</strong></p>
          <p>${message || "Inget meddelande angivet."}</p>

          <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 24px 0;" />

          <p style="font-size: 12px; color: #64748b;">
            Booking ID: ${data.id}
          </p>
        </div>
      `,
    });

    console.log("ADMIN EMAIL DATA:", adminEmail.data);
    console.log("ADMIN EMAIL ERROR:", adminEmail.error);

    // 3. Skicka bekräftelse till kunden
    const customerEmail = await resend.emails.send({
      from: "LeverCloud <noreply@levercloud.se>",
      to: [email],
      subject: "Vi har tagit emot din förfrågan – LeverCloud",
      html: `
        <div
          style="
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: 0 auto;
            background: #ffffff;
            color: #0f172a;
          "
        >
          <div
            style="
              background: #08223d;
              padding: 32px;
              border-radius: 16px 16px 0 0;
            "
          >
            <h1
              style="
                margin: 0;
                color: #ffffff;
                font-size: 26px;
              "
            >
              Lever<span style="color: #67e8f9;">Cloud</span>
            </h1>
          </div>

          <div
            style="
              padding: 32px;
              border: 1px solid #e2e8f0;
              border-top: 0;
              border-radius: 0 0 16px 16px;
            "
          >
            <p style="font-size: 18px; font-weight: bold;">
              Hej ${name}!
            </p>

            <p style="line-height: 1.7; color: #475569;">
              Tack för din förfrågan till LeverCloud. Jag har tagit emot dina
              uppgifter och återkommer så snart som möjligt för att gå igenom
              ditt projekt och nästa steg.
            </p>

            <div
              style="
                margin: 28px 0;
                padding: 20px;
                background: #f0fdff;
                border-radius: 12px;
              "
            >
              <p style="margin: 0 0 10px;">
                <strong>Tjänst:</strong> ${service}
              </p>

              <p style="margin: 0 0 10px;">
                <strong>Företag:</strong> ${company}
              </p>

              <p style="margin: 0;">
                <strong>Önskat datum:</strong> ${date}
              </p>
            </div>

            <p style="line-height: 1.7; color: #475569;">
              Det första samtalet är kostnadsfritt och utan bindning.
              Tillsammans går vi igenom behov, funktioner och vilken lösning
              som passar verksamheten bäst.
            </p>

            <p style="margin-top: 30px;">
              Vänliga hälsningar,<br />
              <strong>LeverCloud</strong>
            </p>
          </div>
        </div>
      `,
    });

    console.log("CUSTOMER EMAIL DATA:", customerEmail.data);
    console.log("CUSTOMER EMAIL ERROR:", customerEmail.error);

    return NextResponse.json(
      {
        success: true,
        bookingId: data.id,
        adminEmailSent: !adminEmail.error,
        customerEmailSent: !customerEmail.error,
        message: "Bokningsförfrågan har skickats.",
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