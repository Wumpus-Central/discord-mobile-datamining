// === Module 9246: getNitroMessagePrefetchKey ===

// Module 9246 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import NitroFetchExperiment from "NitroFetchExperiment" /* 9247 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  if (obj.isAndroid()) {
    return NitroFetchExperiment.getMessagePrefetchKey(channelId);
  }
  obj = PlatformUtils;
}