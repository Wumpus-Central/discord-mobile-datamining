// === Module 11494: openConjureMicrophone ===

// Module 11494 (openConjureMicrophone)
import _mod17 from "module_17" /* 17 */;
import initialize from "initialize" /* 504 */;
import Constants from "Constants" /* 5603 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import size from "module_2" /* 2 */;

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