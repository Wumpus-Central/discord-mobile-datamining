// discord_app/modules/conjure/dictation/openConjureMicrophone.native.tsx
import _mod17 from "../../../../_runtime/metro/00017__.js";
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import Constants from "../../../../discord_common/js/packages/media-engine/Constants.tsx";
import MediaEngineStore from "../../../stores/MediaEngineStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const AppState = _mod17.AppState;
const Features = Constants.Features;
let result = size.fileFinishedImporting("modules/conjure/dictation/openConjureMicrophone.native.tsx");

export function useCanOpenConjureMicrophone() {
  items = [MediaEngineStore];
  return initialize.useStateFromStores(items, () => MediaEngineStore.supports(constants.MICROPHONE_STREAM));
}
export (arg0, arg1) => {
  closure_0 = arg1;
  const mediaEngine = MediaEngineStore.getMediaEngine();
  closure_2 = AppState.addEventListener("change", (event) => {
    if ("background" === event) {
      closure_0();
    }
  });
  const result = mediaEngine.startMicrophoneStream(arg0);
  return Promise.resolve(() => {
    closure_2.remove();
    return mediaEngine.stopMicrophoneStream();
  });
}