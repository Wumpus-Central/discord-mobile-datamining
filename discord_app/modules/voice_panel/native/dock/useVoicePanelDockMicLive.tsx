// discord_app/modules/voice_panel/native/dock/useVoicePanelDockMicLive.tsx
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../../stores/ChannelStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/dock/useVoicePanelDockMicLive.tsx");

export default function useVoicePanelDockMicLive(channelId) {
  _require = channelId;
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelStore.getChannel(closure_0));
  let obj = require("initialize");
  const tmp = _require;
  const tmp2 = sharedValue;
  const isHeldElsewhere = require("CallTransferDockedCall").useIsHeldElsewhere(channelId);
  const obj2 = require("CallTransferDockedCall");
  const tmp5 =
    require("VoiceActionUtils").createMuteHandler(require("useMuteStates")(stateFromStores)).mute || isHeldElsewhere;
  importDefault = tmp5;
  const obj3 = require("VoiceActionUtils");
  let num = 1;
  if (tmp5) {
    num = 0;
  }
  sharedValue = tmp(tmp2[6]).useSharedValue(num);
  const items1 = [tmp5, sharedValue];
  const effect = noop.useEffect(() => {
    let num = 1;
    if (closure_1) {
      num = 0;
    }
    const result = sharedValue.set(timing_timing.withTiming(num, { duration: 200 }));
  }, items1);
  return sharedValue;
}
