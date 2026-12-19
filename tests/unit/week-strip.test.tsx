import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WeekStrip } from "@/features/plans/components/week-strip";

describe("WeekStrip", () => {
  it("labels training, rest, today and completed days", () => {
    render(<WeekStrip days={[{ weekday: 1, name: "Push A" }, { weekday: 3, name: "Legs" }]} today={3} completedWeekdays={[1]} />);
    expect(screen.getByLabelText("Mon: Push A, done")).toBeInTheDocument();
    expect(screen.getByLabelText("Wed: Legs, today")).toBeInTheDocument();
    expect(screen.getByLabelText("Tue: Rest")).toBeInTheDocument();
    expect(screen.getAllByText("Rest")).toHaveLength(5);
  });
});
