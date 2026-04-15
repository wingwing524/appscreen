"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, ChevronRight, LayoutTemplate, Type, ImagePlus, Download } from "lucide-react";

const STORAGE_KEY = "screencraft-onboarding-complete";

interface OnboardingStep {
  icon: React.ReactNode;
  title: string;
  description: string;
  target: string; // CSS selector to highlight
  position: "left" | "center" | "right";
}

const STEPS: OnboardingStep[] = [
  {
    icon: <LayoutTemplate className="h-8 w-8 text-primary" />,
    title: "Pick a template",
    description:
      "Start by choosing a template from the left sidebar. Each template comes with pre-designed layouts for different app categories.",
    target: "Templates",
    position: "left",
  },
  {
    icon: <Type className="h-8 w-8 text-primary" />,
    title: "Customize your text",
    description:
      "Click on the Title & Subtitle layer in the right panel to edit your headline, subtitle, font, and colors.",
    target: "Title & Subtitle",
    position: "right",
  },
  {
    icon: <ImagePlus className="h-8 w-8 text-primary" />,
    title: "Add your screenshot",
    description:
      'Expand the Device layer and click "Add screenshots" to upload your app screenshot. It will fit perfectly inside the device frame.',
    target: "Device Frame",
    position: "right",
  },
  {
    icon: <Download className="h-8 w-8 text-primary" />,
    title: "Export for App Store",
    description:
      "Click the Export button to download your screenshots in all required sizes for App Store and Google Play.",
    target: "Export",
    position: "right",
  },
];

export function Onboarding() {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if onboarding was already completed
    const completed = localStorage.getItem(STORAGE_KEY);
    if (!completed) {
      // Show after a short delay to let the editor load
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      handleDismiss();
    }
  };

  const handleDismiss = () => {
    setVisible(false);
    localStorage.setItem(STORAGE_KEY, "true");
  };

  if (!visible) return null;

  const currentStep = STEPS[step];

  return (
    <>
      {/* Overlay backdrop */}
      <div className="fixed inset-0 z-50 bg-black/40" />

      {/* Step card */}
      <div
        className={`fixed z-50 w-[340px] rounded-xl bg-white p-6 shadow-2xl ${
          currentStep.position === "left"
            ? "left-[380px] top-1/3"
            : currentStep.position === "center"
              ? "left-1/2 top-1/3 -translate-x-1/2"
              : "right-[300px] top-1/3"
        }`}
      >
        {/* Close button */}
        <button
          onClick={handleDismiss}
          className="absolute right-3 top-3 rounded-full p-1 hover:bg-muted"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>

        {/* Step indicator */}
        <div className="mb-4 flex gap-1.5">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full ${
                i <= step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="mb-1">{currentStep.icon}</div>
        <h3 className="mb-2 text-lg font-bold text-foreground">
          {currentStep.title}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          {currentStep.description}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleDismiss}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Skip tour
          </button>
          <Button size="sm" onClick={handleNext}>
            {step < STEPS.length - 1 ? (
              <>
                Next
                <ChevronRight className="ml-1 h-3.5 w-3.5" />
              </>
            ) : (
              "Get started"
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
