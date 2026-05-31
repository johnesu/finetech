"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useUIStore } from "@/store/ui-store";
import { SIDEBAR_ITEMS } from "@/lib/constants";
import * as Icons from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard: Icons.LayoutDashboard,
  Users: Icons.Users,
  ArrowLeftRight: Icons.ArrowLeftRight,
  Landmark: Icons.Landmark,
  ShieldCheck: Icons.ShieldCheck,
  BarChart3: Icons.BarChart3,
  Activity: Icons.Activity,
  Shield: Icons.Shield,
  Bell: Icons.Bell,
  ScrollText: Icons.ScrollText,
};

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, sidebarCollapsed, setSidebarCollapsed } = useUIStore();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const isActive = (path: string) => pathname === path || pathname.startsWith(path);

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => useUIStore.getState().setSidebarOpen(false)}
        />
      )}
      <motion.aside
        initial={false}
        animate={{
          width: sidebarCollapsed ? 72 : 260,
          x: sidebarOpen ? 0 : -260,
        }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className={cn(
          "fixed left-0 top-0 h-screen bg-sidebar z-50 overflow-hidden border-r border-sidebar-border",
          "flex flex-col"
        )}
      >
        <div className="flex items-center h-16 px-4 border-b border-sidebar-border shrink-0">
          <div className={cn("flex items-center gap-3", sidebarCollapsed && "justify-center w-full")}>
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            {!sidebarCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sidebar-foreground font-semibold text-base whitespace-nowrap"
              >
                Fintech Admin
              </motion.span>
            )}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-thin">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = iconMap[item.icon];
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                onMouseEnter={() => setHoveredItem(item.path)}
                onMouseLeave={() => setHoveredItem(null)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-primary/20 text-primary-foreground shadow-sm"
                    : "text-sidebar-muted hover:bg-sidebar-active hover:text-sidebar-foreground",
                  sidebarCollapsed && "justify-center px-2"
                )}
              >
                {Icon && <Icon className="w-5 h-5 shrink-0" />}
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
                {active && !sidebarCollapsed && (
                  <motion.div
                    layoutId="activeTab"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-sidebar-border shrink-0">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-muted hover:bg-sidebar-active hover:text-sidebar-foreground transition-colors",
              sidebarCollapsed && "justify-center"
            )}
          >
            <Icons.PanelLeftClose className="w-5 h-5 shrink-0" />
            {!sidebarCollapsed && <span>Collapse</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
