"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { AlertTriangle, RefreshCw } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const router = useRouter()

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 bg-background">
      <div className="rounded-full bg-error/10 p-4 mb-5">
        <AlertTriangle className="h-10 w-10 text-error" />
      </div>
      <h1 className="text-xl font-bold text-foreground mb-2">Something went wrong</h1>
      <p className="text-sm text-muted-foreground text-center max-w-xs mb-6">
        An unexpected error occurred. Please try again.
      </p>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => router.push("/")}>
          Go Home
        </Button>
        <Button onClick={reset} icon={<RefreshCw className="h-4 w-4" />}>
          Try Again
        </Button>
      </div>
    </div>
  )
}
