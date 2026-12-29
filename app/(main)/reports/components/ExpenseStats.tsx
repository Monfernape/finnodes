"use client";
import { formatExpense, summarizeExpenses } from "@/lib/expenses";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Expense, ExpenseReport } from "@/entities";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

type Props = {
  expenses: Expense[];
  expenseReport: ExpenseReport[];
};

const getCurrentSadqaTurn = (fromDate: string) => {
  const currentDate = fromDate ? new Date(fromDate) : new Date();
  const currentMonthIndex = currentDate.getMonth();
  const currentMonthName = currentDate.toLocaleString("default", {
    month: "long",
  });
  const turns = [
    "Usman Khalil",
    "Usman Qadir",
    "Usman Khalil",
    "Usman Qadir",
    "Usman Khalil",
    "Usman Qadir",
    "Usman Khalil",
    "Usman Qadir",
    "Usman Khalil",
    "Usman Qadir",
    "Usman Khalil",
    "Usman Qadir",
  ] as const;

  return {
    turn: turns[currentMonthIndex],
    month: currentMonthName,
  };
};

export function ExpenseStats({ expenses, expenseReport }: Props) {
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "";

  const { total: totalExpenses } = summarizeExpenses(expenses);

  const ranked = [...expenseReport].sort(
    (a, b) => b.totalExpense - a.totalExpense,
  );
  const highest = ranked[0]?.totalExpense ?? 0;

  const sadqaAmount =
    expenses.find((expense) => expense.title.toLowerCase().includes("sadqa"))
      ?.amount || 0;

  const { turn, month } = useMemo(() => getCurrentSadqaTurn(from), [from]);

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_1.65fr_1fr]">
      {/** Total expenses */}
      <Card className="bg-primary text-primary-foreground">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base font-normal">
            Total expenses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {formatExpense(totalExpenses)}
          </div>
          <p className="mt-1 text-xs text-gray-400">
            Across {expenses.length}{" "}
            {expenses.length === 1 ? "transaction" : "transactions"}
          </p>
        </CardContent>
      </Card>
      {/** Expense per manager */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base font-normal">
            Expense per manager
          </CardTitle>
        </CardHeader>
        <CardContent>
          {ranked.length === 0 && (
            <p className="text-sm text-muted-foreground">No active managers</p>
          )}
          <ol className="space-y-3 text-sm">
            {ranked.map(({ managerName, totalExpense }, index) => (
              <li
                key={index}
                className="grid grid-cols-[1fr_1fr_auto] items-center gap-3"
              >
                <span className="break-words">{managerName}</span>
                <div aria-hidden="true" className="h-2 rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width:
                        highest > 0
                          ? Math.max(0, totalExpense / highest) * 100 + "%"
                          : 0,
                    }}
                  />
                </div>
                <span className="text-right font-medium tabular-nums">
                  {formatExpense(totalExpense)}
                </span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
      {/** Sadqa Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base font-normal">Sadqa Turn</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{turn}</div>
          <p className="text-xs text-muted-foreground">For month of {month}</p>
          <div className="h-[80px] text-2xl font-bold py-4">
            {formatExpense(sadqaAmount)}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
