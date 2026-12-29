"use client";
import * as React from "react";
import { ChevronDownIcon, CheckIcon, Cross1Icon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

export type OptionType = {
  label: string;
  value: string;
};

interface MultiSelectProps {
  options: OptionType[];
  selected: OptionType[];
  onChange: (value: OptionType[]) => void;
  label: string;
  className?: string;
}

export const MultiSelect = ({
  options,
  selected,
  onChange,
  label,
  className,
}: MultiSelectProps) => {
  const [open, setOpen] = React.useState(false);

  const handleUnselect = (value: string) => {
    onChange(selected.filter((i) => i.value !== value));
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className="space-y-2">
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            aria-label={label}
            className="w-full justify-between font-normal"
          >
            {selected.length ? `${selected.length} selected` : label}
            <ChevronDownIcon className="h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        {selected.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {selected.map((item) => (
              <li key={item.value} className="max-w-full">
                <Badge
                  variant="secondary"
                  className="max-w-full rounded-lg py-0 pr-0"
                >
                  <span className="truncate">{item.label}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${item.label}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-border focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => handleUnselect(item.value)}
                  >
                    <Cross1Icon className="h-3 w-3" />
                  </button>
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
      <PopoverContent className="w-full p-0 min-w-[var(--radix-popover-trigger-width)]">
        <Command className={className}>
          <CommandInput placeholder="Search ..." />
          <CommandEmpty>No item found.</CommandEmpty>
          <CommandList>
            <CommandGroup className="max-h-64 overflow-auto">
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  onSelect={() => {
                    onChange(
                      selected.find((s) => s.value === option.value)
                        ? selected.filter((item) => item.value !== option.value)
                        : [...selected, option],
                    );
                    setOpen(true);
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      selected.find((s) => s.value === option.value)
                        ? "opacity-100"
                        : "opacity-0",
                    )}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
