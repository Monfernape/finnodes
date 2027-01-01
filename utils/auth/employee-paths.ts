export const EMPLOYEE_ALLOWED_PATHS = [
  "/me",
  "/auth/callback",
  "/login",
  "/access-denied",
  "/manifest.webmanifest",
  "/sw.js",
];

const matchesPath = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(`${path}/`);

export const isEmployeeAllowedPath = (pathname: string) =>
  EMPLOYEE_ALLOWED_PATHS.some((path) => matchesPath(pathname, path));
