// discord_app/modules/voice_panel/native/dock/VoicePanelDockSlotStore.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import RTCConnectionStore from "../../../../stores/RTCConnectionStore.tsx";

const require = globalThis.__r;

const require = fn;
const module_560 = fn(560);
let closure_4 = module_560.create(() => ({ dockState: null }));
const context = noop.createContext(false);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockSlotStore.tsx");

export function useShareVoicePanelDockState(channelId) {
  _require = channelId;
  channelId = channelId.channelId;
  const isHeldElsewhere = require("CallTransferDockedCall").useIsHeldElsewhere(channelId);
  let obj = require("CallTransferDockedCall");
  items = [RTCConnectionStore];
  const items1 = [channelId];
  const tmp2 =
    require("initialize").useStateFromStores(items, () => RTCConnectionStore.getChannelId() === channelId, items1) ||
    isHeldElsewhere;
  noop = tmp2;
  const items2 = [channelId, tmp2];
  const layoutEffect = noop.useLayoutEffect(() => {
    if (closure_2) {
      const obj = { dockState };
      closure_4.setState(obj);
    }
  }, items2);
  const items3 = [channelId];
  const layoutEffect1 = noop.useLayoutEffect(
    () => () => {
      dockState = closure_2_4.getState().dockState;
      channelId = undefined;
      if (dockState != null) {
        channelId = dockState.channelId;
      }
      if (channelId === closure_1_1) {
        closure_2_4.setState({ dockState: null });
      }
    },
    items3,
  );
}
export const VoicePanelDockHiddenContext = context;
export function useVoicePanelDockState() {
  return closure_4((dockState) => dockState.dockState);
}
