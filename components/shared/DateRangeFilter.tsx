"use client";

import * as React from "react";
import { format, isSameDay, isSameMonth, isSameYear, parseISO } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { DateRange } from "react-day-picker";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const getMonthStartAndEnd = ({
  from,
  to,
}: {
  from: string | null;
  to: string | null;
}): DateRange => {
  const currentDate = new Date();

  let startDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  );

  let endDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  );

  if (from) startDate = parseISO(from);
  if (to) endDate = parseISO(to);

  return { from: startDate, to: endDate };
};

function rangeLabel({ from, to }: DateRange) {
  if (!from) return "Pick a date";
  if (!to || isSameDay(from, to)) return format(from, "d MMM yyyy");
  if (isSameMonth(from, to))
    return format(from, "d") + "–" + format(to, "d MMM yyyy");
  const start = format(from, isSameYear(from, to) ? "d MMM" : "d MMM yyyy");
  return start + " – " + format(to, "d MMM yyyy");
}

export function DateRangeFilter({
  className = "",
}: React.HTMLAttributes<HTMLDivElement>) {
  const searchParams = useSearchParams();
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(() =>
    getMonthStartAndEnd({
      from: searchParams.get("from"),
      to: searchParams.get("to"),
    }),
  );
  const router = useRouter();
  const pathname = usePathname();

  const handleDateRangeChange = (dateRange: DateRange | undefined) => {
    setDateRange(dateRange);
    const params = new URLSearchParams(searchParams.toString());
    if (dateRange?.from && dateRange?.to) {
      params.set("from", format(dateRange.from, "yyyy-MM-dd"));
      params.set("to", format(dateRange.to, "yyyy-MM-dd"));
    } else {
      params.delete("from");
      params.delete("to");
    }
    const updatedSearchParams = params.toString();
    router.push(pathname + "?" + updatedSearchParams);
  };

  return (
    <div className={cn("grid min-w-0 gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "h-auto min-h-11 w-full justify-start whitespace-normal px-2 text-left text-[13px] font-normal sm:min-h-10 sm:w-auto sm:px-4 sm:text-sm lg:min-h-9",
              !dateRange && "text-muted-foreground",
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
            {dateRange ? rangeLabel(dateRange) : "Pick a date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={dateRange?.from}
            selected={dateRange}
            onSelect={handleDateRangeChange}
            numberOfMonths={1}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
