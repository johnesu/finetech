"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export default function NotFound() {
  const router = useRouter()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 bg-background">
      <div className="text-6xl font-bold text-primary mb-2">404</div>
      <h1 className="text-xl font-bold text-foreground mb-2">Page Not Found</h1>
      <p className="text-sm text-muted-foreground text-center max-w-xs mb-6">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button onClick={() => router.push("/")} icon={<Home className="h-4 w-4" />}>
        Go Home
      </Button>
    </div>
  )
}
