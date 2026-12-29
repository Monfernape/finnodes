import { formatCurrency } from "@/lib/salary";

type Props = {
  title: string;
  gross: number;
  net: number;
  deductions: number;
};

export function MobilePaySummary({ title, gross, net, deductions }: Props) {
  return (
    <section className="print-hidden rounded-xl border bg-card p-4 tabular-nums sm:hidden">
      <h2 className="break-words text-sm text-muted-foreground">{title}</h2>
      <p className="my-2 text-2xl font-semibold tracking-tight">
        {formatCurrency(net)} net
      </p>
      <dl className="grid grid-cols-[1fr_auto] gap-1 text-sm">
        <dt>Gross pay</dt>
        <dd className="text-right font-semibold">{formatCurrency(gross)}</dd>
        <dt>Deductions</dt>
        <dd className="text-right font-semibold">{formatCurrency(deductions)}</dd>
      </dl>
    </section>
  );
}
