"use client";

import { FormEvent, useState } from "react";

export function LoginForm({ unconfigured }: { unconfigured: boolean }) {
  const [error, setError] = useState(unconfigured ? "Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in web/.env.local, then restart the server." : "");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const password = String(new FormData(e.currentTarget).get("password") || "");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(body.error || "Sign-in failed.");
      setPending(false);
      return;
    }
    window.location.href = "/admin";
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4">
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" disabled={unconfigured} />
      </div>
      {error && <p className="err">{error}</p>}
      <button className="btn btn-gold" type="submit" disabled={pending || unconfigured}>Enter</button>
    </form>
  );
}
