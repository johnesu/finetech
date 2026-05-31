"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useAuthStore } from "@/store/auth-store"
import { Header } from "@/components/ui/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { BottomSheet } from "@/components/ui/bottom-sheet"
import { cn, getInitials } from "@/lib/utils"
import {
  User, Shield, Bell, CreditCard, HelpCircle, LogOut,
  ChevronRight, Moon, Sun, Fingerprint, Lock, Key,
  BadgeCheck, Camera, MapPin, ChevronDown,
} from "lucide-react"
import { toast } from "sonner"

const settingsSections = [
  {
    title: "Account",
    items: [
      { icon: User, label: "Personal Information", action: "personal-info" },
      { icon: BadgeCheck, label: "KYC Verification", action: "kyc", badge: "Verified" },
      { icon: MapPin, label: "Address", action: "address" },
    ],
  },
  {
    title: "Security",
    items: [
      { icon: Lock, label: "Two-Factor Auth", action: "2fa" },
      { icon: Key, label: "Change Password", action: "change-password" },
      { icon: Fingerprint, label: "Biometric Login", action: "biometric" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", action: "notifications" },
      { icon: CreditCard, label: "Linked Accounts", action: "linked-accounts" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help Center", action: "help" },
    ],
  },
]

export default function ProfilePage() {
  const router = useRouter()
  const { user, logout } = useAuthStore()
  const { resolvedTheme, setTheme } = useTheme()
  const [activeSheet, setActiveSheet] = React.useState<string | null>(null)
  const [isLoggingOut, setIsLoggingOut] = React.useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      logout()
      toast.success("Logged out successfully")
      router.replace("/auth/login")
    } catch {
      toast.error("Failed to logout")
    } finally {
      setIsLoggingOut(false)
    }
  }

  const handleAction = (action: string) => {
    if (action === "logout") {
      handleLogout()
      return
    }
    setActiveSheet(action)
  }

  const renderSheetContent = () => {
    switch (activeSheet) {
      case "personal-info":
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-4 py-4">
              <div className="relative">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                  {user ? getInitials(user.firstName, user.lastName) : "JD"}
                </div>
                <button className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-primary flex items-center justify-center text-white shadow-md">
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <div>
                <p className="text-lg font-semibold">{user?.firstName} {user?.lastName}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>
            <Input label="First Name" defaultValue={user?.firstName} />
            <Input label="Last Name" defaultValue={user?.lastName} />
            <Input label="Email" defaultValue={user?.email} />
            <Input label="Phone" defaultValue={user?.phone} />
            <Button className="w-full">Save Changes</Button>
          </div>
        )
      case "kyc":
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-success/10">
              <BadgeCheck className="h-8 w-8 text-success" />
              <div>
                <p className="text-sm font-semibold text-success">Verified</p>
                <p className="text-xs text-muted-foreground">Advanced KYC Level</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: "Personal Information", done: true },
                { label: "Government ID", done: true },
                { label: "Proof of Address", done: true },
                { label: "Face Verification", done: true },
              ].map((step) => (
                <div key={step.label} className="flex items-center gap-3 text-sm">
                  <div className={cn(
                    "h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold",
                    step.done ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                  )}>
                    {step.done ? "✓" : "○"}
                  </div>
                  <span className={step.done ? "text-foreground" : "text-muted-foreground"}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )
      case "2fa":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div>
                <p className="text-sm font-medium">Two-Factor Authentication</p>
                <p className="text-xs text-muted-foreground">Add extra security to your account</p>
              </div>
              <Switch defaultChecked={user?.twoFactorEnabled} onCheckedChange={(v) => toast.success(v ? "2FA enabled" : "2FA disabled")} />
            </div>
            <p className="text-xs text-muted-foreground">
              When enabled, you&apos;ll need a one-time code from your authenticator app in addition to your password.
            </p>
          </div>
        )
      case "change-password":
        return (
          <div className="space-y-4">
            <Input label="Current Password" type="password" />
            <Input label="New Password" type="password" />
            <Input label="Confirm New Password" type="password" />
            <Button className="w-full">Update Password</Button>
          </div>
        )
      case "biometric":
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div className="flex items-center gap-3">
                <Fingerprint className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm font-medium">Biometric Login</p>
                  <p className="text-xs text-muted-foreground">Use fingerprint or face to sign in</p>
                </div>
              </div>
              <Switch defaultChecked={true} onCheckedChange={(v) => toast.success(v ? "Biometric enabled" : "Biometric disabled")} />
            </div>
          </div>
        )
      case "notifications":
        return (
          <div className="space-y-4">
            {[
              { label: "Push Notifications", key: "push", default: true },
              { label: "Email Notifications", key: "email", default: true },
              { label: "SMS Alerts", key: "sms", default: false },
              { label: "Transaction Alerts", key: "txn", default: true },
              { label: "Security Alerts", key: "security", default: true },
              { label: "Marketing Emails", key: "marketing", default: false },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-2">
                <span className="text-sm">{item.label}</span>
                <Switch defaultChecked={item.default} />
              </div>
            ))}
          </div>
        )
      case "linked-accounts":
        return (
          <div className="space-y-4">
            {[
              { bank: "GTBank", account: "0123456789", name: "John Doe", verified: true },
              { bank: "Access Bank", account: "0234567890", name: "John Doe", verified: true },
            ].map((acc) => (
              <div key={acc.account} className="flex items-center justify-between p-3 rounded-xl border border-border">
                <div>
                  <p className="text-sm font-medium">{acc.bank}</p>
                  <p className="text-xs text-muted-foreground">{acc.name} • {acc.account}</p>
                </div>
                <div className="h-6 w-6 rounded-full bg-success/10 flex items-center justify-center">
                  <BadgeCheck className="h-4 w-4 text-success" />
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">Link New Account</Button>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header title="Profile" showBack backFallbackRoute="/" />

      <div className="px-4 pt-4 space-y-6">
        {/* Profile Header */}
        <div
          className="flex items-center gap-4"
        >
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">
            {user ? getInitials(user.firstName, user.lastName) : "JD"}
          </div>
          <div>
            <h2 className="text-lg font-semibold">{user?.firstName} {user?.lastName}</h2>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <div className="flex items-center gap-1 mt-1">
              <BadgeCheck className="h-4 w-4 text-success" />
              <span className="text-xs text-success font-medium">KYC Verified</span>
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        {settingsSections.map((section, si) => (
          <div
            key={section.title}
            className="space-y-2"
          >
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-1">
              {section.title}
            </h3>
            <Card className="divide-y divide-border/50 p-0 overflow-hidden">
              {section.items.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.action}
                    onClick={() => handleAction(item.action)}
                    className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-muted/30 transition-colors touch-target"
                  >
                    <Icon className="h-5 w-5 text-muted-foreground shrink-0" />
                    <span className="text-sm flex-1 text-left">{item.label}</span>
                    {"badge" in item && (
                      <span className="text-xs font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                )
              })}
            </Card>
          </div>
        ))}

        {/* Theme Toggle */}
        <div
        >
          <Card>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center">
                  {resolvedTheme === "dark" ? (
                    <Moon className="h-5 w-5 text-primary" />
                  ) : (
                    <Sun className="h-5 w-5 text-warning" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">
                    {resolvedTheme === "dark" ? "Dark theme active" : "Light theme active"}
                  </p>
                </div>
              </div>
              <Switch
                checked={resolvedTheme === "dark"}
                onCheckedChange={(v) => setTheme(v ? "dark" : "light")}
              />
            </div>
          </Card>
        </div>

        {/* Logout */}
        <div
        >
          <Button
            variant="destructive"
            className="w-full"
            size="lg"
            loading={isLoggingOut}
            onClick={handleLogout}
            icon={<LogOut className="h-5 w-5" />}
          >
            Log Out
          </Button>
        </div>

        <div className="h-6" />
      </div>

      {/* Bottom Sheets */}
      <BottomSheet
        isOpen={!!activeSheet}
        onClose={() => setActiveSheet(null)}
        title={
          activeSheet === "personal-info" ? "Personal Information" :
          activeSheet === "kyc" ? "KYC Verification" :
          activeSheet === "2fa" ? "Two-Factor Authentication" :
          activeSheet === "change-password" ? "Change Password" :
          activeSheet === "biometric" ? "Biometric Login" :
          activeSheet === "notifications" ? "Notification Preferences" :
          activeSheet === "linked-accounts" ? "Linked Accounts" :
          activeSheet === "address" ? "Address" :
          activeSheet === "help" ? "Help Center" : ""
        }
      >
        {renderSheetContent()}
      </BottomSheet>
    </div>
  )
}
