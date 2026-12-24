// === Module 16205: canKeepVoiceCallRunning ===

// Module 16205 (canKeepVoiceCallRunning)
import _mod17 from "module_17" /* 17 */;
import Constants from "Constants" /* 1071 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import DiscordAppStateDefault from "DiscordAppState" /* 10063 */;
import size from "module_2" /* 2 */;

const NativeModules = _mod17.NativeModules;
const AppStates = Constants.AppStates;
const result = size.fileFinishedImporting("modules/gateway/canKeepVoiceCallRunning.android.tsx");

export default function canKeepVoiceCallRunning() {
  const ForegroundServiceModule = NativeModules.ForegroundServiceModule;
  let canRunVoiceCall;
  if (ForegroundServiceModule != null) {
    canRunVoiceCall = ForegroundServiceModule.canRunVoiceCall;
  }
  if (typeof canRunVoiceCall === "function") {
    let canRunVoiceCallResult = canRunVoiceCall();
  } else {
    const isMetaQuestResult = MetaQuestUtils.isMetaQuest();
    canRunVoiceCallResult = !isMetaQuestResult;
    if (isMetaQuestResult) {
      canRunVoiceCallResult = DiscordAppStateDefault.getState() !== AppStates.BACKGROUND;
    }
  }
  return canRunVoiceCallResult;
};