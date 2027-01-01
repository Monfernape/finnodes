import { describe, expect, it } from "vitest";
import { ExpenseCompany, ExpenseType } from "@/entities";
import { monthlyCompanyTotals, summarizeExpenses } from "./expenses";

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

it("groups legacy and assigned expenses by Karachi month, including empty months", () => {
  const rows = monthlyCompanyTotals(
    [
      { amount: 5, created_at: "2026-12-31T18:59:59Z" },
      {
        amount: 8,
        company: ExpenseCompany.DevNodes,
        created_at: "2026-12-15T00:00:00Z",
      },
      {
        amount: 9,
        company: ExpenseCompany.Venota,
        created_at: "2026-12-31T19:00:00Z",
      },
      { amount: 12, created_at: "2027-02-28T19:00:00Z" },
    ],
    "2026-11-30T19:00:00Z",
    "2027-02-28T19:00:00Z",
  );
  expect(rows).toEqual([
    { month: "Feb 2027", devnodes: 0, venota: 0 },
    { month: "Jan 2027", devnodes: 0, venota: 9 },
    { month: "Dec 2026", devnodes: 13, venota: 0 },
  ]);
});
