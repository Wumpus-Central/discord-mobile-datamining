// === Module 16130: supportsWindowsLoopbackCapture ===

// Module 16130 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import DiscordNativeDefault from "DiscordNative" /* 5124 */;
import _modDef16131 from "module_16131" /* 16131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/supportsWindowsLoopbackCapture.tsx");

export default function supportsWindowsLoopbackCapture() {
  let isWindowsResult = PlatformUtils.isWindows();
  if (isWindowsResult) {
    const tmp4 = DiscordNativeDefault;
    let release;
    if (tmp4 != null) {
      release = tmp4.os.release;
    }
    isWindowsResult = _modDef16131.satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};