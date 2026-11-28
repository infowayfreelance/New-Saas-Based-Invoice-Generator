"use client"

import type React from "react"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState, useEffect, Suspense } from "react"
import { signUp, detectCountryFromIp } from "@/app/actions/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { COUNTRIES, getDefaultCurrencyForCountry } from "@/lib/utils/currency"
import { GoogleSignInButton } from "@/components/auth/google-signin-button"
import { trackEvent } from "@/lib/analytics"

function RegisterForm() {
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [successEmail, setSuccessEmail] = useState("")
  const [selectedCountry, setSelectedCountry] = useState<string>("")
  const [isDetectingCountry, setIsDetectingCountry] = useState(true)
  const searchParams = useSearchParams()
  const plan = searchParams.get("plan") || "basic"

  // Auto-detect country on mount
  useEffect(() => {
    const detectCountry = async () => {
      try {
        const detectedCountry = await detectCountryFromIp()
        setSelectedCountry(detectedCountry)
      } catch (error) {
        console.error('[v0] Failed to detect country:', error)
        setSelectedCountry('US') // Fallback to US
      } finally {
        setIsDetectingCountry(false)
      }
    }
    detectCountry()
  }, [])

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    formData.set("plan", plan)
    formData.set("redirectUrl", `${window.location.origin}/auth/callback`)
    
    // Add country_code and default currency
    formData.set("country_code", selectedCountry)
    const defaultCurrency = getDefaultCurrencyForCountry(selectedCountry)
    formData.set("default_currency", defaultCurrency)

    try {
      const result = await signUp(formData)

      if (result.error) {
        setError(result.error)
      } else if (result.success) {
        trackEvent("sign_up")
        setSuccess(true)
        setSuccessEmail(result.email || "")
      }
    } catch (err) {
      const errorMessage =
        typeof err === "string" ? err : (err as any)?.message || "An unexpected error occurred. Please try again."
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
        <Card className="w-full max-w-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl">Check your email</CardTitle>
            <CardDescription>
              We have sent a confirmation link to <strong>{successEmail}</strong>. Please check your inbox and click the
              link to activate your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/login">
              <Button variant="outline" className="w-full bg-transparent">
                Back to Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/" className="mb-4 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <FileText className="h-6 w-6 text-primary-foreground" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="mt-1 text-muted-foreground">Start your 14-day free trial</p>
        </div>
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl">Sign up</CardTitle>
            <CardDescription>Enter your details to create your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignUp}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" type="text" placeholder="John Doe" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="country">Country *</Label>
                  <Select value={selectedCountry} onValueChange={setSelectedCountry} required disabled={isDetectingCountry}>
                    <SelectTrigger id="country" className="w-full">
                      <SelectValue placeholder={isDetectingCountry ? "Detecting..." : "Select your country"} />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRIES.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City *</Label>
                  <Input id="city" name="city" type="text" placeholder="New York" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" name="email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" name="password" type="password" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input id="confirmPassword" name="confirmPassword" type="password" required />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button type="submit" className="w-full" disabled={isLoading || !selectedCountry || isDetectingCountry}>
                  {isLoading ? "Creating account..." : isDetectingCountry ? "Detecting country..." : "Create account"}
                </Button>
              </div>
              <div className="mt-4 text-center text-sm">
                Already have an account?{" "}
                <Link href="/login" className="font-medium text-primary hover:underline">
                  Sign in
                </Link>
              </div>
            </form>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>
            <GoogleSignInButton />
          </CardContent>
        </Card>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          By signing up, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-foreground">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-foreground">
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[calc(100vh-8rem)] items-center justify-center">Loading...</div>}>
      <RegisterForm />
    </Suspense>
  )
}
