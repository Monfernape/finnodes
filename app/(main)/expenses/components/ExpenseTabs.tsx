import Link from "next/link";

type Props = {
  reports?: boolean;
  dates: { from?: string; to?: string };
};

export function ExpenseTabs({ reports = false, dates: { from, to } }: Props) {
  const query = { ...(from && { from }), ...(to && { to }) };
  return (
    <nav aria-label="Expense views" className="flex gap-6 border-b">
      {[
        { pathname: "/", label: "Expenses", active: !reports },
        { pathname: "/reports", label: "Reports", active: reports },
      ].map(({ pathname, label, active }) => (
        <Link
          key={pathname}
          href={{ pathname, query }}
          prefetch={!active}
          aria-current={active ? "page" : undefined}
          className="-mb-px flex min-h-11 items-center border-b-2 border-transparent px-1 text-sm font-medium text-muted-foreground hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:text-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
