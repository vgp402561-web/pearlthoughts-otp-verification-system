export const verifyOtp = async (otp: string) => {
  const res = await fetch("/api/verify-otp", {
    method: "POST",
    body: JSON.stringify({ otp }),
  });

  return res.json();
};

export const resendOtp = async () => {
  await fetch("/api/verify-otp", {
    method: "PUT",
  });
};