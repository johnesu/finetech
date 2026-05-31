"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useAuthStore } from "@/store/auth-store"
import { loginSchema, type LoginFormData } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff, Fingerprint, ArrowRight } from "lucide-react"
import { toast } from "sonner"

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading, setLoading, isBiometricAvailable } = useAuthStore()
  const [showPassword, setShowPassword] = React.useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))
      login(
        {
          id: "1",
          email: data.email,
          firstName: "John",
          lastName: "Doe",
          phone: "+2348012345678",
          isKycVerified: true,
          kycLevel: "advanced",
          twoFactorEnabled: false,
          createdAt: new Date().toISOString(),
        },
        "mock-jwt-token"
      )
      toast.success("Welcome back, John!")
      router.push("/")
    } catch {
      toast.error("Invalid email or password")
    } finally {
      setLoading(false)
    }
  }

  const handleBiometric = async () => {
    toast.info("Biometric authentication initiated")
    await new Promise((resolve) => setTimeout(resolve, 2000))
    login(
      {
        id: "1",
        email: "john@example.com",
        firstName: "John",
        lastName: "Doe",
        phone: "+2348012345678",
        isKycVerified: true,
        kycLevel: "advanced",
        twoFactorEnabled: false,
        createdAt: new Date().toISOString(),
      },
      "mock-jwt-token"
    )
    toast.success("Biometric login successful!")
    router.push("/")
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex-1 flex flex-col justify-center px-6 max-w-sm mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-8">
            <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <span className="text-xl font-bold text-white">FP</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your account</p>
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
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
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

            <div className="flex items-center justify-end">
              <Link
                href="/auth/forgot-password"
                className="text-sm font-medium text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" loading={isLoading} className="w-full" size="lg">
              Sign In
            </Button>
          </form>

          {isBiometricAvailable && (
            <div className="mt-6">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-background px-3 text-xs text-muted-foreground">OR</span>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full"
                size="lg"
                onClick={handleBiometric}
                icon={<Fingerprint className="h-5 w-5" />}
              >
                Use Biometric
              </Button>
            </div>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="font-medium text-primary hover:underline inline-flex items-center gap-1">
            Create one
            <ArrowRight className="h-3 w-3" />
          </Link>
        </motion.p>
      </div>
    </div>
  )
}
