import { describe, expect, it } from "vitest";
import { ExpenseType } from "@/entities";
import { summarizeExpenses } from "./expenses";

describe("expense breakdown", () => {
  it("keeps all categories when the selected period has no expenses", () => {
    expect(summarizeExpenses([])).toEqual({
      total: 0,
      amounts: { per_seat: 0, shared: 0, per_unit: 0 },
    });
  });

  it("sums the allocated shares before display rounding", () => {
    expect(
      summarizeExpenses([
        { type: ExpenseType.Shared, amount: 50.25 },
        { type: ExpenseType.PerSeat, amount: 100 },
        { type: ExpenseType.Shared, amount: 10.25 },
        { type: ExpenseType.PerUnit, amount: 20 },
      ]),
    ).toEqual({
      total: 180.5,
      amounts: { per_seat: 100, shared: 60.5, per_unit: 20 },
    });
  });
});
