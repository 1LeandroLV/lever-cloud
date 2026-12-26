import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

    if (!supabaseUrl || !secretKey || !stripeKey || !appUrl) {
      return NextResponse.json(
        { error: "Serverkonfiguration saknas." },
        { status: 500 }
      );
    }

    const stripe = new Stripe(stripeKey);
    const supabaseAdmin = createClient(supabaseUrl, secretKey);

    const { id } = await params;
    const quoteId = Number(id);

    if (!Number.isSafeInteger(quoteId) || quoteId <= 0) {
      return NextResponse.json(
        { error: "Ogiltigt offert-ID." },
        { status: 400 }
      );
    }

    const { data: quote, error } = await supabaseAdmin
      .from("quotes")
      .select(
        `
        id,
        title,
        customer_email,
        deposit_amount,
        status,
        payment_status
        `
      )
      .eq("id", quoteId)
      .single();

    if (error || !quote) {
      return NextResponse.json(
        { error: "Offerten hittades inte." },
        { status: 404 }
      );
    }

    if (quote.status !== "accepted") {
      return NextResponse.json(
        { error: "Offerten måste accepteras först." },
        { status: 400 }
      );
    }

    if (quote.payment_status === "paid") {
      return NextResponse.json(
        { error: "Förskottet är redan betalt." },
        { status: 409 }
      );
    }

    if (
      !Number.isSafeInteger(quote.deposit_amount) ||
      quote.deposit_amount <= 0
    ) {
      return NextResponse.json(
        { error: "Ogiltigt förskottsbelopp." },
        { status: 400 }
      );
    }

    const baseUrl = appUrl.replace(/\/+$/, "");

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      customer_email: quote.customer_email,

      line_items: [
        {
          price_data: {
            currency: "sek",
            product_data: {
              name: `Förskott – ${quote.title}`,
              description: `LeverCloud · Offert #${quote.id}`,
            },
            unit_amount: quote.deposit_amount,
          },
          quantity: 1,
        },
      ],

      metadata: {
        quote_id: String(quote.id),
        payment_type: "deposit",
      },

      success_url: `${baseUrl}/quote/${quote.id}?payment=success`,
      cancel_url: `${baseUrl}/quote/${quote.id}?payment=cancelled`,
    });

    return NextResponse.json({
      success: true,
      url: session.url,
      sessionId: session.id,
    });
  } catch (error) {
    console.error("QUOTE CHECKOUT ERROR:", error);

    return NextResponse.json(
      { error: "Kunde inte starta betalningen." },
      { status: 500 }
    );
  }
}