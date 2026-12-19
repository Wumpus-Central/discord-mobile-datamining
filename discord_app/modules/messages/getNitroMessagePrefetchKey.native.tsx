// === Module 9128: getNitroMessagePrefetchKey ===

// Module 9128 (getNitroMessagePrefetchKey)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import NitroFetchExperiment from "NitroFetchExperiment" /* 9129 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/getNitroMessagePrefetchKey.native.tsx");

export function getNitroMessagePrefetchKey(channelId) {
  if (obj.isAndroid()) {
    return NitroFetchExperiment.getMessagePrefetchKey(channelId);
  }
  obj = PlatformUtils;
}