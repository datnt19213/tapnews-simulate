'use client';
import React, { useState } from "react";
import { LoginForm } from "./signin-form";
import { SignupForm } from "./signup-form";
import { ResetPasswordForm } from "./resetpassword-form";

type AuthMode = "login" | "signup" | "reset";

export const Onboarding = () => {
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  const renderAuthForm = () => {
    switch (authMode) {
      case "login":
        return (
          <LoginForm
            onForgotPassword={() => setAuthMode("reset")}
            onSwitchToSignup={() => setAuthMode("signup")}
          />
        );
      case "signup":
        return <SignupForm onSwitchToLogin={() => setAuthMode("login")} />;
      case "reset":
        return <ResetPasswordForm onBackToLogin={() => setAuthMode("login")} />;
      default:
        return null;
    }
  };

  return <>{renderAuthForm()}</>;
};
