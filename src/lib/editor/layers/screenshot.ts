import { registry } from "../registry";
import { LAYER_DEFAULTS } from "../types";

registry.registerPanel({
  type: "screenshot",
  icon: "Image",
  label: "Image",
  defaultConfig: LAYER_DEFAULTS.screenshot,
  defaultName: "Screenshot",
});
