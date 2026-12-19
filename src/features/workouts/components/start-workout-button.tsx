"use client";

import { useTransition } from "react";
import { Play } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import { startWorkoutAction } from "../actions";

export function StartWorkoutButton({
  routineId,
  planId,
  label = "Start workout",
  variant = "default",
  size,
  className,
}: {
  routineId?: string;
  planId?: string;
  label?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}) {
  const [pending, start] = useTransition();
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      loading={pending}
      onClick={() =>
        start(async () => {
          const res = await startWorkoutAction({ routineId, planId });
          if (res && !res.ok) toast.error(res.error);
        })
      }
    >
      {!pending && <Play className="fill-current" />} {label}
    </Button>
  );
}
