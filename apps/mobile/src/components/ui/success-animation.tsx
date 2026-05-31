import { cn } from "@/lib/utils"

interface SuccessAnimationProps {
  message?: string
  submessage?: string
  className?: string
}

export function SuccessAnimation({
  message = "Success!",
  submessage,
  className,
}: SuccessAnimationProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-8", className)}>
      <div className="relative mb-5">
        <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#16a34a"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>
      <p className="text-xl font-bold text-foreground">{message}</p>
      {submessage && (
        <p className="text-sm text-muted-foreground mt-1 text-center">{submessage}</p>
      )}
    </div>
  )
}
