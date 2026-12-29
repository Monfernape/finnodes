import { usePathname, useSearchParams } from "next/navigation";
import { useMemo } from "react";

export enum Routes {
  HOME = "/",
  EXPENSES = "/expenses",
  ADD_EXPENSE = "/expenses/add-expense",
  EDIT_EXPENSE = "/expenses/edit-expense",
  LOANS = "/loans",
  ADD_LOAN = "/loans/add-loan",
  EDIT_LOAN = "/loans/edit-loan",
  SEATS = "/seats",
  EMPLOYEES = "/employees",
  ADD_EMPLOYEE = "/employees/add",
  ADD_SEATS = "/seats/add-seat",
  EDIT_SEAT = "/seats/edit-seat",
  MANAGERS = "/managers",
  ADD_MANAGER = "/managers/add-manager",
  EDIT_MANAGER = "/managers/edit-manager",
  SALARIES = "/salaries",
  ADD_SALARY_SHEET = "/salaries/add-sheet",
  TAX = "/tax",
  ADD_TAX_YEAR = "/tax/add-year",
  ANNOUNCEMENTS = "/announcements",
  ADD_ANNOUNCEMENT = "/announcements/new",
  SALES = "/sales",
  ADD_SALES_LEAD = "/sales/new",
  SALES_STRATEGIES = "/sales/strategies",
  ADD_SALES_STRATEGY = "/sales/strategies/new",
  REPORTS = "/reports",
  ME_ONE_ON_ONES = "/me/one-on-ones",
  ME_REVIEWS = "/me/reviews",
  ME_SALARY_SLIPS = "/me/salary-slips",
  ME_SALARY_DISBURSEMENTS = "/me/salary-disbursements",
  ME_EXPERIENCE_LETTERS = "/me/experience-letters",
  NOT_FOUND = "/_not-found",
}

const isExpensesRoute = (pathname: string) =>
  pathname === Routes.HOME || pathname === Routes.EXPENSES;

const getEmployeeRouteParts = (pathname: string) => {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] !== "employees" || !parts[1]) {
    return null;
  }

  return parts;
};

export const useToolbar = () => {
  // Get current route from Next.js
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const toolbarMetaData = useMemo(() => {
    const employeeRouteParts = getEmployeeRouteParts(pathname);

    switch (true) {
      case isExpensesRoute(pathname):
        return {
          title: "Expenses",
          addRoute: Routes.ADD_EXPENSE,
          addLabel: "Add expense",
        };
      case pathname === Routes.LOANS:
        return {
          title: "Loans",
          addRoute: Routes.ADD_LOAN,
          addLabel: "Add loan",
        };
      case pathname === Routes.ADD_LOAN:
        return {
          title: "Add Loan",
          backRoute: Routes.LOANS,
        };
      case pathname.startsWith(Routes.EDIT_LOAN): {
        return {
          title: "Edit loan",
          backRoute: Routes.LOANS,
        };
      }
      case pathname === Routes.ADD_EXPENSE:
        return {
          title: "Add Expense",
          backRoute: Routes.HOME,
        };
      case pathname.startsWith(Routes.EDIT_EXPENSE): {
        return {
          title: "Edit expense",
          backRoute: Routes.HOME,
        };
      }
      case pathname === Routes.SEATS:
      case pathname === Routes.EMPLOYEES:
        return {
          title: "Employees",
          addRoute: Routes.ADD_EMPLOYEE,
          addLabel: "Add employee",
        };
      case pathname === Routes.ADD_SEATS:
      case pathname === Routes.ADD_EMPLOYEE:
        return {
          title: "Add Employee",
          backRoute: Routes.EMPLOYEES,
        };
      case pathname.startsWith(Routes.EDIT_SEAT): {
        return {
          title: "Edit Employee",
          backRoute: Routes.EMPLOYEES,
        };
      }
      case Boolean(employeeRouteParts): {
        if (!employeeRouteParts) {
          return {
            title: "Employee",
            backRoute: Routes.EMPLOYEES,
          };
        }

        const employeeBaseRoute = `${Routes.EMPLOYEES}/${employeeRouteParts[1]}`;
        const tab = searchParams.get("tab");

        if (employeeRouteParts[2] === "one-on-ones" && employeeRouteParts[4]) {
          return {
            title: "1:1",
            backRoute: `${employeeBaseRoute}/one-on-ones`,
          };
        }

        if (employeeRouteParts[2] === "one-on-ones") {
          return {
            title: "One-on-ones",
            backRoute: `${employeeBaseRoute}?tab=notes`,
          };
        }

        if (employeeRouteParts[2] === "reviews") {
          return {
            title: "Reviews",
            backRoute: `${employeeBaseRoute}?tab=notes`,
          };
        }

        if (employeeRouteParts[2] === "salary-slips") {
          return {
            title:
              employeeRouteParts[3] === "new"
                ? "New Salary Slip"
                : "Salary Slip",
            backRoute: `${employeeBaseRoute}?tab=salary-slips`,
          };
        }

        if (employeeRouteParts[2] === "salary-disbursements") {
          return {
            title:
              employeeRouteParts[3] === "new"
                ? "New Confirmation Letter"
                : "Confirmation Letter",
            backRoute: `${employeeBaseRoute}?tab=salary-disbursements`,
          };
        }

        if (employeeRouteParts[2] === "experience-letters") {
          return {
            title:
              employeeRouteParts[3] === "new"
                ? "New Experience Letter"
                : "Experience Letter",
            backRoute: `${employeeBaseRoute}?tab=experience-letters`,
          };
        }

        if (
          tab === "notes" ||
          tab === "edit" ||
          tab === "form" ||
          tab === "salary-slips" ||
          tab === "salary-disbursements" ||
          tab === "experience-letters"
        ) {
          return {
            title: "Employee",
            backRoute: employeeBaseRoute,
          };
        }

        return {
          title: "Employee",
          backRoute: Routes.EMPLOYEES,
        };
      }
      case pathname === Routes.MANAGERS:
        return {
          title: "Managers",
          addRoute: Routes.ADD_MANAGER,
          addLabel: "Add manager",
        };
      case pathname === Routes.ADD_MANAGER:
        return {
          title: "Add Manager",
          backRoute: Routes.MANAGERS,
        };
      case pathname.startsWith(Routes.EDIT_MANAGER): {
        // Extract the 'id' parameter from the pathname
        return {
          title: `Edit Manager`,
          backRoute: Routes.MANAGERS,
        };
      }
      case pathname === Routes.SALARIES:
        return {
          title: "Salary sheets",
          addRoute: Routes.ADD_SALARY_SHEET,
          addLabel: "New sheet",
        };
      case pathname === Routes.ADD_SALARY_SHEET:
        return {
          title: "Create Salary Sheet",
          backRoute: Routes.SALARIES,
        };
      case pathname.startsWith(`${Routes.SALARIES}/`) &&
        pathname.endsWith("/preview"): {
        return {
          title: "Salary Preview",
          backRoute: Routes.SALARIES,
        };
      }
      case pathname.startsWith(`${Routes.SALARIES}/`): {
        return {
          title: "Salary Sheet",
          backRoute: Routes.SALARIES,
        };
      }
      case pathname === Routes.TAX:
        return {
          title: "Tax years",
          addRoute: Routes.ADD_TAX_YEAR,
          addLabel: "Add year",
        };
      case pathname === Routes.ADD_TAX_YEAR:
        return {
          title: "Add Tax Year",
          backRoute: Routes.TAX,
        };
      case pathname.startsWith(`${Routes.TAX}/`) &&
        pathname.endsWith("/sheet"): {
        return {
          title: "Tax Sheet",
          backRoute: Routes.TAX,
        };
      }
      case pathname.startsWith(`${Routes.TAX}/`):
        return {
          title: "Tax Year",
          backRoute: Routes.TAX,
        };
      case pathname === Routes.ANNOUNCEMENTS:
        return {
          title: "Announcements",
          addRoute: Routes.ADD_ANNOUNCEMENT,
          addLabel: "New announcement",
          mobileAddLabel: "New",
        };
      case pathname === Routes.ADD_ANNOUNCEMENT:
        return {
          title: "New Announcement",
          backRoute: Routes.ANNOUNCEMENTS,
        };
      case pathname.startsWith(`${Routes.ANNOUNCEMENTS}/`):
        return {
          title: "Announcement",
          backRoute: Routes.ANNOUNCEMENTS,
        };
      case pathname === Routes.SALES:
        return {
          title: "Sales",
          addRoute: Routes.ADD_SALES_LEAD,
          addLabel: "Add lead",
        };
      case pathname === Routes.ADD_SALES_LEAD:
        return {
          title: "New Lead",
          backRoute: Routes.SALES,
        };
      case pathname === Routes.SALES_STRATEGIES:
        return {
          title: "Strategies",
          backRoute: Routes.SALES,
          addRoute: Routes.ADD_SALES_STRATEGY,
          addLabel: "New strategy",
          mobileAddLabel: "New",
        };
      case pathname === Routes.ADD_SALES_STRATEGY:
        return {
          title: "New Strategy",
          backRoute: Routes.SALES_STRATEGIES,
        };
      case pathname.startsWith(`${Routes.SALES_STRATEGIES}/`) &&
        pathname.endsWith("/edit"): {
        // Back goes to the strategy being edited, not the whole list.
        return {
          title: "Edit Strategy",
          backRoute: pathname.slice(0, -"/edit".length),
        };
      }
      case pathname.startsWith(`${Routes.SALES_STRATEGIES}/`):
        return {
          title: "Strategy",
          backRoute: Routes.SALES_STRATEGIES,
        };
      case pathname.startsWith(`${Routes.SALES}/`) &&
        pathname.endsWith("/edit"): {
        // Back goes to the lead being edited, not the whole list.
        return {
          title: "Edit Lead",
          backRoute: pathname.slice(0, -"/edit".length),
        };
      }
      case pathname.startsWith(`${Routes.SALES}/`):
        return {
          title: "Lead",
          backRoute: Routes.SALES,
        };
      case pathname === Routes.REPORTS:
        return {
          title: "Reports",
        };
      case pathname === Routes.ME_ONE_ON_ONES:
        return {
          title: "One-on-ones",
        };
      case pathname.startsWith(`${Routes.ME_ONE_ON_ONES}/`):
        return {
          title: "1:1",
          backRoute: Routes.ME_ONE_ON_ONES,
        };
      case pathname === "/me/tax-cpr":
        return { title: "Tax receipts" };
      case pathname === "/me/tax-salary-slip":
        return { title: "Tax salary slip" };
      case pathname === Routes.ME_REVIEWS:
        return {
          title: "Reviews",
        };
      case pathname === Routes.ME_SALARY_SLIPS:
        return {
          title: "Salary Slips",
        };
      case pathname === `${Routes.ME_SALARY_SLIPS}/new`:
        return {
          title: "New Salary Slip",
          backRoute: Routes.ME_SALARY_SLIPS,
        };
      case pathname.startsWith(`${Routes.ME_SALARY_SLIPS}/`):
        return {
          title: "Salary Slip",
          backRoute: Routes.ME_SALARY_SLIPS,
        };
      case pathname === Routes.ME_SALARY_DISBURSEMENTS:
        return {
          title: "Salary Disbursement",
        };
      case pathname === `${Routes.ME_SALARY_DISBURSEMENTS}/new`:
        return {
          title: "New Confirmation Letter",
          backRoute: Routes.ME_SALARY_DISBURSEMENTS,
        };
      case pathname.startsWith(`${Routes.ME_SALARY_DISBURSEMENTS}/`):
        return {
          title: "Confirmation Letter",
          backRoute: Routes.ME_SALARY_DISBURSEMENTS,
        };
      case pathname === Routes.ME_EXPERIENCE_LETTERS:
        return {
          title: "Experience Letters",
        };
      case pathname === `${Routes.ME_EXPERIENCE_LETTERS}/new`:
        return {
          title: "New Experience Letter",
          backRoute: Routes.ME_EXPERIENCE_LETTERS,
        };
      case pathname.startsWith(`${Routes.ME_EXPERIENCE_LETTERS}/`):
        return {
          title: "Experience Letter",
          backRoute: Routes.ME_EXPERIENCE_LETTERS,
        };
      default:
        if (!(pathname in Routes)) {
          // Handle unknown routes
        }
    }
  }, [pathname, searchParams]);

  return toolbarMetaData;
};
