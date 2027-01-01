import { Expense, ExpenseCompany, ExpenseType } from "@/entities";
import { getDatePartsInAppTimeZone } from "./date";

const currency = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  maximumFractionDigits: 0,
});

export const formatExpense = (amount: number) => currency.format(amount);

export const expenseLabels = {
  [ExpenseType.PerSeat]: "Per employee",
  [ExpenseType.Shared]: "Shared",
  [ExpenseType.PerUnit]: "Per unit",
};

export function summarizeExpenses(
  expenses: Pick<Expense, "amount" | "type">[],
) {
  const amounts = {
    [ExpenseType.PerSeat]: 0,
    [ExpenseType.Shared]: 0,
    [ExpenseType.PerUnit]: 0,
  };
  let total = 0;
  for (const { amount, type } of expenses) {
    amounts[type] += amount;
    total += amount;
  }
  return { total, amounts };
}

export const companyLabels = {
  [ExpenseCompany.DevNodes]: "DevNodes",
  [ExpenseCompany.Venota]: "Venota",
};

export function monthlyCompanyTotals(
  expenses: Pick<Expense, "company" | "amount" | "created_at">[],
  startDate: string,
  endDate: string,
) {
  const monthIndex = (date: Date) => {
    const { year, month } = getDatePartsInAppTimeZone(date);
    return year * 12 + month - 1;
  };
  const start = new Date(startDate);
  const end = new Date(endDate);
  const first = monthIndex(start);
  const last = monthIndex(new Date(end.getTime() - 1));
  const rows = Array.from({ length: last - first + 1 }, (_, i) => ({
    month: new Date(
      Date.UTC(Math.floor(first / 12), (first % 12) + i, 1),
    ).toLocaleDateString("en-GB", {
      year: "numeric",
      month: "short",
      timeZone: "UTC",
    }),
    devnodes: 0,
    venota: 0,
  }));
  for (const expense of expenses) {
    const date = new Date(expense.created_at);
    if (date >= start && date < end) {
      rows[monthIndex(date) - first][
        expense.company ?? ExpenseCompany.DevNodes
      ] += expense.amount;
    }
  }
  return rows.reverse();
}
