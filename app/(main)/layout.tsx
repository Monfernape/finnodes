import type { CSSProperties } from "react";

import { MobileBottomNav, PageTitle, Sidebar } from "@/components/layout";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { RefreshStaleRoutes } from "@/hooks/useRefreshStaleRoutes";
import { getServerPeopleAccess } from "@/utils/auth/server-access";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const access = await getServerPeopleAccess();
  const role = access?.role ?? null;
  const canAccessSales = access?.canAccessSales ?? false;

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "15.375rem",
          "--sidebar-width-mobile": "100vw",
        } as CSSProperties
      }
    >
      <RefreshStaleRoutes />
      <Sidebar role={role} canAccessSales={canAccessSales} />
      <SidebarInset className="min-w-0 bg-canvas print:bg-white">
        <PageTitle />
        <div className="flex min-w-0 flex-1 flex-col gap-4 px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-4 sm:px-6 lg:gap-6 lg:px-8 lg:py-6 print:p-0">
          {children}
        </div>
      </SidebarInset>
      <MobileBottomNav role={role} canAccessSales={canAccessSales} />
    </SidebarProvider>
  );
}
