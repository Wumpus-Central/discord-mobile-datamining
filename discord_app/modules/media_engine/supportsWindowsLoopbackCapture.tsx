// === Module 16484: supportsWindowsLoopbackCapture ===

// Module 16484 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import DiscordNativeDefault from "DiscordNative" /* 5212 */;
import _modDef16485 from "module_16485" /* 16485 */;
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
    isWindowsResult = _modDef16485.satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};