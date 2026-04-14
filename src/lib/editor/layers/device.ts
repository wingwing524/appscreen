import { registry } from "../registry";
import { LAYER_DEFAULTS } from "../types";

registry.registerPanel({
  type: "device",
  icon: "Smartphone",
  label: "Device",
  defaultConfig: LAYER_DEFAULTS.device,
  defaultName: "Device Frame",
});
