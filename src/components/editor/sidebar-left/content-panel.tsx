"use client";

import { X } from "lucide-react";

interface ContentPanelProps {
  activeNav: string;
  onClose: () => void;
  children: React.ReactNode;
}

const PANEL_TITLES: Record<string, string> = {
  templates: "Templates",
  elements: "Elements",
  text: "Text",
  background: "Background",
  uploads: "Uploads",
  layers: "Layers",
};

export function ContentPanel({ activeNav, onClose, children }: ContentPanelProps) {
  const title = PANEL_TITLES[activeNav] ?? activeNav;

  return (
    <div className="flex w-[260px] flex-col border-r border-white/10 bg-[#1a1a1a]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        <button
          onClick={onClose}
          className="rounded p-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
