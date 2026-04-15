"use client";

import {
  LayoutTemplate,
  Shapes,
  Type,
  Paintbrush,
  Upload,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavRailProps {
  activeNav: string | null;
  onNavChange: (nav: string | null) => void;
}

const NAV_ITEMS = [
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "elements", label: "Elements", icon: Shapes },
  { id: "text", label: "Text", icon: Type },
  { id: "background", label: "Background", icon: Paintbrush },
  { id: "uploads", label: "Uploads", icon: Upload },
] as const;

const BOTTOM_ITEMS = [
  { id: "layers", label: "Layers", icon: Layers },
] as const;

export function NavRail({ activeNav, onNavChange }: NavRailProps) {
  return (
    <div className="flex w-[60px] flex-col items-center bg-[#111] py-2">
      {NAV_ITEMS.map((item) => (
        <NavButton
          key={item.id}
          id={item.id}
          label={item.label}
          icon={item.icon}
          isActive={activeNav === item.id}
          onClick={() => onNavChange(activeNav === item.id ? null : item.id)}
        />
      ))}

      <div className="mt-auto">
        {BOTTOM_ITEMS.map((item) => (
          <NavButton
            key={item.id}
            id={item.id}
            label={item.label}
            icon={item.icon}
            isActive={activeNav === item.id}
            onClick={() => onNavChange(activeNav === item.id ? null : item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function NavButton({
  id,
  label,
  icon: Icon,
  isActive,
  onClick,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex w-full flex-col items-center gap-0.5 px-1 py-2.5 transition-colors",
        isActive
          ? "bg-white/5 text-white"
          : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
      )}
    >
      {isActive && (
        <span className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-r bg-primary" />
      )}
      <Icon className="h-5 w-5" />
      <span className="text-[9px] leading-tight">{label}</span>
    </button>
  );
}
