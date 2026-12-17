// === Module 16171: supportsWindowsLoopbackCapture ===

// Module 16171 (supportsWindowsLoopbackCapture)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import DiscordNativeDefault from "DiscordNative" /* 5129 */;
import _modDef16172 from "module_16172" /* 16172 */;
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
    isWindowsResult = _modDef16172.satisfies(release, ">=10.0.15063");
  }
  return isWindowsResult;
};