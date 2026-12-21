import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const secretKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !secretKey) {
      return NextResponse.json(
        { error: "Supabase server config saknas." },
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

    const { data, error } = await supabaseAdmin
      .from("quotes")
      .update({
        status: "accepted",
        accepted_at: new Date().toISOString(),
      })
      .eq("id", quoteId)
      .select("id, status, accepted_at")
      .single();

    if (error) {
      console.error("ACCEPT QUOTE ERROR:", error);

      return NextResponse.json(
        { error: "Kunde inte acceptera offerten." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      quote: data,
      message: "Offerten har accepterats.",
    });
  } catch (error) {
    console.error("ACCEPT QUOTE API ERROR:", error);

    return NextResponse.json(
      { error: "Något gick fel." },
      { status: 500 }
    );
  }
}