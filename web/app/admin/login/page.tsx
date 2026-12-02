import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";
import { adminConfigured } from "@/lib/auth";

export const metadata: Metadata = { title: "Management sign in", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-green px-6 text-ivory">
      <div className="w-full max-w-md bg-ivory p-8 text-char">
        <p className="font-serif text-3xl tracking-[0.14em] text-green">AKRU CITY</p>
        <h1 className="mt-4 font-serif text-4xl text-green">Management</h1>
        <LoginForm unconfigured={!adminConfigured()} />
      </div>
    </main>
  );
}
