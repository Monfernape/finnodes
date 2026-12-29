import type { Metadata } from "next";
import React, { Suspense } from "react";
import Image from "next/image";
import { redirect } from "next/navigation";

import { LoginForm } from "./components/LoginForm";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Login",
};

const LoginPage = async ({
  searchParams,
}: {
  searchParams: Promise<{
    code?: string;
    next?: string;
  }>;
}) => {
  const { code, next } = await searchParams;
  if (code) {
    const callbackParams = new URLSearchParams({
      code,
      next: next ?? "/",
    });
    redirect(`/auth/callback?${callbackParams.toString()}`);
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  return (
    <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden bg-white px-4 py-12 sm:py-16">
      <div className="relative z-10 flex w-full max-w-sm flex-col gap-6">
        <Image
          src="/icons/apple-touch-icon.png"
          alt="DevNodes"
          width={100}
          height={100}
          className="-my-6 -ml-[25px]"
          priority
        />
        <div className="space-y-2">
          <h1 className="text-[clamp(1.4375rem,6.9vw,1.875rem)] font-semibold leading-tight tracking-tight">Sign in to DevNodes</h1>
          <p className="text-sm leading-6 text-gray-500">
            We’ll email you a one-time code.
          </p>
        </div>
        <div className="w-full max-w-sm">
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
