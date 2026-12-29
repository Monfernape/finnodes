import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <main className="flex min-h-dvh flex-col">{children}</main>
);

export default AuthLayout;
