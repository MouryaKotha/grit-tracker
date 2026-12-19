"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { resendVerificationAction } from "../actions";

export function ResendVerification({ email }: { email: string }) {
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  return (
    <div className="space-y-3">
      <Button
        variant="outline"
        className="w-full"
        loading={pending}
        disabled={!email}
        onClick={() =>
          start(async () => {
            const res = await resendVerificationAction(email);
            setMessage(res.ok ? (res.message ?? "Sent.") : res.error);
          })
        }
      >
        Resend verification email
      </Button>
      {message && (
        <p role="status" className="text-sm text-steel">
          {message}
        </p>
      )}
    </div>
  );
}
