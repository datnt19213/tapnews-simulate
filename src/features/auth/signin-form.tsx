'use client';

import React, { useState } from 'react';

import {
  Eye,
  EyeOff,
  Lock,
  Mail,
} from 'lucide-react';

import { DailyInputComplex } from '@/components/customs';

import { OrDivider } from './components/divider';
import { SocialAuthButtons } from './components/social-button';

interface LoginFormProps {
  onForgotPassword: () => void;
  onSwitchToSignup: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onForgotPassword,
  onSwitchToSignup,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", formData);
    // Implement login logic here
  };

  return (
    <>
      <h2 className="text-center font-bold text-white text-[24px]">Log in</h2>
      <div className="px-6 sm:px-[3.75rem] flex flex-col gap-3 self-center mt-6 w-full">
        <SocialAuthButtons type="login" />
        <OrDivider />
        <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
          <DailyInputComplex
            placeholder="Work email"
            id="email"
            titleInput="Work email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            prefixComp={<Mail className="size-5 text-white" />}
            className="!bg-black !text-white"
            classNameContainer="!bg-black !text-white !border-white hover:!border-white !rounded-[14px]"
          />
          <div className="mt-1 flex items-center gap-1 px-2 h-4" />

          <DailyInputComplex
            placeholder="Password"
            id="password"
            titleInput="Password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            prefixComp={<Lock className="size-5 text-white" />}
            suffixComp={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="size-5 text-white" />
                ) : (
                  <Eye className="size-5 text-white" />
                )}
              </button>
            }
            className="!bg-black !text-white"
            classNameContainer="!bg-black !text-white !border-white hover:!border-white !rounded-[14px]"
          />
          <div className="mt-1 flex items-center gap-1 px-2 h-4" />

          <div className="mt-4 flex w-full flex-row">
            <button
              type="button"
              onClick={onForgotPassword}
              className="flex cursor-pointer flex-row items-center text-[15px] text-muted-foreground underline flex-1 grow-[2]"
            >
              Forgot password?
            </button>
            <button
              type="submit"
              className="inline-flex cursor-pointer flex-row items-center border transition duration-200 ease-in-out justify-center font-bold h-10 px-5 rounded-[14px] bg-white text-black flex-1"
            >
              Log in
            </button>
          </div>
        </form>
      </div>
      <div className="px-6 sm:px-[3.75rem] flex flex-col gap-3 self-center mt-6 w-full">
        <div className="text-[15px] text-muted-foreground flex h-16 !w-full items-center gap-0 border-t border-muted-foreground p-3 justify-center mt-4 gap-unset">
          <p>Not a member yet?</p>
          <button onClick={onSwitchToSignup} className="ml-1 !text-white">
            Sign up
          </button>
        </div>
      </div>
    </>
  );
};
