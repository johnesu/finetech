"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SuccessAnimation } from "@/components/ui/success-animation"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Search, Smartphone, Building2, QrCode, ArrowRight, Check, X } from "lucide-react"
import { toast } from "sonner"

type SendTab = "bank" | "contact" | "qr"

interface Beneficiary {
  id: string
  name: string
  accountNumber: string
  bank: string
  avatar?: string
}

const beneficiaries: Beneficiary[] = [
  { id: "1", name: "Chisom Okonkwo", accountNumber: "0123456789", bank: "GTBank" },
  { id: "2", name: "Aisha Bello", accountNumber: "0234567890", bank: "Access Bank" },
  { id: "3", name: "Emeka Okafor", accountNumber: "0345678901", bank: "UBA" },
  { id: "4", name: "Tunde Balogun", accountNumber: "0456789012", bank: "First Bank" },
]

const tabs: { id: SendTab; label: string; icon: React.ReactNode }[] = [
  { id: "bank", label: "Bank", icon: <Building2 className="h-4 w-4" /> },
  { id: "contact", label: "Contact", icon: <Smartphone className="h-4 w-4" /> },
  { id: "qr", label: "QR", icon: <QrCode className="h-4 w-4" /> },
]

export default function SendPage() {
  const [activeTab, setActiveTab] = React.useState<SendTab>("bank")
  const [amount, setAmount] = React.useState("")
  const [selectedBeneficiary, setSelectedBeneficiary] = React.useState<Beneficiary | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [step, setStep] = React.useState<"select" | "amount" | "confirm" | "success">("select")
  const [isProcessing, setIsProcessing] = React.useState(false)

  const filteredBeneficiaries = beneficiaries.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.accountNumber.includes(searchQuery)
  )

  const handleBeneficiarySelect = (b: Beneficiary) => {
    setSelectedBeneficiary(b)
    setStep("amount")
  }

  const handleAmountSubmit = () => {
    if (!amount || parseFloat(amount) < 100) {
      toast.error("Minimum transfer is ₦100")
      return
    }
    setStep("confirm")
  }

  const handleConfirm = async () => {
    setIsProcessing(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2500))
      setStep("success")
      toast.success("Transfer successful!")
    } catch {
      toast.error("Transfer failed. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleReset = () => {
    setStep("select")
    setSelectedBeneficiary(null)
    setAmount("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Send Money"
        showBack
        backFallbackRoute="/"
        className={step === "success" ? "border-transparent bg-transparent" : ""}
      />

        {step === "success" ? (
          <div
            key="success"
            className="flex flex-col items-center justify-center px-6 pt-16"
          >
            <SuccessAnimation
              message="Transfer Successful!"
              submessage={`₦${parseFloat(amount).toLocaleString()} sent to ${selectedBeneficiary?.name}`}
            />
            <div className="mt-8 w-full max-w-sm space-y-3">
              <Button className="w-full" onClick={handleReset}>
                Send Again
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.location.href = "/"}
              >
                Go Home
              </Button>
            </div>
          </div>
        ) : step === "confirm" ? (
          <div
            key="confirm"
            className="px-4 pt-6"
          >
            <Card className="max-w-sm mx-auto">
              <CardContent>
                <h2 className="text-lg font-semibold mb-4">Confirm Transfer</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-muted-foreground">Recipient</span>
                    <span className="text-sm font-medium">{selectedBeneficiary?.name}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-muted-foreground">Account</span>
                    <span className="text-sm font-medium">{selectedBeneficiary?.accountNumber}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-muted-foreground">Bank</span>
                    <span className="text-sm font-medium">{selectedBeneficiary?.bank}</span>
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Amount</span>
                      <span className="text-xl font-bold text-foreground">
                        ₦{parseFloat(amount).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-muted-foreground">Fee</span>
                      <span className="text-xs text-muted-foreground">₦50.00</span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-muted-foreground">Total</span>
                      <span className="text-xs font-medium">
                        ₦{(parseFloat(amount) + 50).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setStep("amount")}
                  >
                    Edit
                  </Button>
                  <Button
                    className="flex-1"
                    loading={isProcessing}
                    onClick={handleConfirm}
                  >
                    Confirm
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div
            key="select"
            className="px-4 pt-4 space-y-5"
          >
            {/* Tabs */}
            <div className="flex gap-2 bg-muted/50 rounded-xl p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all touch-target",
                    activeTab === tab.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Bank Transfer */}
            {activeTab === "bank" && (
              <div className="space-y-4">
                {step === "amount" && selectedBeneficiary ? (
                  <div
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                        {selectedBeneficiary.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{selectedBeneficiary.name}</p>
                        <p className="text-xs text-muted-foreground">{selectedBeneficiary.bank}</p>
                      </div>
                      <button
                        onClick={() => { setSelectedBeneficiary(null); setStep("select") }}
                        className="ml-auto touch-target flex items-center justify-center"
                      >
                        <X className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Amount</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-muted-foreground">₦</span>
                        <input
                          type="number"
                          placeholder="0.00"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="h-16 w-full rounded-2xl border border-border bg-background pl-10 pr-4 text-2xl font-bold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                          autoFocus
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">Min: ₦100 | Max: ₦5,000,000</p>
                    </div>
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={handleAmountSubmit}
                      disabled={!amount || parseFloat(amount) < 100}
                    >
                      Continue
                    </Button>
                  </div>
                ) : (
                  <>
                    <Input
                      placeholder="Search beneficiaries"
                      leftIcon={<Search className="h-4 w-4" />}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Beneficiaries
                      </h3>
                      <div className="space-y-1">
                        {filteredBeneficiaries.length > 0 ? (
                          filteredBeneficiaries.map((b) => (
                            <button
                              key={b.id}
                              onClick={() => handleBeneficiarySelect(b)}
                              className="flex items-center gap-3 w-full py-3 px-2 rounded-xl hover:bg-muted/50 transition-colors touch-target"
                            >
                              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                                {b.name.split(" ").map(n => n[0]).join("")}
                              </div>
                              <div className="flex-1 text-left">
                                <p className="text-sm font-medium">{b.name}</p>
                                <p className="text-xs text-muted-foreground">{b.bank} • {b.accountNumber}</p>
                              </div>
                              <ArrowRight className="h-4 w-4 text-muted-foreground" />
                            </button>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground text-center py-8">
                            No beneficiaries found
                          </p>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Contact Transfer */}
            {activeTab === "contact" && (
              <div className="text-center py-12">
                <Smartphone className="h-16 w-16 mx-auto text-muted-foreground/40 mb-4" />
                <h3 className="text-base font-semibold mb-1">Send to Contact</h3>
                <p className="text-sm text-muted-foreground">
                  Select a contact from your phonebook
                </p>
                <Button variant="outline" className="mt-5">
                  Select Contact
                </Button>
              </div>
            )}

            {/* QR Payment */}
            {activeTab === "qr" && (
              <div className="text-center py-12">
                <QrCode className="h-16 w-16 mx-auto text-muted-foreground/40 mb-4" />
                <h3 className="text-base font-semibold mb-1">QR Payment</h3>
                <p className="text-sm text-muted-foreground">
                  Scan a QR code to make payment
                </p>
                <Button variant="outline" className="mt-5">
                  Scan QR Code
                </Button>
              </div>
            )}
          </div>
        )}
    </div>
  )
}
