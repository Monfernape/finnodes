import { describe, expect, it } from "vitest";

import { isEmployeeAllowedPath } from "./employee-paths";

describe("isEmployeeAllowedPath", () => {
  it.each(["/me", "/me/one-on-ones", "/login", "/access-denied", "/sw.js"])(
    "lets every employee reach %s",
    (pathname) => {
      expect(isEmployeeAllowedPath(pathname)).toBe(true);
    },
  );

  it.each([
    "/",
    "/employees",
    "/salaries",
    "/tax",
    "/reports",
    "/announcements",
    "/sales",
    "/sales/new",
    "/me-other",
  ])("keeps an employee out of %s", (pathname) => {
    expect(isEmployeeAllowedPath(pathname)).toBe(false);
  });
});
