"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Lock } from "lucide-react";
import { PrimaryButton } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { adminLogin, ApiError } from "@/services";

export function AdminLoginForm({
  isExpired = false,
  nextPath = "/admin",
}: {
  isExpired?: boolean;
  nextPath?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      await adminLogin({ email: email.trim().toLowerCase(), password });
      router.replace(nextPath);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to sign in right now. Please check your connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-7 shadow-[var(--shadow-whisper)] sm:p-8"
    >
      {isExpired && !error && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-[13px] text-amber-900"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
          />
          <span>Your session has expired. Please sign in again to continue.</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-[13px] text-red-900"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
          />
          <span>{error}</span>
        </div>
      )}

      <FormField
        id="admin-email"
        label="Admin Email"
        type="email"
        required
        autoComplete="email"
        placeholder="admin@nasclinic.example"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <FormField
        id="admin-password"
        label="Password"
        type="password"
        required
        autoComplete="current-password"
        placeholder="••••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <PrimaryButton
        type="submit"
        size="lg"
        disabled={isSubmitting}
        leftIcon={<Lock aria-hidden="true" className="h-4 w-4" />}
        className="w-full"
      >
        {isSubmitting ? "Signing In..." : "Sign In to Clinic Portal"}
      </PrimaryButton>
    </form>
  );
}
