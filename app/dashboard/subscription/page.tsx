"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Check, Sparkles, Zap, Crown } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "0",
    currency: "",
    period: "",
    description: "Get started with basic features",
    features: [
      "2 resume analyses",
      "Basic ATS score",
      "Skill detection",
      "Community support",
    ],
    current: true,
  },
  {
    name: "Pro",
    price: "199",
    currency: "\u20B9",
    period: "/month",
    description: "Unlock unlimited potential",
    features: [
      "Unlimited resume analyses",
      "Detailed AI suggestions",
      "ATS optimization tips",
      "Priority support",
      "Export reports as PDF",
      "Job match scoring",
    ],
    popular: true,
  },
]

export default function SubscriptionPage() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <DashboardHeader
        title="Subscription"
        description="Manage your plan and billing"
      />
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-6 py-20">
          {/* Current usage */}
          <Card className="mb-8 bg-card border-border">
            <CardContent className="flex items-center justify-between py-6">
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                  <Zap className="size-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Free Plan</p>
                  <p className="text-sm text-muted-foreground">
                    1 of 2 analyses used
                  </p>
                </div>
              </div>
              <Button onClick={() => setShowModal(true)}>
                Upgrade to Pro
              </Button>
            </CardContent>
          </Card>

          {/* Pricing cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`bg-card border-border relative ${
                  plan.popular ? "ring-2 ring-primary" : ""
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    <Crown className="mr-1 size-3" />
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="pt-8">
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    {plan.name === "Pro" && (
                      <Sparkles className="size-5 text-primary" />
                    )}
                    {plan.name}
                  </CardTitle>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      {plan.currency}
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <Check className="size-4 text-success" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-6 w-full"
                    variant={plan.current ? "outline" : "default"}
                    disabled={plan.current}
                  >
                    {plan.current ? "Current Plan" : "Subscribe Now"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Upgrade Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="bg-card border-border sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Crown className="size-5 text-primary" />
              Unlock Unlimited Resume Analysis
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Upgrade to Pro to analyze unlimited resumes and get detailed AI
              suggestions.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Card className="bg-muted/50 border-primary">
              <CardContent className="py-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="font-semibold text-foreground">Pro Plan</p>
                    <p className="text-sm text-muted-foreground">
                      Billed monthly
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {"\u20B9"}199
                    <span className="text-sm font-normal text-muted-foreground">
                      /mo
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-2">
            <Button onClick={() => setShowModal(false)}>Subscribe Now</Button>
            <Button variant="ghost" onClick={() => setShowModal(false)}>
              Continue with Free Plan
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
