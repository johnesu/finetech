"use client";

import { useTheme } from "next-themes";
import { useAdminStore } from "@/store/admin-store";
import { useUIStore } from "@/store/ui-store";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";
import { useEffect, useState } from "react";

export function Topbar() {
  const { theme, setTheme } = useTheme();
  const { currentUser } = useAdminStore();
  const { setSidebarOpen } = useUIStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-30 h-16 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-md hover:bg-accent transition-colors"
          >
            <Icons.Menu className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5 text-sm">
            <Icons.Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent border-none outline-none placeholder:text-muted-foreground w-48 lg:w-64"
            />
            <kbd className="hidden lg:inline-flex items-center gap-1 rounded border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-md hover:bg-accent transition-colors">
            <Icons.Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error" />
          </button>

          <button className="relative p-2 rounded-md hover:bg-accent transition-colors">
            <Icons.Mail className="w-5 h-5" />
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-md hover:bg-accent transition-colors"
            >
              {theme === "dark" ? (
                <Icons.Sun className="w-5 h-5" />
              ) : (
                <Icons.Moon className="w-5 h-5" />
              )}
            </button>
          )}

          <div className="h-6 w-px bg-border" />

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium leading-none">{currentUser?.name}</p>
              <p className="text-xs text-muted-foreground">{currentUser?.role}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
              {currentUser?.name?.split(" ").map((n) => n[0]).join("")}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
