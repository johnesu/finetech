"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useAuthStore } from "@/store/auth-store"

export default function SplashScreen() {
  const router = useRouter()
  const { isAuthenticated } = useAuthStore()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace("/")
      } else {
        router.replace("/auth/login")
      }
    }, 2000)
    return () => clearTimeout(timer)
  }, [isAuthenticated, router])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="h-20 w-20 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-5">
          <span className="text-3xl font-bold text-white">FP</span>
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">FinPay</h1>
        <p className="text-white/70 text-sm mt-1">Your trusted financial companion</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-12"
      >
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ delay: i * 0.2, duration: 1, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-white/60"
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
