import { LogOut } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { signOutAction } from "@/features/auth/actions";

export function SignOutButton({ variant = "outline", className, label = "Sign out" }: { variant?: ButtonProps["variant"]; className?: string; label?: string }) {
  return (
    <form action={signOutAction}>
      <Button type="submit" variant={variant} size="sm" className={className}>
        <LogOut /> {label}
      </Button>
    </form>
  );
}
