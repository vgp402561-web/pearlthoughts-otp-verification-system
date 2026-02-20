"use client";

import { useRef } from "react";

type Props = {
  length: number;
  onChange: (otp: string) => void;
};

export default function OtpInput({ length, onChange }: Props) {
  const inputs = useRef<HTMLInputElement[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value.replace(/\D/, "");
    e.target.value = value;

    if (value && index < length - 1) {
      inputs.current[index + 1].focus();
    }

    const otp = inputs.current.map((input) => input?.value || "").join("");
    onChange(otp);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !inputs.current[index].value && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <div className="flex justify-between gap-3">
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          maxLength={1}
          ref={(el) => {
            if (el) inputs.current[i] = el;
          }}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          className="w-14 h-14 text-center text-lg border rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
      ))}
    </div>
  );
}