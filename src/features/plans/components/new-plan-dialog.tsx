"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { createPlanAction } from "../actions";

export function NewPlanDialog({ level }: { level: "beginner" | "intermediate" | "advanced" }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [pending, start] = useTransition();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus /> Custom plan
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            start(async () => {
              const res = await createPlanAction({ name, description: "", level, goal: null });
              if (res && !res.ok) toast.error(res.error);
            });
          }}
        >
          <DialogHeader>
            <DialogTitle>New custom plan</DialogTitle>
            <DialogDescription>Start with an empty week, then assign your routines to training days.</DialogDescription>
          </DialogHeader>
          <div className="p-5">
            <Field label="Plan name" htmlFor="new-plan-name">
              <Input id="new-plan-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} required autoFocus placeholder="Summer strength block" />
            </Field>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" loading={pending} disabled={!name.trim()}>Create plan</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
