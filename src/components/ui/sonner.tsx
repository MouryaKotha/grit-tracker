"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      theme="dark"
      position="top-center"
      toastOptions={{
        classNames: {
          toast: "!bg-ink-2 !border !border-line-strong !text-chalk !rounded-md !font-sans",
          description: "!text-steel",
        },
      }}
    />
  );
}
