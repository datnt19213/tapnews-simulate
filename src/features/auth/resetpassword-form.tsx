"use client";

import React, { useState } from 'react';

import {
  ArrowLeft,
  Mail,
} from 'lucide-react';

import { DailyInputComplex } from '@/components/customs';

interface ResetPasswordFormProps {
  onBackToLogin: () => void;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  onBackToLogin,
}) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Reset password for:", email);
    // Implement reset password logic here
  };

  return (
    <>
      <h2 className="text-center font-bold text-white text-[24px]">
        Reset password
      </h2>

      <div className="px-6 sm:px-[3.75rem] flex flex-col gap-6 self-center mt-6 w-full">
        <p className="text-center text-muted-foreground mt-2 mb-6 text-[17px]">
          Enter the email address you registered with and we will send you a
          verification code.
        </p>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <DailyInputComplex
            placeholder="Email"
            id="reset-email"
            titleInput="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            prefixComp={<Mail className="size-5 text-white" />}
            className="!bg-black !text-white"
            classNameContainer="!bg-black !text-white !border-white hover:!border-white !rounded-[14px]"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer flex-row items-center border transition duration-200 ease-in-out justify-center font-bold h-12 px-6 rounded-[14px] bg-white text-black mt-4"
          >
            Send verification code
          </button>
        </form>
        <div className="flex items-center justify-center border-t border-muted-foreground py-6">
          <button
            onClick={onBackToLogin}
            className="flex items-center text-[15px] underline !text-white"
          >
            <ArrowLeft className="size-4 mr-2 " />
            Back to log in
          </button>
        </div>
      </div>
    </>
  );
};
