import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!supabaseUrl || !secretKey) {
      return NextResponse.json(
        { error: "Supabase server config saknas." },
        { status: 500 }
      );
    }

    if (!resendApiKey) {
      return NextResponse.json(
        { error: "RESEND_API_KEY saknas." },
        { status: 500 }
      );
    }

    const { id } = await params;
    const quoteId = Number(id);

    if (!Number.isInteger(quoteId) || quoteId <= 0) {
      return NextResponse.json(
        { error: "Ogiltigt offert-ID." },
        { status: 400 }
      );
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
        deposit_amount
        `
      )
      .eq("id", quoteId)
      .single();

    if (error || !quote) {
      console.error("QUOTE FETCH ERROR:", error);

      return NextResponse.json(
        { error: "Offerten kunde inte hittas." },
        { status: 404 }
      );
    }

    const origin = new URL(req.url).origin;
    const quoteUrl = `${origin}/quote/${quote.id}`;

    const formatPrice = (amountInOre: number) =>
      new Intl.NumberFormat("sv-SE", {
        style: "currency",
        currency: "SEK",
        maximumFractionDigits: 0,
      }).format(amountInOre / 100);

    const emailResult = await resend.emails.send({
      from: "LeverCloud <noreply@levercloud.se>",
      to: [quote.customer_email],
      subject: `Din offert från LeverCloud – ${quote.title}`,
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
              Hej ${quote.customer_name}!
            </p>

            <p style="line-height: 1.7; color: #475569;">
              Din offert från LeverCloud är nu redo. Du kan öppna offerten,
              läsa igenom projektets omfattning och acceptera den direkt.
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
                <strong>Projekt:</strong> ${quote.title}
              </p>

              ${
                quote.company
                  ? `
                    <p style="margin: 0 0 10px;">
                      <strong>Företag:</strong> ${quote.company}
                    </p>
                  `
                  : ""
              }

              <p style="margin: 0 0 10px;">
                <strong>Totalpris:</strong> ${formatPrice(quote.amount)}
              </p>

              <p style="margin: 0;">
                <strong>Förskott:</strong> ${formatPrice(
                  quote.deposit_amount
                )}
              </p>
            </div>

            <div style="margin: 30px 0;">
              <a
                href="${quoteUrl}"
                style="
                  display: inline-block;
                  background: #67e8f9;
                  color: #08223d;
                  text-decoration: none;
                  font-weight: bold;
                  padding: 14px 24px;
                  border-radius: 10px;
                "
              >
                Visa och acceptera offert
              </a>
            </div>

            <p style="line-height: 1.7; color: #475569;">
              Har du några frågor om offerten kan du svara direkt på detta
              mejl.
            </p>

            <p style="margin-top: 30px;">
              Vänliga hälsningar,<br />
              <strong>LeverCloud</strong>
            </p>

            <hr
              style="
                border: 0;
                border-top: 1px solid #e2e8f0;
                margin: 28px 0;
              "
            />

            <p style="font-size: 12px; color: #94a3b8;">
              Offert #${quote.id}
            </p>
          </div>
        </div>
      `,
    });

    if (emailResult.error) {
      console.error("QUOTE EMAIL ERROR:", emailResult.error);

      return NextResponse.json(
        { error: "Kunde inte skicka offerten via mejl." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      quoteId: quote.id,
      sentTo: quote.customer_email,
      quoteUrl,
      message: "Offerten har skickats till kunden.",
    });
  } catch (error) {
    console.error("SEND QUOTE API ERROR:", error);

    return NextResponse.json(
      { error: "Något gick fel när offerten skulle skickas." },
      { status: 500 }
    );
  }
}