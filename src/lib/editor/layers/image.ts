import { registry } from "../registry";
import { LAYER_DEFAULTS } from "../types";

registry.registerPanel({
  type: "image",
  icon: "Image",
  label: "Image",
  defaultConfig: LAYER_DEFAULTS.image,
  defaultName: "Image",
});
