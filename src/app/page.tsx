import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { MonitorSmartphone, Sparkles, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          ScreenCraft
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "ghost" }))}
          >
            Sign in
          </Link>
          <Link href="/register" className={cn(buttonVariants())}>
            Get Started
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="mx-auto max-w-3xl space-y-8">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            App Store Screenshots
            <br />
            <span className="text-muted-foreground">Made Simple</span>
          </h1>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Create professional screenshots for iOS App Store and Google Play in
            minutes. Figma-like editor, device mockups, AI-powered text and
            backgrounds.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/register"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Start Creating Free
            </Link>
            <Link
              href="/templates"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }))}
            >
              Browse Templates
            </Link>
          </div>

          <div className="grid gap-6 pt-12 sm:grid-cols-3">
            <div className="space-y-2 rounded-lg border p-6">
              <MonitorSmartphone className="h-8 w-8 text-muted-foreground" />
              <h3 className="font-semibold">Device Mockups</h3>
              <p className="text-sm text-muted-foreground">
                iPhone 16 Pro Max, Pixel 8, iPad Pro, and more. All latest
                devices included.
              </p>
            </div>
            <div className="space-y-2 rounded-lg border p-6">
              <Sparkles className="h-8 w-8 text-muted-foreground" />
              <h3 className="font-semibold">AI-Powered</h3>
              <p className="text-sm text-muted-foreground">
                Generate compelling headlines, backgrounds, and translate to 80+
                languages with AI.
              </p>
            </div>
            <div className="space-y-2 rounded-lg border p-6">
              <Zap className="h-8 w-8 text-muted-foreground" />
              <h3 className="font-semibold">Export Ready</h3>
              <p className="text-sm text-muted-foreground">
                One click to export in all required App Store and Google Play
                dimensions.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
