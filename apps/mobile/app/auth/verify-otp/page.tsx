"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { OtpInput } from "@/components/ui/otp-input"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { toast } from "sonner"

function VerifyOtpForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || "your email"
  const [otp, setOtp] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [resendTimer, setResendTimer] = React.useState(30)

  React.useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => setResendTimer((t) => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [resendTimer])

  const handleOtpComplete = async (value: string) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      toast.success("Email verified successfully!")
      router.push("/auth/reset-password")
    } catch {
      toast.error("Invalid OTP. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = () => {
    setResendTimer(30)
    toast.success("OTP resent to your email")
  }

  return (
    <>
      <div className="mb-8">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 mx-auto">
          <span className="text-2xl">🔐</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground text-center">Verify Email</h1>
        <p className="text-sm text-muted-foreground text-center mt-1">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-foreground">{email}</span>
        </p>
      </div>

      <OtpInput
        value={otp}
        onChange={setOtp}
        onComplete={handleOtpComplete}
        disabled={isLoading}
      />

      <div className="mt-8">
        <Button
          onClick={() => handleOtpComplete(otp)}
          loading={isLoading}
          disabled={otp.length !== 6}
          className="w-full"
          size="lg"
          icon={<ArrowRight className="h-5 w-5" />}
        >
          Verify
        </Button>
      </div>

      <div className="text-center mt-6">
        <p className="text-sm text-muted-foreground">
          Didn&apos;t receive the code?{" "}
          {resendTimer > 0 ? (
            <span className="text-muted-foreground">
              Resend in {resendTimer}s
            </span>
          ) : (
            <button
              onClick={handleResend}
              className="font-medium text-primary hover:underline"
            >
              Resend
            </button>
          )}
        </p>
      </div>
    </>
  )
}

export default function VerifyOtpPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 pt-6 pb-4">
        <button
          onClick={() => router.back()}
          className="touch-target flex items-center justify-center rounded-xl hover:bg-muted transition-colors -ml-2"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 px-6 max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <VerifyOtpForm />
        </motion.div>
      </div>
    </div>
  )
}
