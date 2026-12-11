// === Module 18788: DeviceType ===

// Module 18788 (DeviceType)
import size from "module_2" /* 2 */;

const obj = { PHONE: "phone", TABLET: "tablet", LAPTOP: "laptop", DESKTOP: "desktop", COMPUTER: "computer", VR_HEADSET: "vr_headset" };
const set = new Set(Object.values(obj));
const result = size.fileFinishedImporting("../discord_common/js/packages/discord-native-types/DeviceType.tsx");

export const DeviceType = obj;
export function parseDeviceType(deviceType) {
  let tmp = null;
  if (set.has(deviceType)) {
    tmp = deviceType;
  }
  return tmp;
}