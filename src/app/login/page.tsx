"use client";

import React from "react";
import LoginPage from "@/components/auth/LoginPage";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const handleLogin = () => {
    router.push("/dashboard");
  };

  return <LoginPage onLogin={handleLogin} />;
}
