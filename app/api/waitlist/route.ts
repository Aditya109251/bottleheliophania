import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://lmfuxxdmdnmwzvjwxrab.supabase.co";
const supabaseServiceKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxtZnV4eGRtZG5td3p2and4cmFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2MTMzNDYsImV4cCI6MjA4MTE4OTM0Nn0.MjcOLcXyoVCWMUlj6n3hxxHFdk1NkAZ6D8TQLwoEwm8";

const supabase = createClient(supabaseUrl, supabaseServiceKey);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, whatsapp, userType } = body;

    const { error } = await supabase.from("waitlist").insert({
      name,
      email,
      whatsapp,
      user_type: userType,
    });

    if (error) {
      console.error("Supabase insert error:", error.message);
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("API error:", err.message);
    return NextResponse.json(
      { ok: false, error: "Unexpected server error" },
      { status: 500 }
    );
  }
}
