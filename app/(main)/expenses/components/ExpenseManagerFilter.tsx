"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Manager } from "@/entities";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  managers: Manager[];
};

const DEFAULT_FILTER = "ALL";

export const ExpenseManagerFilter = ({ managers }: Props) => {
  const searchParams = useSearchParams();
  const selectedFilter = searchParams.get("manager") || DEFAULT_FILTER;

  const router = useRouter();
  const pathname = usePathname();

  const filterOptions = [
    { id: DEFAULT_FILTER, name: "All managers" },
    ...managers.map((manager) => ({
      id: manager.id.toString(),
      name: manager.name,
    })),
  ];

  const onFilterChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "ALL") {
      params.delete("manager");
    } else {
      params.set("manager", value);
    }

    const updatedSearchParams = params.toString();
    router.push(updatedSearchParams ? `${pathname}?${updatedSearchParams}` : pathname);
  };

  return (
    <Select onValueChange={onFilterChange} value={selectedFilter}>
      <SelectTrigger className="w-full min-w-0 rounded-lg bg-card px-2 text-[13px] shadow-none sm:w-56 sm:px-3" aria-label="Filter expenses by manager">
        <SelectValue placeholder="All managers" />
      </SelectTrigger>
      <SelectContent>
        {filterOptions.map((manager) => (
          <SelectItem key={manager.id} value={manager.id.toString()}>
            {manager.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
