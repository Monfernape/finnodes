import type { SupabaseClient } from "@supabase/supabase-js";
import type { Expense } from "@/entities";
import { DatabaseTable } from "./db";

// A single Supabase response can truncate a multi-month report.
export async function loadExpenses(
  client: SupabaseClient,
  startDate: string,
  endDate: string,
) {
  const expenses: Expense[] = [];
  const pageSize = 1000;
  for (;;) {
    const { data, error } = await client
      .from(DatabaseTable.Expenses)
      .select()
      .gte("created_at", startDate)
      .lt("created_at", endDate)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(expenses.length, expenses.length + pageSize - 1)
      .returns<Expense[]>();
    if (error) throw error;
    expenses.push(...data);
    if (data.length < pageSize) return expenses;
  }
}
