"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ReactNode } from "react"

export function ThemeProvider({ children, ...props }: { children: ReactNode } & Record<string, unknown>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
