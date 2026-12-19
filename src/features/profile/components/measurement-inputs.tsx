"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { cmToIn, inToCm, kgToLb, lbToKg, round } from "@/lib/units";
import type { UnitSystem } from "@/lib/domain";

const parse = (s: string) => (s.trim() === "" ? NaN : Number(s));

export function HeightInput({
  id,
  valueCm,
  onChange,
  unitSystem,
  invalid,
}: {
  id: string;
  valueCm: number | undefined;
  onChange: (cm: number) => void;
  unitSystem: UnitSystem;
  invalid?: boolean;
}) {
  const totalIn = valueCm && Number.isFinite(valueCm) ? Math.round(cmToIn(valueCm)) : undefined;
  const [ft, setFt] = useState(totalIn != null ? String(Math.floor(totalIn / 12)) : "");
  const [inches, setInches] = useState(totalIn != null ? String(totalIn % 12) : "");
  const [cm, setCm] = useState(valueCm && Number.isFinite(valueCm) ? String(round(valueCm, 0)) : "");

  if (unitSystem === "metric") {
    return (
      <div className="relative">
        <Input
          id={id}
          inputMode="decimal"
          type="number"
          step="0.5"
          value={cm}
          aria-invalid={invalid}
          onChange={(e) => {
            setCm(e.target.value);
            onChange(parse(e.target.value));
          }}
          className="pr-12"
        />
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-steel">cm</span>
      </div>
    );
  }

  const update = (f: string, i: string) => {
    const feet = parse(f);
    const inch = i.trim() === "" ? 0 : Number(i);
    onChange(Number.isFinite(feet) ? round(inToCm(feet * 12 + inch), 1) : NaN);
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="relative">
        <Input
          id={id}
          aria-label="Feet"
          inputMode="numeric"
          type="number"
          value={ft}
          aria-invalid={invalid}
          onChange={(e) => {
            setFt(e.target.value);
            update(e.target.value, inches);
          }}
          className="pr-10"
        />
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-steel">ft</span>
      </div>
      <div className="relative">
        <Input
          aria-label="Inches"
          inputMode="numeric"
          type="number"
          value={inches}
          aria-invalid={invalid}
          onChange={(e) => {
            setInches(e.target.value);
            update(ft, e.target.value);
          }}
          className="pr-10"
        />
        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-steel">in</span>
      </div>
    </div>
  );
}

export function WeightInput({
  id,
  valueKg,
  onChange,
  unitSystem,
  invalid,
}: {
  id: string;
  valueKg: number | undefined;
  onChange: (kg: number) => void;
  unitSystem: UnitSystem;
  invalid?: boolean;
}) {
  const initial = valueKg && Number.isFinite(valueKg) ? String(round(unitSystem === "imperial" ? kgToLb(valueKg) : valueKg, 1)) : "";
  const [text, setText] = useState(initial);
  return (
    <div className="relative">
      <Input
        id={id}
        inputMode="decimal"
        type="number"
        step="0.1"
        value={text}
        aria-invalid={invalid}
        onChange={(e) => {
          setText(e.target.value);
          const n = parse(e.target.value);
          onChange(Number.isFinite(n) ? round(unitSystem === "imperial" ? lbToKg(n) : n, 2) : NaN);
        }}
        className="pr-12"
      />
      <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-steel">
        {unitSystem === "imperial" ? "lb" : "kg"}
      </span>
    </div>
  );
}
