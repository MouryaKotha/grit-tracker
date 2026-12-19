import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh flex-col items-start justify-center gap-6 px-6 sm:px-16">
      <Logo />
      <p className="eyebrow">404</p>
      <h1 className="display text-[clamp(3rem,10vw,7rem)]">Missed the lift.</h1>
      <p className="max-w-md text-steel">That page does not exist, or it belongs to another account.</p>
      <div className="flex gap-2">
        <Link href="/dashboard" className={buttonVariants()}>Go to dashboard</Link>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>Home</Link>
      </div>
    </main>
  );
}
