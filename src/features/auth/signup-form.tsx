"use client";
import React, { useState } from 'react';

import {
  ArrowRight,
  Mail,
} from 'lucide-react';

import { DailyInputComplex } from '@/components/customs';

import { OrDivider } from './components/divider';
import { SocialAuthButtons } from './components/social-button';

interface SignupFormProps {
  onSwitchToLogin: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({ onSwitchToLogin }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Signup attempt:", email);
    // Implement signup logic here
  };

  return (
    <>
      <h2 className="text-center font-bold text-white text-[24px]">Sign up</h2>

      <div className="px-6 sm:px-[3.75rem] flex flex-col gap-3 self-center mt-3 w-full">
        <p className="text-center text-muted-foreground mb-3 text-[17px]">
          Once you sign up, your personal feed will be ready to explore.
        </p>
        <SocialAuthButtons type="signup" />
        <OrDivider />
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="relative">
            <DailyInputComplex
              placeholder="Email"
              id="signup-email"
              titleInput="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              prefixComp={<Mail className="size-5 text-white" />}
              suffixComp={
                <button type="submit" className="p-1">
                  <ArrowRight className="size-5 text-white" />
                </button>
              }
              className="!bg-black !text-white pr-12"
              classNameContainer="!bg-black !text-white !border-white hover:!border-white !rounded-[14px]"
            />
          </div>
          <div className="text-[13px] text-muted-foreground text-center">
            By continuing, you agree to the{" "}
            <a href="#" className="text-white underline">
              Terms of Service
            </a>{" "}
            and the{" "}
            <a href="#" className="text-white underline">
              Privacy Policy
            </a>
            .
          </div>
        </form>
      </div>
      <div className="px-6 sm:px-[3.75rem] flex flex-col gap-3 self-center mt-6 w-full">
        <div className="text-[15px] text-muted-foreground flex h-16 !w-full items-center gap-0 border-t border-muted-foreground p-3 justify-center mt-4 gap-unset">
          <p>Already using daily.dev?</p>
          <button onClick={onSwitchToLogin} className="ml-1 !text-white">
            Log in
          </button>
        </div>
      </div>
    </>
  );
};
