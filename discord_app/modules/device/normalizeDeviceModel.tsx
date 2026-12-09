// discord_app/modules/device/normalizeDeviceModel.tsx
import size from "../../../_runtime/metro/00002__.js";

const set = new Set([
  "system product name",
  "system manufacturer",
  "to be filled by oem",
  "default string",
  "not applicable",
  "none",
  "unknown",
  "oem",
]);
const result = size.fileFinishedImporting("modules/device/normalizeDeviceModel.tsx");

export function normalizeDeviceModel(deviceModel) {
  let trimmed;
  if (deviceModel != null) {
    trimmed = deviceModel.trim();
  }
  if (null != trimmed) {
    if ("" !== trimmed) {
      const str2 = trimmed.toLowerCase();
      let tmp3 = null;
      if (!set.has(str3.replace(/\s+/g, " "))) {
        tmp3 = trimmed;
      }
      return tmp3;
    }
  }
  return null;
}
