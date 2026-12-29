"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const EMPLOYEE_TABS = [
  { label: "Profile", value: "profile" },
  { label: "Notes", value: "notes" },
  { label: "Salary slips", value: "salary-slips" },
  { label: "Tax salary slip", value: "tax-salary-slip" },
  { label: "Tax CPR", value: "tax-cpr" },
  { label: "Salary disbursement", value: "salary-disbursements" },
  { label: "Experience letters", value: "experience-letters" },
  { label: "Edit", value: "edit" },
];

export const EmployeeTabs = ({
  employeeId,
  activeTab,
}: {
  employeeId: number;
  activeTab: string;
}) => {
  const current = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = current.current;
    const nav = link?.parentElement;
    if (!link || !nav) return;
    nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
  }, [activeTab]);

  return (
    <nav
      aria-label="Employee sections"
      className="relative flex overflow-x-auto border-b border-gray-200 px-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:px-5 [&::-webkit-scrollbar]:hidden"
    >
      {EMPLOYEE_TABS.map((item) => {
        const isActive = activeTab === item.value;
        const href =
          item.value === "profile"
            ? `/employees/${employeeId}`
            : `/employees/${employeeId}?tab=${item.value}`;

        return (
          <Link
            key={item.value}
            ref={isActive ? current : undefined}
            aria-current={isActive ? "page" : undefined}
            href={href}
            prefetch
            className={
              isActive
                ? "relative -mb-px flex h-12 shrink-0 items-center border-b-2 border-gray-950 px-1 text-sm font-semibold text-gray-950"
                : "relative -mb-px flex h-12 shrink-0 items-center border-b-2 border-transparent px-1 text-sm font-medium text-gray-500 transition-colors hover:text-gray-950"
            }
          >
            <span className="px-3">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
