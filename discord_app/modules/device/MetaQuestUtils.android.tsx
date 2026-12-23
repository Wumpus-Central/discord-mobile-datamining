// === Module 1634: MetaQuestUtils ===

// Module 1634 (MetaQuestUtils)
import ClientInfoUtilsAll from "ClientInfoUtils" /* 1382 */;
import NativeMetaQuestModule_mod from "NativeMetaQuestModule" /* 1360 */;

let NativeMetaQuestModule = NativeMetaQuestModule_mod;
NativeMetaQuestModule = NativeMetaQuestModule.isMetaQuest();
const size = fn(2);
const result = size.fileFinishedImporting("modules/device/MetaQuestUtils.android.tsx");

export function isMetaQuest() {
  return NativeMetaQuestModule.isMetaQuest();
}
export function isQuestRelease() {
  constants = ClientInfoUtilsAll.getConstants();
  let flag;
  if (constants != null) {
    const ReleaseChannel = constants.ReleaseChannel;
    if (ReleaseChannel != null) {
      flag = ReleaseChannel.startsWith("quest");
    }
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
export const isThumbstickScrollDevice = NativeMetaQuestModule;