import { describe, expect, it } from "vitest";

import { PeopleRole } from "@/utils/auth/people-access";
import {
  EMPLOYEE_MOBILE_PRIMARY_NAV,
  EMPLOYEE_NAVIGATION_ITEMS,
  MOBILE_PRIMARY_NAV,
  NAVIGATION_ITEMS,
  getMobilePrimaryNavItems,
  getNavigationItems,
} from "./navigation";

describe("workspace navigation", () => {
  it.each([PeopleRole.Manager, PeopleRole.Employee])(
    "keeps %s navigation consistent",
    (role) => {
      const menu = getNavigationItems(role);
      const primary = getMobilePrimaryNavItems(role);
      expect(menu).toEqual(
        role === PeopleRole.Manager
          ? NAVIGATION_ITEMS
          : EMPLOYEE_NAVIGATION_ITEMS,
      );
      expect(primary).toEqual(
        role === PeopleRole.Manager
          ? MOBILE_PRIMARY_NAV
          : EMPLOYEE_MOBILE_PRIMARY_NAV,
      );
      expect(primary).toHaveLength(2);
      primary.forEach((item) => expect(menu).toContainEqual(item));
      expect(menu.map(({ href }) => href)).not.toContain("/sales");
      expect(menu.map(({ href }) => href)).not.toContain("/reports");
    },
  );

  it("falls back to the manager menu when the role is unknown", () => {
    expect(getNavigationItems(null)).toEqual(NAVIGATION_ITEMS);
  });
});
