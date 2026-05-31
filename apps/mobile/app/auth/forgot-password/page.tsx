"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { forgotPasswordSchema, type ForgotPasswordFormData } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react"
import { toast } from "sonner"

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = React.useState(false)
  const [emailSent, setEmailSent] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setEmailSent(true)
      toast.success("Reset link sent to your email")
    } catch {
      toast.error("Failed to send reset email. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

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
          {!emailSent ? (
            <>
              <div className="mb-8">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">🔑</span>
                </div>
                <h1 className="text-2xl font-bold text-foreground text-center">Forgot Password</h1>
                <p className="text-sm text-muted-foreground text-center mt-1">
                  Enter your email and we&apos;ll send you a reset link
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register("email")}
                />
                <Button type="submit" loading={isLoading} className="w-full" size="lg">
                  Send Reset Link
                </Button>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
            >
              <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-5">
                <MailCheck className="h-10 w-10 text-success" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">Check Your Email</h2>
              <p className="text-sm text-muted-foreground mb-6">
                We sent a password reset link to your email. Please check your inbox.
              </p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => router.push("/auth/login")}
              >
                Back to Login
              </Button>
            </motion.div>
          )}
        </motion.div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Remember your password?{" "}
          <Link href="/auth/login" className="font-medium text-primary hover:underline inline-flex items-center gap-1">
            Sign in
            <ArrowRight className="h-3 w-3" />
          </Link>
        </p>
      </div>
    </div>
  )
}
