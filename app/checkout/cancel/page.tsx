"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { XCircle } from "lucide-react"
import Link from "next/link"

export default function CancelPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-muted/30 flex items-center justify-center py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-12 text-center">
              <div className="mb-6 flex justify-center">
                <div className="rounded-full bg-red-100 p-4">
                  <XCircle className="h-16 w-16 text-red-600" />
                </div>
              </div>

              <h1 className="text-3xl font-bold mb-4">Payment Cancelled</h1>

              <p className="text-lg text-muted-foreground mb-8">
                Your payment was cancelled. No charges have been made to your account.
              </p>

              <div className="space-y-3">
                <Button asChild size="lg" className="w-full">
                  <Link href="/courses">Browse Courses</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full bg-transparent">
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
              </div>

              <p className="text-sm text-muted-foreground mt-6">
                If you experienced any issues, please contact our support team.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
