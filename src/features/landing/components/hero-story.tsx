"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BarbellFallback } from "./barbell-fallback";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BarbellScene = dynamic(() => import("./barbell-scene"), {
  ssr: false,
  loading: () => <BarbellFallback />,
});

const STEPS = [
  {
    n: "01",
    title: "Plan the week",
    body: "Tell GRIT your goal, schedule, experience and equipment. GRIT recommends one of eight structured plans, from a three day full body program to an Arnold split, and copies it into your account so every day is editable.",
  },
  {
    n: "02",
    title: "Log every set",
    body: "Start today's session from the dashboard. Last time's weight and reps sit next to each set, one tap marks it done, and the rest timer starts on its own.",
  },
  {
    n: "03",
    title: "Read the numbers",
    body: "Weekly volume, sessions against your target, estimated one rep maxes and bodyweight, all calculated from what you actually logged.",
  },
];

const noopSubscribe = () => () => {};
let webglCache: boolean | undefined;
function hasWebGLCached() {
  if (webglCache === undefined) webglCache = hasWebGL();
  return webglCache;
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroStory() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  // null during SSR and hydration, then the real capability on the client.
  const webgl = useSyncExternalStore(noopSubscribe, hasWebGLCached, () => null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress.current = reduce ? 0 : self.progress;
        },
      });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative" aria-labelledby="hero-heading">
      <div className="hairline-grid pointer-events-none absolute inset-x-0 top-0 h-[90vh] [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-70" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-0 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="order-2 lg:order-1">
          <div className="flex flex-col justify-center pb-16 pt-6 lg:min-h-[calc(100svh-4rem)] lg:pb-24">
            <p className="eyebrow mb-6">Your Personal Training OS</p>
            <h1 id="hero-heading" className="display text-[clamp(3.4rem,min(11vw,13vh),8.5rem)]">
              Train hard.
              <br />
              Track every rep.
              <br />
              <span className="text-steel">Build strength.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-chalk-dim">
              GRIT turns your goal and schedule into a weekly training plan, logs each set in a couple of taps, and shows
              how your strength, volume and bodyweight change over time.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/signup" className={buttonVariants({ size: "lg" })}>
                Create your account <ArrowRight />
              </Link>
              <Link href="#features" className={buttonVariants({ size: "lg", variant: "outline" })}>
                See what is inside
              </Link>
            </div>
          </div>

          <ol className="space-y-6 pb-24 lg:space-y-0">
            {STEPS.map((s, i) => (
              <li
                key={s.n}
                data-step
                className={cn(
                  "border-t border-line py-8 transition-opacity duration-500 lg:flex lg:min-h-[70vh] lg:flex-col lg:justify-center",
                  active === i ? "opacity-100" : "lg:opacity-35",
                )}
              >
                <p className="display mb-4 text-6xl text-steel-dim tabular">{s.n}</p>
                <h2 className="display mb-4 text-5xl">{s.title}</h2>
                <p className="max-w-md text-[17px] leading-relaxed text-steel">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative h-[34vh] min-h-60 lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]">
            {webgl === false ? <BarbellFallback /> : webgl ? <BarbellScene progress={progress} /> : <BarbellFallback />}
            <div className="pointer-events-none absolute bottom-6 left-0 right-0 hidden justify-center gap-2 lg:flex" aria-hidden>
              {STEPS.map((s, i) => (
                <span key={s.n} className={cn("h-1 w-8 rounded-full transition-colors", active === i ? "bg-chalk" : "bg-line-strong")} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
