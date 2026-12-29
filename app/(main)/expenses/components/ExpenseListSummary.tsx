import { Expense, ExpenseType } from "@/entities";
import {
  expenseLabels,
  formatExpense,
  summarizeExpenses,
} from "@/lib/expenses";

const categories = [
  { type: ExpenseType.PerSeat, color: "bg-primary" },
  { type: ExpenseType.Shared, color: "bg-[#707074]" },
  { type: ExpenseType.PerUnit, color: "bg-[#b4b4b9]" },
];

export const ExpenseListSummary = ({ expenses }: { expenses: Expense[] }) => {
  const { total, amounts } = summarizeExpenses(expenses);
  const showBar =
    total > 0 && categories.every(({ type }) => amounts[type] >= 0);

  return (
    <section className="flex flex-col gap-3 rounded-[14px] border bg-card p-4 sm:p-6 md:flex-row md:items-center md:justify-between">
      <div className="min-w-0">
        <h2 className="text-[13px] text-muted-foreground">Total expenses</h2>
        <p className="break-words text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
          {formatExpense(total)}
        </p>
      </div>
      <div className="min-w-0 md:w-[57%]">
        {showBar && (
          <div
            aria-hidden="true"
            className="mb-3 flex h-2 gap-0.5 overflow-hidden rounded-full"
          >
            {categories.map(({ type, color }) =>
              amounts[type] > 0 ? (
                <div
                  key={type}
                  className={color}
                  style={{ flex: amounts[type] }}
                />
              ) : null,
            )}
          </div>
        )}
        <dl className="flex flex-wrap justify-between gap-2">
          {categories.map(({ type, color }) => (
            <div key={type} className="min-w-0">
              <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className={`h-2 w-2 rounded-sm ${color}`} />
                {expenseLabels[type]}
              </dt>
              <dd className="mt-1 break-words text-[13px] font-semibold tabular-nums sm:text-sm">
                {formatExpense(amounts[type])}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
