// discord_app/modules/media_engine/sanitizeAudioDeviceHardwareId.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/media_engine/sanitizeAudioDeviceHardwareId.tsx");

export default function sanitizeAudioDeviceHardwareId(str) {
  let trimmed;
  if (str != null) {
    trimmed = str.trim();
  }
  if (null != trimmed) {
    if (trimmed.includes("\\")) {
      const parts = trimmed.split("\\", 2);
      let replaced = null;
      if (!parts.every((item) => "" === item.trim())) {
        str = parts.join("\\");
        const str2 = str.trim();
        replaced = str
          .trim()
          .replace(/Dev_[0-9a-f]{12,}/gi, "Dev_<redacted>")
          .replace(/(^|[_&\\])[0-9a-f]{12,}(?=$|[_&\\])/gi, "$1<redacted>");
        const str4 = str.trim().replace(/Dev_[0-9a-f]{12,}/gi, "Dev_<redacted>");
      }
      return replaced;
    }
  }
  return null;
}
