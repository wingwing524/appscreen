import { registry } from "../registry";
import { LAYER_DEFAULTS } from "../types";

registry.registerPanel({
  type: "text",
  icon: "Type",
  label: "Title & Subtitle",
  defaultConfig: LAYER_DEFAULTS.text,
  defaultName: "Title & Subtitle",
});
