"use client";
import { useToolbar } from "@/hooks/useToolbar";
import { useRoutePrefetch } from "@/hooks/useRoutePrefetch";
import { SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";
import React from "react";
import { ArrowLeftIcon } from "../icons";

export const PageTitle = () => {
  const toolbarMetaData = useToolbar();
  const { title, backRoute, addRoute, addLabel, mobileAddLabel } =
    toolbarMetaData || {};

  useRoutePrefetch([backRoute, addRoute]);

  return (
    <header className="print-hidden sticky top-0 z-30 flex min-h-16 items-center justify-between gap-1 border-b bg-card py-2 pl-2 pr-4 sm:gap-3 sm:px-6 lg:min-h-[72px] lg:px-8">
      <div className="flex min-w-0 items-center gap-0.5 sm:gap-2">
        <SidebarTrigger className="h-11 w-11 shrink-0 rounded-lg lg:hidden" />
        {backRoute && (
          <Link
            href={backRoute}
            prefetch
            className="touch-feedback inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2 dark:hover:bg-gray-800 dark:focus:ring-gray-300"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            <span className="sr-only">Back</span>
          </Link>
        )}
        <h1 className="min-w-0 break-words text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
          {title}
        </h1>
      </div>
      {addRoute && (
        <Link
          href={addRoute}
          prefetch
          className="touch-feedback inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-primary px-3 text-[13px] font-medium text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
        >
          <span className={mobileAddLabel ? "max-sm:sr-only" : ""}>
            {addLabel}
          </span>
          {mobileAddLabel && (
            <span aria-hidden="true" className="sm:hidden">
              {mobileAddLabel}
            </span>
          )}
        </Link>
      )}
    </header>
  );
};
