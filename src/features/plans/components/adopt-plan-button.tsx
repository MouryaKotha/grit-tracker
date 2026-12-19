"use client";

import { useTransition } from "react";
import { CalendarPlus } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { adoptPlanAction } from "../actions";

export function AdoptPlanButton({ templateId, label = "Use this plan", size, variant, className }: { templateId: string; label?: string; size?: ButtonProps["size"]; variant?: ButtonProps["variant"]; className?: string }) {
  const [pending, start] = useTransition();
  return (
    <Button
      size={size}
      variant={variant}
      className={className}
      loading={pending}
      onClick={() =>
        start(async () => {
          const res = await adoptPlanAction(templateId, true);
          if (res && !res.ok) toast.error(res.error);
        })
      }
    >
      {!pending && <CalendarPlus />} {label}
    </Button>
  );
}
