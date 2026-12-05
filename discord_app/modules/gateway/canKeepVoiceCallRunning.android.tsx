// discord_app/modules/gateway/canKeepVoiceCallRunning.android.tsx
import _mod17 from "../../../_runtime/metro/00017__.js";
import Constants from "../../Constants.tsx";
import MetaQuestUtils from "../device/MetaQuestUtils.android.tsx";
import DiscordAppStateDefault from "../app_state/DiscordAppState.native.tsx";
import size from "../../../_runtime/metro/00002__.js";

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
}
