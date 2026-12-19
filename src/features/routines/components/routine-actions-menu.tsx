"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Copy, MoreHorizontal, Pencil, Play, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { deleteRoutineAction, duplicateRoutineAction } from "../actions";
import { startWorkoutAction } from "@/features/workouts/actions";

export function RoutineActionsMenu({ id, name, inPlans }: { id: string; name: string; inPlans: string[] }) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pending, start] = useTransition();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${name}`} className="relative z-10">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => start(async () => {
            const res = await startWorkoutAction({ routineId: id });
            if (!res.ok) toast.error(res.error);
          })}>
            <Play /> Start workout
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => router.push(`/routines/${id}`)}>
            <Pencil /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() =>
              start(async () => {
                const res = await duplicateRoutineAction(id);
                if (!res.ok) return void toast.error(res.error);
                toast.success("Routine duplicated");
                router.refresh();
              })
            }
          >
            <Copy /> Duplicate
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem destructive onSelect={() => setConfirmOpen(true)}>
            <Trash2 /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {name}?</DialogTitle>
            <DialogDescription>
              {inPlans.length
                ? `It is scheduled in ${inPlans.join(", ")}. Those days will become rest days.`
                : "This cannot be undone. Logged workouts keep their history."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button
              variant="destructive"
              loading={pending}
              onClick={() =>
                start(async () => {
                  const res = await deleteRoutineAction(id);
                  if (!res.ok) return void toast.error(res.error);
                  toast.success("Routine deleted");
                  setConfirmOpen(false);
                  router.refresh();
                })
              }
            >
              Delete routine
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
