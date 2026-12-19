import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <aside className="relative hidden overflow-hidden border-r border-line bg-ink-1 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="hairline-grid absolute inset-0 opacity-60" aria-hidden />
        <Link href="/" className="relative w-fit" aria-label="GRIT home">
          <Logo />
        </Link>
        <div className="relative space-y-6">
          <p className="display text-[clamp(3.5rem,7vw,6.5rem)] text-chalk">
            Every rep
            <br />
            on the record.
          </p>
          <p className="max-w-md text-[15px] leading-relaxed text-steel">
            Plan the week, log the sets, watch the numbers move. GRIT keeps your training in one place so you can
            spend your energy under the bar.
          </p>
        </div>
        <p className="eyebrow relative">Train Hard. Track Every Rep. Build Strength.</p>
      </aside>

      <main id="main" className="flex flex-col px-5 py-8 sm:px-10 lg:justify-center lg:px-16">
        <Link href="/" className="mb-12 w-fit lg:hidden" aria-label="GRIT home">
          <Logo />
        </Link>
        <div className="mx-auto w-full max-w-sm">
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1 className="display mb-3 text-5xl">{title}</h1>
          {description && <div className="mb-8 text-[15px] leading-relaxed text-steel">{description}</div>}
          {children}
          {footer && <div className="mt-8 text-sm text-steel">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
