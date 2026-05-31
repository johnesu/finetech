"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { registerSchema, type RegisterFormData } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff, ArrowLeft, ArrowRight, Check } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const steps = [
  { title: "Personal Info", fields: ["firstName", "lastName", "email"] },
  { title: "Security", fields: ["phone", "password", "confirmPassword"] },
]

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = React.useState(0)
  const [showPassword, setShowPassword] = React.useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  })

  const password = watch("password")
  const requirements = [
    { label: "At least 8 characters", met: (password?.length || 0) >= 8 },
    { label: "Uppercase letter", met: /[A-Z]/.test(password || "") },
    { label: "Lowercase letter", met: /[a-z]/.test(password || "") },
    { label: "At least one number", met: /[0-9]/.test(password || "") },
  ]

  const handleNext = async () => {
    const fields = steps[step].fields as (keyof RegisterFormData)[]
    const valid = await trigger(fields)
    if (valid) {
      if (step < steps.length - 1) {
        setStep(step + 1)
      }
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
    } else {
      router.back()
    }
  }

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      toast.success("Account created successfully!")
      router.push("/auth/verify-otp?email=" + encodeURIComponent(data.email))
    } catch {
      toast.error("Registration failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 pt-6 pb-4">
        <button
          onClick={handleBack}
          className="touch-target flex items-center justify-center rounded-xl hover:bg-muted transition-colors -ml-2"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      </div>

      <div className="px-6 mb-6">
        <div className="flex gap-2 mb-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300",
                i <= step ? "bg-primary" : "bg-muted"
              )}
            />
          ))}
        </div>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-2xl font-bold text-foreground">{steps[step].title}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {step === 0
              ? "Tell us about yourself"
              : "Secure your account with a strong password"}
          </p>
        </motion.div>
      </div>

      <div className="px-6 max-w-sm mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 ? (
              <form className="space-y-4">
                <Input
                  label="First Name"
                  placeholder="Enter your first name"
                  autoComplete="given-name"
                  error={errors.firstName?.message}
                  {...register("firstName")}
                />
                <Input
                  label="Last Name"
                  placeholder="Enter your last name"
                  autoComplete="family-name"
                  error={errors.lastName?.message}
                  {...register("lastName")}
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register("email")}
                />
              </form>
            ) : (
              <form className="space-y-4">
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="0801 234 5678"
                  autoComplete="tel"
                  error={errors.phone?.message}
                  {...register("phone")}
                />
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  error={errors.password?.message}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="touch-target flex items-center justify-center"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  }
                  {...register("password")}
                />

                {password && (
                  <div className="space-y-1.5 bg-muted/50 rounded-xl p-3">
                    {requirements.map((req) => (
                      <div key={req.label} className="flex items-center gap-2 text-xs">
                        <div
                          className={cn(
                            "h-4 w-4 rounded-full flex items-center justify-center transition-colors",
                            req.met ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                          )}
                        >
                          {req.met ? <Check className="h-3 w-3" /> : <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />}
                        </div>
                        <span className={req.met ? "text-success" : "text-muted-foreground"}>
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <Input
                  label="Confirm Password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Repeat your password"
                  autoComplete="new-password"
                  error={errors.confirmPassword?.message}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="touch-target flex items-center justify-center"
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  }
                  {...register("confirmPassword")}
                />
              </form>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 space-y-3">
          {step < steps.length - 1 ? (
            <Button onClick={handleNext} className="w-full" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleSubmit(onSubmit)}
              loading={isLoading}
              className="w-full"
              size="lg"
            >
              Create Account
            </Button>
          )}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6 pb-8">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
