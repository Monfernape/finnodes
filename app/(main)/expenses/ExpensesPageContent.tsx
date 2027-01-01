import { loadExpenses } from "@/utils/supabase/expenses";
import { ExpenseTabs } from "./components/ExpenseTabs";
import React from "react";

import { ExpenseType, Manager, ManagerStatus } from "@/entities";
import { getDateRangeBounds } from "@/lib/date";
import { DatabaseTable } from "@/utils/supabase/db";
import { createClient } from "@/utils/supabase/server";

import { DateRangeFilter } from "../../../components/shared/DateRangeFilter";
import { ExpenseManagerFilter } from "./components/ExpenseManagerFilter";
import { ExpenseListSummary } from "./components/ExpenseListSummary";
import { ExpensesList } from "./components/ExpensesList";

type ExpenseSearchParams = {
  from?: string;
  to?: string;
  manager?: string;
};

export const ExpensesPageContent = async ({
  searchParams,
}: {
  searchParams: Promise<ExpenseSearchParams>;
}) => {
  const resolvedSearchParams = await searchParams;
  const supabaseClient = await createClient();
  const { startDate, endDate } = getDateRangeBounds({
    from: resolvedSearchParams?.from,
    to: resolvedSearchParams?.to,
  });

  const managerFilter = resolvedSearchParams.manager;
  const [allExpenses, { data: _managers }, seatCount] = await Promise.all([
    loadExpenses(supabaseClient, startDate, endDate),
    supabaseClient
      .from(DatabaseTable.Managers)
      .select()
      .neq("status", ManagerStatus.Inactive)
      .returns<Manager[]>(),
    managerFilter
      ? supabaseClient
          .from(DatabaseTable.Seats)
          .select("id", { count: "exact", head: true })
          .then(({ count }) => count ?? 0)
      : 0,
  ]);

  let expenses = allExpenses;
  const managers = _managers || [];
  let selectedManager: Manager | undefined;

  if (managerFilter) {
    selectedManager = managers.find(
      (manager) => manager.id.toString() === managerFilter
    );

    if (selectedManager) {
      const managerId = selectedManager.id;
      const managerSeatShare = seatCount ? selectedManager.seats.length / seatCount : 0;

      const perUnitExpenses = expenses.filter(
        (expense) =>
          expense.type === ExpenseType.PerUnit &&
          expense.unit_manager === managerId
      );
      const perSeatExpenses = expenses
        .filter((expense) => expense.type === ExpenseType.PerSeat)
        .map((expense) => ({
          ...expense,
          amount: expense.amount * managerSeatShare,
        }));

      const sharedExpenses = expenses
        .filter((expense) => expense.type === ExpenseType.Shared)
        .map((expense) => ({
          ...expense,
          amount: expense.amount / managers.length,
        }));

      expenses = [...perUnitExpenses, ...perSeatExpenses, ...sharedExpenses];
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
      <ExpenseTabs dates={resolvedSearchParams} />
      <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:flex sm:items-center">
        <ExpenseManagerFilter managers={managers} />
        <DateRangeFilter className="w-full sm:w-auto" />
      </div>
      <ExpenseListSummary expenses={expenses} />
      <ExpensesList expenses={expenses} managers={managers} />
    </div>
  );
};
