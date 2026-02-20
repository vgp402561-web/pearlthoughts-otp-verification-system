import { NextResponse } from "next/server";

let currentOtp = "1234";

export async function POST(req: Request) {
  const { otp } = await req.json();

  if (otp === currentOtp) {
    return NextResponse.json({ success: true });
  }

  return NextResponse.json(
    { success: false, message: "Invalid OTP" },
    { status: 400 }
  );
}

// resend OTP
export async function PUT() {
  currentOtp = Math.floor(1000 + Math.random() * 9000).toString();

  console.log("NEW OTP:", currentOtp); // see in terminal

  return NextResponse.json({ success: true });
}