"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const AXIS = { stroke: "var(--steel-dim)", fontSize: 11, tickLine: false, axisLine: false } as const;

function TooltipBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line-strong bg-ink-2 px-3 py-2 text-xs shadow-xl">
      <p className="text-steel">{label}</p>
      <p className="tabular text-sm font-semibold text-chalk">{value}</p>
    </div>
  );
}

export function VolumeChart({ data, unit }: { data: { label: string; value: number }[]; unit: string }) {
  return (
    <div className="h-44 w-full" aria-hidden>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="label" {...AXIS} />
          <YAxis {...AXIS} width={44} tickFormatter={(v: number) => (v >= 1000 ? `${Math.round(v / 100) / 10}k` : String(v))} />
          <Tooltip
            cursor={{ fill: "var(--ink-3)" }}
            content={({ active, payload, label }) =>
              active && payload?.length ? <TooltipBox label={`Week of ${label}`} value={`${Number(payload[0].value).toLocaleString("en-US")} ${unit}`} /> : null
            }
          />
          <Bar dataKey="value" fill="var(--chalk)" radius={[4, 4, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BodyweightChart({ data, unit }: { data: { label: string; value: number }[]; unit: string }) {
  const values = data.map((d) => d.value);
  const min = Math.floor(Math.min(...values) - 1);
  const max = Math.ceil(Math.max(...values) + 1);
  return (
    <div className="h-44 w-full" aria-hidden>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--line)" />
          <XAxis dataKey="label" {...AXIS} minTickGap={24} />
          <YAxis {...AXIS} width={40} domain={[min, max]} />
          <Tooltip
            cursor={{ stroke: "var(--steel-dim)", strokeDasharray: "3 3" }}
            content={({ active, payload, label }) =>
              active && payload?.length ? <TooltipBox label={String(label)} value={`${payload[0].value} ${unit}`} /> : null
            }
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--chalk)"
            strokeWidth={2}
            dot={data.length <= 20 ? { r: 4, fill: "var(--chalk)", stroke: "var(--ink-1)", strokeWidth: 2 } : false}
            activeDot={{ r: 5, fill: "var(--chalk)", stroke: "var(--ink-1)", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
