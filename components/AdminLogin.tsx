"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** Password form for the staff page. */
export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password) {
      setError("Enter the staff password.");
      return;
    }
    setBusy(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (response.ok) {
      router.refresh(); // Reload the page data now that the cookie is set.
    } else {
      const data = await response.json().catch(() => ({}));
      setError(data.message ?? "Sign-in failed. Try again.");
    }
  }

  return (
    <form className="admin-login" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="admin-password">Staff password</label>
        {error ? (
          <p className="field-error" id="admin-password-error" role="alert">
            {error}
          </p>
        ) : null}
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? "admin-password-error" : undefined}
        />
      </div>
      <button type="submit" className="button button-primary" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

/** Sign-out button shown above the enquiries list. */
export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="button button-secondary"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
