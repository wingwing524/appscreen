"use client";

import { useState } from "react";
import { useSession } from "@/hooks/use-session";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SUBSCRIPTION_TIERS, CREDIT_PACKS } from "@/lib/stripe/config";
import { toast } from "sonner";
import { Check, Coins, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BillingPage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState<string | null>(null);

  const currentUser = session?.user as Record<string, unknown> | undefined;
  const currentTier = (currentUser?.subscriptionTier as string) || "free";
  const creditsBalance = (currentUser?.creditsBalance as number) || 0;

  const handlePurchase = async (
    type: "subscription" | "credits",
    id: string
  ) => {
    setLoading(id);
    try {
      const res = await fetch("/api/credits/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id }),
      });

      if (!res.ok) throw new Error("Purchase failed");

      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      }
    } catch {
      toast.error("Failed to start checkout");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-sm text-muted-foreground">
          Manage your subscription and credits
        </p>
      </div>

      {/* Current Balance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5" />
            Credit Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{creditsBalance}</p>
          <p className="text-sm text-muted-foreground">credits available</p>
        </CardContent>
      </Card>

      {/* Subscription Plans */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Plans</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Object.entries(SUBSCRIPTION_TIERS).map(([key, tier]) => {
            const isCurrent = key === currentTier;
            return (
              <Card
                key={key}
                className={cn(isCurrent && "border-foreground/30")}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    {isCurrent && <Badge variant="secondary">Current</Badge>}
                  </div>
                  <CardDescription>
                    {tier.price === 0 ? (
                      "Free forever"
                    ) : (
                      <>
                        <span className="text-2xl font-bold text-foreground">
                          ${tier.price}
                        </span>
                        /month
                      </>
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      {tier.creditsPerMonth} credits/month
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  {isCurrent ? (
                    <Button variant="outline" className="w-full" disabled>
                      Current Plan
                    </Button>
                  ) : key === "free" ? null : (
                    <Button
                      className="w-full"
                      onClick={() => handlePurchase("subscription", key)}
                      disabled={!!loading}
                    >
                      {loading === key ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : null}
                      Upgrade
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Credit Packs */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Buy Credits</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CREDIT_PACKS.map((pack) => (
            <Card key={pack.id}>
              <CardHeader>
                <CardTitle className="text-lg">{pack.name}</CardTitle>
                <CardDescription>
                  <span className="text-2xl font-bold text-foreground">
                    ${pack.price}
                  </span>{" "}
                  one-time
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handlePurchase("credits", pack.id)}
                  disabled={!!loading}
                >
                  {loading === pack.id ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Buy {pack.credits} Credits
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
