"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { PageHeader } from "@/components/app/page-header"
import { InvoiceForm } from "@/components/invoice/invoice-form"
import { UsageMeter } from "@/components/invoice/usage-meter"
import {
  type InvoiceFormData,
  type BankAccountRecord,
  getDefaultInvoiceData,
  formatBankDetails,
  pickBankAccountForCurrency,
} from "@/lib/utils/invoice"
import { generateAuthenticatedInvoice, checkInvoiceUsage, generateNextInvoiceNumber } from "@/app/actions/invoice"
import { toast } from "sonner"
import { createClient } from "@/lib/supabase/client"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import { trackEvent } from "@/lib/analytics"

export default function NewInvoicePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [initialData, setInitialData] = useState<InvoiceFormData>(getDefaultInvoiceData())
  const [usage, setUsage] = useState<{
    canCreate: boolean
    dailyUsed: number
    dailyLimit: number | null
    monthlyUsed: number
    monthlyLimit: number | null
  } | null>(null)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [bankAccounts, setBankAccounts] = useState<BankAccountRecord[]>([])

  useEffect(() => {
    let mounted = true

    const loadData = async () => {
      try {
        console.log("[v0] Loading invoice form data...")
        const supabase = createClient()

        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("Auth timeout")), 3000))

        const authPromise = supabase.auth.getUser()
        const authResult = (await Promise.race([authPromise, timeoutPromise])) as any

        if (!mounted) return

        const {
          data: { user },
          error: authError,
        } = authResult

        if (authError) {
          console.error("[v0] Auth error:", authError)
          setLoadError("Connection issue. Using default settings.")
          setIsLoadingData(false)
          return
        }

        if (!user) {
          console.log("[v0] No user, using demo mode")
          setLoadError("Demo mode: Using default invoice settings.")
          setIsLoadingData(false)
          return
        }

        let resolvedCurrency = "USD"

        try {
          const settingsPromise = supabase.from("user_settings").select("*").eq("user_id", user.id).maybeSingle()

          const settingsResult = (await Promise.race([
            settingsPromise,
            new Promise((_, reject) => setTimeout(() => reject(new Error("Settings timeout")), 3000)),
          ])) as any

          if (!mounted) return

          const { data: settings, error: settingsError } = settingsResult

          if (settingsError && !settingsError.message?.includes("does not exist")) {
            console.error("[v0] Settings error:", settingsError)
          }

          if (settings) {
            console.log("[v0] Loaded user settings")
            resolvedCurrency = settings.currency || "USD"

            // Build sender address from user_settings fields
            const senderAddress = [
              settings.address_line1,
              settings.address_line2,
              [settings.city, settings.state].filter(Boolean).join(", "),
              settings.postal_code,
              settings.country,
            ]
              .filter(Boolean)
              .join("\n")
            
            const senderAddressBlock = [
              senderAddress,
              settings.phone ? `Phone: ${settings.phone}` : null,
              settings.email ? `Email: ${settings.email}` : null,
            ].filter(Boolean).join("\n")
            
            setInitialData((prev) => ({
              ...prev,
              fromName: settings.business_name || settings.full_name || user.email || "",
              fromEmail: settings.email || user.email || "",
              fromAddress: senderAddressBlock,
              currency: settings.currency || "USD",
              fromTaxId: settings.tax_id || "",
            }))
          }
        } catch (settingsErr) {
          console.error("[v0] Error loading settings:", settingsErr)
          // Continue with defaults
        }

        try {
          const { data: accounts } = await supabase
            .from("bank_accounts")
            .select(
              "account_name, bank_name, account_number, routing_number, swift_code, sort_code, bank_address, currency, is_default",
            )
            .eq("user_id", user.id)
            .order("is_default", { ascending: false })

          if (mounted && accounts && accounts.length > 0) {
            setBankAccounts(accounts)
            const match = pickBankAccountForCurrency(accounts, resolvedCurrency)
            if (match) {
              setInitialData((prev) => ({ ...prev, bankDetails: formatBankDetails(match) }))
            }
          }
        } catch (bankErr) {
          console.error("[v0] Error loading bank details:", bankErr)
        }

        try {
          const { data: template } = await supabase
            .from("invoice_templates")
            .select("logo_url, primary_color, accent_color, watermark_text, signature_url, layout_config")
            .eq("user_id", user.id)
            .order("is_default", { ascending: false })
            .limit(1)
            .maybeSingle()

          if (mounted && template) {
            const layout = template.layout_config as { style?: string } | null
            setInitialData((prev) => ({
              ...prev,
              logoUrl: template.logo_url || undefined,
              primaryColor: template.primary_color || undefined,
              accentColor: template.accent_color || undefined,
              watermarkText: template.watermark_text || undefined,
              signatureUrl: template.signature_url || undefined,
              layoutStyle: layout?.style || undefined,
            }))
          }
        } catch (templateErr) {
          console.error("[v0] Error loading invoice template:", templateErr)
        }

        try {
          const usagePromise = checkInvoiceUsage(user.id)
          const usageResult = (await Promise.race([
            usagePromise,
            new Promise((_, reject) => setTimeout(() => reject(new Error("Usage timeout")), 3000)),
          ])) as any

          if (!mounted) return

          if (usageResult) {
            console.log("[v0] Loaded usage data")
            setUsage(usageResult)
          }
        } catch (usageErr) {
          console.error("[v0] Error checking usage:", usageErr)
          // Continue without usage data
        }

        // Generate next invoice number
        try {
          const nextInvoiceNumber = await generateNextInvoiceNumber(user.id)
          if (!mounted) return

          console.log("[v0] Generated next invoice number:", nextInvoiceNumber)
          setInitialData((prev) => ({
            ...prev,
            invoiceNumber: nextInvoiceNumber,
          }))
        } catch (invoiceErr) {
          console.error("[v0] Error generating invoice number:", invoiceErr)
          // Fallback to default format
          const now = new Date()
          const year = now.getFullYear()
          const month = String(now.getMonth() + 1).padStart(2, "0")
          setInitialData((prev) => ({
            ...prev,
            invoiceNumber: `INV-${year}${month}-001`,
          }))
        }
      } catch (err) {
        console.error("[v0] Error loading invoice data:", err)
        if (mounted) {
          setLoadError("Connection issue. Using default settings.")
        }
      } finally {
        if (mounted) {
          setIsLoadingData(false)
        }
      }
    }

    loadData()

    return () => {
      mounted = false
    }
  }, [])

  const handleSubmit = async (data: InvoiceFormData & { clientId?: string | null }) => {
    setIsLoading(true)

    try {
      const result = await generateAuthenticatedInvoice(data)

      if (!result.success) {
        toast.error(result.error || "Failed to create invoice")
        if (result.usage) {
          setUsage(result.usage)
        }
        return
      }

      toast.success("Invoice created successfully!")
      trackEvent("invoice_created")
      router.push(`/app/invoices/${result.invoiceId}`)
    } catch (err) {
      console.error("[v0] Invoice creation error:", err)
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <PageHeader
        title="New Invoice"
        breadcrumbs={[
          { label: "Dashboard", href: "/app" },
          { label: "Invoices", href: "/app/invoices" },
          { label: "New Invoice" },
        ]}
      />
      <div className="flex-1 space-y-6 p-4 md:p-6">
        {loadError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{loadError}</AlertDescription>
          </Alert>
        )}

        {usage && !isLoadingData && (
          <UsageMeter
            dailyUsed={usage.dailyUsed}
            dailyLimit={usage.dailyLimit}
            monthlyUsed={usage.monthlyUsed}
            monthlyLimit={usage.monthlyLimit}
            canCreate={usage.canCreate}
          />
        )}

        {isLoadingData ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-2">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
              <p className="text-sm text-muted-foreground">Loading invoice form...</p>
            </div>
          </div>
        ) : (
          <InvoiceForm
            mode="create"
            initialData={initialData}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            submitLabel="Create Invoice"
            bankAccounts={bankAccounts}
          />
        )}
      </div>
    </>
  )
}
