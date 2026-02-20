"use client";

import { useEffect, useState } from "react";
import OtpInput from "../components/OtpInput";
import { verifyOtp, resendOtp } from "../lib/api";
import { useRouter } from "next/navigation";

export default function OtpPage() {
  const router = useRouter();

  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(30);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  // ⏱ timer
  useEffect(() => {
    if (seconds === 0) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  // ✅ verify
  const handleVerify = async () => {
    if (otp.length < 4) return;

    setLoading(true);
    setStatus("idle");

    const res = await verifyOtp(otp);

    setLoading(false);

    if (res.success) {
      setStatus("success");

      setTimeout(() => {
        router.push("/dashboard");
      }, 1200);
    } else {
      setStatus("error");
    }
  };

  // 🔄 resend
  const handleResend = async () => {
    await resendOtp();
    setSeconds(30);
    setOtp("");
    setStatus("idle");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div
        className={`w-full max-w-sm bg-white p-6 rounded-2xl shadow space-y-6 transition
        ${status === "error" ? "animate-shake" : ""}`}
      >
        <h1 className="text-xl font-semibold text-center">
          OTP Code Verification
        </h1>

        {/* OTP INPUT */}
        <OtpInput length={4} onChange={setOtp} />

        {/* SUCCESS MESSAGE */}
        {status === "success" && (
          <p className="text-green-500 text-center font-medium">
            OTP Verified 🎉
          </p>
        )}

        {/* ERROR MESSAGE */}
        {status === "error" && (
          <p className="text-red-500 text-center text-sm">
            Invalid OTP
          </p>
        )}

        {/* VERIFY BUTTON */}
        <button
          onClick={handleVerify}
          disabled={loading || otp.length < 4}
          className="w-full bg-cyan-500 text-white py-3 rounded-xl font-medium
          disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading && (
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          )}
          Verify
        </button>

        {/* RESEND */}
        <p className="text-center text-sm text-gray-500">
          {seconds > 0 ? (
            <>
              Resend code in{" "}
              <span className="text-blue-500 font-medium">{seconds}s</span>
            </>
          ) : (
            <button
              onClick={handleResend}
              className="text-blue-500 font-medium"
            >
              Resend OTP
            </button>
          )}
        </p>
      </div>
    </div>
  );
}