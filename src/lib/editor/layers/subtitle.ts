import { registry } from "../registry";
import { LAYER_DEFAULTS } from "../types";

registry.registerPanel({
  type: "subtitle",
  icon: "TextCursorInput",
  label: "Subtitle",
  defaultConfig: LAYER_DEFAULTS.subtitle,
  defaultName: "Subtitle",
});
