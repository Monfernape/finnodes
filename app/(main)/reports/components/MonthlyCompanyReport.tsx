import { ExpenseCompany, type Expense } from "@/entities";
import { ExpenseCompanyAvatar } from "../../expenses/components/ExpenseCompanyAvatar";
import { companyLabels, formatExpense, monthlyCompanyTotals } from "@/lib/expenses";

type Props = { expenses: Expense[]; startDate: string; endDate: string };

export function MonthlyCompanyReport({ expenses, startDate, endDate }: Props) {
  const rows = monthlyCompanyTotals(expenses, startDate, endDate);

  return (
    <section className="overflow-hidden rounded-[14px] border bg-card">
      <h2 className="border-b px-4 py-3 font-semibold tracking-tight sm:px-5">
        Monthly spend by company
      </h2>
      <div className="overflow-x-auto">
        <table
          aria-label="Monthly spend by company in PKR"
          className="w-full whitespace-nowrap text-right text-xs tabular-nums sm:text-sm"
        >
          <thead className="bg-muted/50 text-muted-foreground">
            <tr>
              <th className="py-3 pl-3 text-left font-medium sm:pl-5">Month</th>
              {Object.values(ExpenseCompany).map((company) => (
                <th key={company} scope="col" className="py-2 pl-2 pr-3 font-medium sm:pr-5">
                  <span className="inline-flex items-center gap-1.5">
                    <ExpenseCompanyAvatar company={company} decorative />
                    {companyLabels[company]}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ month, devnodes, venota }) => (
              <tr key={month} className="border-t">
                <th
                  scope="row"
                  className="py-4 pl-3 text-left font-medium sm:pl-5"
                >
                  {month}
                </th>
                <td className="pl-2 pr-3 sm:pr-5">{formatExpense(devnodes)}</td>
                <td className="pl-2 pr-3 sm:pr-5">{formatExpense(venota)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
