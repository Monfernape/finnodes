import { Expense, ExpenseType } from "@/entities";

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
