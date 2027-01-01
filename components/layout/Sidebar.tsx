"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { LogOutIcon, X } from "lucide-react";

import { createClient } from "@/utils/supabase/client";
import { useRoutePrefetch } from "@/hooks/useRoutePrefetch";
import { Button } from "@/components/ui/button";
import {
  Sidebar as UISidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import { getNavigationItems } from "./navigation";
import type { PeopleRole } from "@/utils/auth/people-access";

const isNavItemActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/" || pathname === "/expenses" || pathname === "/reports"
    : pathname === href || pathname.startsWith(`${href}/`);

type SidebarProps = {
  onNavigate?: () => void;
  role?: PeopleRole | null;
};

export const Sidebar = ({ onNavigate, role }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [signingOut, setSigningOut] = useState(false);
  const { isMobile, openMobile, setOpenMobile } = useSidebar();
  const navigationItems = useMemo(
    () => getNavigationItems(role),
    [role]
  );

  // A closed drawer should not start requests for its destinations.
  useRoutePrefetch(useMemo(() => openMobile ? ["/"] : [], [openMobile]));

  const handleNavigate = () => {
    onNavigate?.();

    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    if (isMobile) {
      setOpenMobile(false);
    }
    router.push("/login");
  };

  return (
    <UISidebar>
      <SidebarHeader className="relative flex items-start px-3 py-4">
        <Link
          href="/"
          prefetch={null}
          onClick={handleNavigate}
          className="flex min-w-0 items-center gap-3 rounded-2xl p-2"
        >
          <div className="flex h-12 w-9 shrink-0 items-center justify-center">
            <Image
              src="/icons/icon-192.png"
              alt=""
              width={58}
              height={58}
              priority
              className="h-[58px] w-[58px] max-w-none object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[22px] font-semibold leading-none tracking-tight text-white">
              DevNodes
            </p>
          </div>
        </Link>
        {isMobile && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setOpenMobile(false)}
            className="absolute right-3 top-3 h-10 w-10 rounded-full text-foreground bg-white/90 shadow-sm backdrop-blur"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </SidebarHeader>
      <SidebarContent className="py-2">
        <SidebarMenu className="px-4">
          {navigationItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                className="h-11 gap-3 rounded-lg px-3.5 lg:h-[42px]"
                isActive={isNavItemActive(pathname, item.href)}
              >
                <Link href={item.href} prefetch={null} onClick={handleNavigate}>
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="px-4 py-3">
        <button
          type="button"
          onClick={handleSignOut}
          onMouseDown={(e) => e.preventDefault()}
          onTouchStart={(e) => e.preventDefault()}
          disabled={signingOut}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground disabled:cursor-not-allowed dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50"
        >
          <LogOutIcon className="h-4 w-4" />
          {signingOut ? "Signing out..." : "Sign out"}
        </button>
      </SidebarFooter>
    </UISidebar>
  );
};
