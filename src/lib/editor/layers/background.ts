import { registry } from "../registry";
import { LAYER_DEFAULTS } from "../types";

registry.registerPanel({
  type: "background",
  icon: "Paintbrush",
  label: "Background",
  defaultConfig: LAYER_DEFAULTS.background,
  defaultName: "Background",
});
