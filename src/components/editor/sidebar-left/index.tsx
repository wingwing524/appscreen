"use client";

import { useState } from "react";
import { NavRail } from "./nav-rail";
import { ContentPanel } from "./content-panel";
import { TemplatesPanel } from "./panels/templates-panel";
import { ElementsPanel } from "./panels/elements-panel";
import { TextPanelLeft } from "./panels/text-panel-left";
import { BackgroundPanelLeft } from "./panels/background-panel-left";
import { UploadsPanel } from "./panels/uploads-panel";
import { LayersPanel } from "./panels/layers-panel";

type NavId = "templates" | "elements" | "text" | "background" | "uploads" | "layers" | null;

const PANEL_TITLES: Record<string, string> = {
  templates: "Templates",
  elements: "Elements",
  text: "Text",
  background: "Background",
  uploads: "Uploads",
  layers: "Layers",
};

function PanelPlaceholder({ navId }: { navId: string }) {
  const title = PANEL_TITLES[navId] ?? navId;
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <p className="text-sm text-gray-400">{title} panel</p>
      <p className="mt-1 text-xs text-gray-500">Coming soon</p>
    </div>
  );
}

function PanelContent({ navId }: { navId: string }) {
  switch (navId) {
    case "templates":
      return <TemplatesPanel />;
    case "elements":
      return <ElementsPanel />;
    case "text":
      return <TextPanelLeft />;
    case "background":
      return <BackgroundPanelLeft />;
    case "uploads":
      return <UploadsPanel />;
    case "layers":
      return <LayersPanel />;
    default:
      return <PanelPlaceholder navId={navId} />;
  }
}

export function SidebarLeft() {
  const [activeNav, setActiveNav] = useState<NavId>(null);

  return (
    <div className="dark flex h-full">
      <NavRail activeNav={activeNav} onNavChange={(nav) => setActiveNav(nav as NavId)} />

      {activeNav && (
        <ContentPanel activeNav={activeNav} onClose={() => setActiveNav(null)}>
          <PanelContent navId={activeNav} />
        </ContentPanel>
      )}
    </div>
  );
}
