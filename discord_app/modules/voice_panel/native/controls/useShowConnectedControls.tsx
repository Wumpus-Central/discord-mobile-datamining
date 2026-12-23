// === Module 20596: useShowConnectedControls ===

// Module 20596 (useShowConnectedControls)
import useStateFromSharedValueDefault from "useStateFromSharedValue" /* 9111 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 12112 */;
import useIsConnectedToVoiceChannelDefault from "useIsConnectedToVoiceChannel" /* 19291 */;
import noop from "module_19" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/controls/useShowConnectedControls.tsx");

export default function useShowConnectedControls(arg0) {
  _require = arg0;
  let tmp = useIsConnectedToVoiceChannelDefault(arg0);
  const context = noop.useContext(VoicePanelStateContextDefault);
  ({ connected, isDockEnabled, dockJoinMorphOrigin } = context);
  let stateFromStores = useStateFromSharedValueDefault(connected);
  const tmp4 = null != useStateFromSharedValueDefault(dockJoinMorphOrigin);
  items = [ChannelStore];
  const items1 = [arg0];
  if (isDockEnabled) {
    if (stateFromStores) {
      stateFromStores = obj.useStateFromStores(items, () => null != ChannelStore.getChannel(closure_0), items1);
    }
    if (stateFromStores) {
      stateFromStores = !tmp4;
    }
    tmp = stateFromStores;
  }
  return tmp;
};