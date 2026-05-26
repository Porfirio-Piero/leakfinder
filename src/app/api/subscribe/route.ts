import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, results } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email required" },
        { status: 400 }
      );
    }

    // For MVP, store in a simple JSON file
    // In production, this would send to an email service like Resend
    console.log(`[LeakFinder] New lead: ${email}, biggest leak: ${results?.biggestLeakLabel}, score: ${results?.overall}`);

    return NextResponse.json({ success: true, message: "Email captured" });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}