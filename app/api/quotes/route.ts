import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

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

    const supabaseAdmin = createClient(supabaseUrl, secretKey);

    const body = await req.json();
    console.log("QUOTE BODY:", body);

    const {
      bookingRequestId,
      customerName,
      customerEmail,
      company,
      title,
      description,
      amount,
      depositAmount,
    } = body;

    if (
      !bookingRequestId ||
      !customerName ||
      !customerEmail ||
      !title ||
      !description ||
      !amount
    ) {
      return NextResponse.json(
        { error: "Alla obligatoriska offertfält måste fyllas i." },
        { status: 400 }
      );
    }

    const amountNumber = Number(amount);
    const depositNumber = Number(depositAmount || 0);

    if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
      return NextResponse.json(
        { error: "Ogiltigt totalbelopp." },
        { status: 400 }
      );
    }

    if (
      !Number.isFinite(depositNumber) ||
      depositNumber < 0 ||
      depositNumber > amountNumber
    ) {
      return NextResponse.json(
        { error: "Ogiltigt förskottsbelopp." },
        { status: 400 }
      );
    }

    // Kronor -> öre
    const amountInOre = Math.round(amountNumber * 100);
    const depositInOre = Math.round(depositNumber * 100);
    const remainingInOre = amountInOre - depositInOre;

    const { data, error } = await supabaseAdmin
      .from("quotes")
      .insert([
        {
          booking_request_id: bookingRequestId,
          customer_name: customerName,
          customer_email: customerEmail,
          company: company || null,
          title,
          description,
          amount: amountInOre,
          deposit_amount: depositInOre,
          remaining_amount: remainingInOre,
          status: "draft",
          payment_status: "unpaid",
        },
      ])
      .select("id")
      .single();

    if (error) {
      console.error("QUOTE SUPABASE ERROR:", error);

      return NextResponse.json(
        {
          error: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        quoteId: data.id,
        amount: amountInOre,
        depositAmount: depositInOre,
        remainingAmount: remainingInOre,
        message: "Offerten har skapats.",
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("QUOTE API ERROR:", error);

    return NextResponse.json(
      { error: "Kunde inte skapa offerten." },
      { status: 500 }
    );
  }
}