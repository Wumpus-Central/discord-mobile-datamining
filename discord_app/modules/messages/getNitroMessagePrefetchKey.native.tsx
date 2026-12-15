// === Module 9122: getNitroMessagePrefetchKey ===

// Module 9122 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import NitroFetchExperiment from "NitroFetchExperiment" /* 9123 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  if (obj.isAndroid()) {
    return NitroFetchExperiment.getMessagePrefetchKey(channelId);
  }
  obj = PlatformUtils;
}