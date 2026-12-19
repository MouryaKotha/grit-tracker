"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Illustrative values for the marketing preview only. Clearly labelled as example data.
const EXAMPLE = [
  { label: "W1", value: 14200 },
  { label: "W2", value: 15100 },
  { label: "W3", value: 14800 },
  { label: "W4", value: 16300 },
  { label: "W5", value: 12100 },
  { label: "W6", value: 16900 },
  { label: "W7", value: 17400 },
  { label: "W8", value: 18200 },
];

export function AnalyticsPreviewChart() {
  return (
    <div className="h-56 w-full" role="img" aria-label="Example bar chart of weekly training volume rising over eight weeks">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={EXAMPLE} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="label" stroke="var(--steel-dim)" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="var(--steel-dim)" fontSize={11} tickLine={false} axisLine={false} width={40} tickFormatter={(v: number) => `${v / 1000}k`} />
          <Tooltip
            cursor={{ fill: "var(--ink-3)" }}
            content={({ active, payload, label }) =>
              active && payload?.length ? (
                <div className="rounded-md border border-line-strong bg-ink-2 px-3 py-2 text-xs">
                  <p className="text-steel">{label}</p>
                  <p className="tabular text-sm font-semibold text-chalk">{Number(payload[0].value).toLocaleString("en-US")} kg</p>
                </div>
              ) : null
            }
          />
          <Bar dataKey="value" fill="var(--chalk)" radius={[4, 4, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
