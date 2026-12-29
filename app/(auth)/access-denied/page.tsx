import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Access Denied",
};

export default function AccessDeniedPage() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <Image
          src="/icons/apple-touch-icon.png"
          alt="DevNodes"
          width={100}
          height={100}
          className="-ml-[25px]"
        />
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          No access for this email
        </h1>
        <p className="mt-2 leading-6 text-muted-foreground">
          Try a different email or ask your manager to give you access to DevNodes.
        </p>
        <Link
          href="/login"
          className="touch-feedback mt-7 flex h-12 items-center justify-center rounded-xl bg-primary font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Use another email
        </Link>
      </div>
    </div>
  );
}
