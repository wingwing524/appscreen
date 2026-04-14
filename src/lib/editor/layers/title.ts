import { registry } from "../registry";
import { LAYER_DEFAULTS } from "../types";

registry.registerPanel({
  type: "title",
  icon: "Type",
  label: "Title",
  defaultConfig: LAYER_DEFAULTS.title,
  defaultName: "Title",
});
