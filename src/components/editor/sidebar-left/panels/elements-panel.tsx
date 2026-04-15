"use client";

import { useState } from "react";
import { DevicesSubPanel } from "./elements/devices-sub-panel";
import { ImagesSubPanel } from "./elements/images-sub-panel";
import { ShapesSubPanel } from "./elements/shapes-sub-panel";

type SubTab = "devices" | "images" | "elements";

const SUB_TABS: { id: SubTab; label: string }[] = [
  { id: "devices", label: "Devices" },
  { id: "images", label: "Images" },
  { id: "elements", label: "Elements" },
];

export function ElementsPanel() {
  const [activeTab, setActiveTab] = useState<SubTab>("devices");

  return (
    <div className="flex flex-col gap-3 p-3">
      {/* Sub-tab bar */}
      <div className="flex gap-1 rounded-lg bg-white/5 p-1">
        {SUB_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:text-gray-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active sub-panel */}
      {activeTab === "devices" && <DevicesSubPanel />}
      {activeTab === "images" && <ImagesSubPanel />}
      {activeTab === "elements" && <ShapesSubPanel />}
    </div>
  );
}
