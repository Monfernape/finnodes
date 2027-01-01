import { loadExpenses } from "@/utils/supabase/expenses";
import { ExpenseTabs } from "../expenses/components/ExpenseTabs";
import { MonthlyCompanyReport } from "./components/MonthlyCompanyReport";
import type { Metadata } from "next";
import React from "react";
import { ExpenseStats } from "./components/ExpenseStats";
import { createClient } from "@/utils/supabase/server";
import { DatabaseTable } from "@/utils/supabase/db";
import {
  Seat,
  Manager,
  Expense,
  ExpenseType,
  ExpenseReport,
  ManagerStatus,
  Loan,
  LoanPayment,
} from "@/entities";
import { ExpenseReportTable } from "./components/ExpenseReportTable";
import { DateRangeFilter } from "../../../components/shared/DateRangeFilter";
import { LoanRecoveryReport } from "./components/LoanRecoveryReport";
import { getLoanRecoveryItems } from "@/lib/loan";
import { getDateRangeBounds } from "@/lib/date";

export const metadata: Metadata = {
  title: "Reports",
};

const Page = async ({
  searchParams,
}: {
  searchParams: Promise<{
    from?: string;
    to?: string;
  }>;
}) => {
  const resolvedSearchParams = await searchParams;
  const supabaseClient = await createClient();
  const { startDate, endDate } = getDateRangeBounds({
    from: resolvedSearchParams?.from,
    to: resolvedSearchParams?.to,
  });

  const [
    expenses,
    { data: _seats },
    { data: _managers },
    { data: _loans },
    { data: _loanPayments },
  ] = await Promise.all([
    loadExpenses(supabaseClient, startDate, endDate),
    supabaseClient
      .from(DatabaseTable.Seats)
      .select()
      .returns<Seat[]>(),
    supabaseClient
      .from(DatabaseTable.Managers)
      .select()
      .neq("status", ManagerStatus.Inactive)
      .returns<Manager[]>(),
    supabaseClient
      .from(DatabaseTable.Loans)
      .select()
      .returns<Loan[]>(),
    supabaseClient
      .from(DatabaseTable.LoanPayments)
      .select()
      .returns<LoanPayment[]>(),
  ]);

  const seats = _seats || [];
  const managers = _managers || [];
  const loans = _loans || [];
  const loanPayments = _loanPayments || [];
  const loanPaymentsByLoanId = loanPayments.reduce(
    (acc, payment) => {
      if (!acc[payment.loan_id]) {
        acc[payment.loan_id] = [];
      }
      acc[payment.loan_id].push(payment);
      return acc;
    },
    {} as Record<number, LoanPayment[]>
  );
  const loanRecoveryItems = getLoanRecoveryItems(
    loans,
    loanPaymentsByLoanId,
    seats,
    managers,
    resolvedSearchParams?.from ? new Date(resolvedSearchParams.from) : new Date()
  );

  const expenseGroups = expenses.reduce((acc, expense) => {
    if (!acc[expense.type]) {
      acc[expense.type] = [];
    }
    acc[expense.type].push(expense);
    return acc;
  }, {} as Record<ExpenseType, Expense[]>);

  const sharedExpenses = expenseGroups[ExpenseType.Shared] || [];
  const perUnitExpenses = expenseGroups[ExpenseType.PerUnit] || [];
  const perSeatExpenses = expenseGroups[ExpenseType.PerSeat] || [];

  const managersWithExpenseShare: ExpenseReport[] = managers.map((manager) => {
    const managerSeatShare = seats.length ? manager.seats.length / seats.length : 0;
    const sharedExpense =
      sharedExpenses.reduce((acc, expense) => acc + expense.amount, 0) /
      managers.length;
    const perUnitExpense = perUnitExpenses
      .filter((expense) => expense.unit_manager === manager.id)
      .reduce((acc, expense) => acc + expense.amount, 0);
    const perSeatExpense =
      perSeatExpenses.reduce((acc, expense) => acc + expense.amount, 0) *
      managerSeatShare;
    const totalExpense = sharedExpense + perUnitExpense + perSeatExpense;
    return {
      managerName: manager.name,
      sharedExpense: Math.round(sharedExpense),
      perUnitExpense: Math.round(perUnitExpense),
      perSeatExpense: Math.round(perSeatExpense),
      totalExpense: Math.round(totalExpense),
    };
  });

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
      <ExpenseTabs reports dates={resolvedSearchParams} />
      <div className="sm:flex">
        <DateRangeFilter className="w-full sm:w-auto" />
      </div>
      <MonthlyCompanyReport expenses={expenses} startDate={startDate} endDate={endDate} />
      <ExpenseReportTable expenseReport={managersWithExpenseShare} />
      <ExpenseStats
        expenses={expenses}
        expenseReport={managersWithExpenseShare}
      />
      <div>
        <LoanRecoveryReport items={loanRecoveryItems} />
      </div>
    </div>
  );
};

export default Page;
