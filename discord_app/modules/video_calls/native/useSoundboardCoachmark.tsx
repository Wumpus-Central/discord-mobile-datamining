// discord_app/modules/video_calls/native/useSoundboardCoachmark.tsx
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import useControlsLockDefault from "../../voice_panel/native/controls/useControlsLock.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import MediaEngineStore from "../../../stores/MediaEngineStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";
import SortedVoiceStateStore from "../../../stores/views/SortedVoiceStateStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/video_calls/native/useSoundboardCoachmark.tsx");

export default function useSoundboardCoachmark(arg0, selectedIndex) {
  _require = arg0;
  closure_129_0 = arg0;
  let enabled = require("SoundboardMobileNUXExperiment").useSoundboardMobileNUXConfig({
    location: "useIsSoundboardNuxEligible",
  }).enabled;
  const obj = require("SoundboardMobileNUXExperiment");
  items = [RTCConnectionStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = RTCConnectionStore.getChannelId() === tmp;
    }
    return tmp2;
  });
  const obj2 = require("initialize");
  let items1 = [SortedVoiceStateStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = SortedVoiceStateStore.countVoiceStatesForChannel(tmp) >= 2;
    }
    return tmp2;
  });
  const obj3 = require("initialize");
  const items2 = [ChannelStore];
  const stateFromStores2 = require("initialize").useStateFromStores(items2, () => ChannelStore.getChannel(closure_0));
  const obj4 = require("initialize");
  const canChannelUseSoundboard = require("canChannelUseSoundboard").useCanChannelUseSoundboard(stateFromStores2);
  const obj5 = require("canChannelUseSoundboard");
  const items3 = [MediaEngineStore];
  const stateFromStores3 = require("initialize").useStateFromStores(items3, () => deaf.isDeaf());
  if (enabled) {
    enabled = stateFromStores;
  }
  if (enabled) {
    enabled = stateFromStores1;
  }
  if (enabled) {
    enabled = canChannelUseSoundboard;
  }
  if (enabled) {
    enabled = !stateFromStores3;
  }
  const obj6 = require("initialize");
  const items4 = [ChannelStore];
  const stateFromStores4 = require("initialize").useStateFromStores(items4, () => ChannelStore.getChannel(closure_0));
  const tmpResult = require("initialize");
  const stageCTAProps = require("VoicePanelFloatingCTAUtils").useStageCTAProps(stateFromStores4);
  const tmpResult5 = require("VoicePanelFloatingCTAUtils");
  const floatingCTAProps = require("VoicePanelFloatingCTAUtils").useFloatingCTAProps(stateFromStores4);
  const tmpResult6 = require("VoicePanelFloatingCTAUtils");
  if (enabled) {
    enabled = tmpResult7.useDerivedStateFromSharedValue(selectedIndex, (hidden) => {
      hidden = hidden.hidden;
      let tmp = !hidden;
      if (!hidden) {
        tmp = !hidden.drawerMode;
      }
      return tmp;
    });
  }
  if (enabled) {
    enabled = !(null != stageCTAProps || null != floatingCTAProps);
    const tmp13 = null != stageCTAProps || null != floatingCTAProps;
  }
  closure_130_0 = enabled;
  const items5 = [enabled];
  const memo = noop.useMemo(() => {
    if (closure_0) {
      items = [dismissible_content.DismissibleContent.SOUNDBOARD_MOBILE_COACHMARK_NUX];
      let items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  }, items5);
  tmpResult7 = require("useStateFromSharedValue");
  const tmpResult8 = require("useSelectedDismissibleContent");
  [tmp16, tmp17] = require("useSelectedDismissibleContent").useSelectedDismissibleContent(memo, {
    bypassAutoDismiss: true,
    deduplicateImpressions: true,
  });
  const tmp18 = tmp16 === require("dismissible_content").DismissibleContent.SOUNDBOARD_MOBILE_COACHMARK_NUX;
  closure_130_1 = tmp18;
  const tmp19 = useControlsLockDefault();
  closure_130_2 = tmp19;
  const items6 = [tmp18, tmp19];
  const effect = noop.useEffect(() => {
    if (importDefault) {
      dependencyMap.lock();
    } else {
      dependencyMap.unlock();
    }
  }, items6);
  const items7 = [tmp18, tmp17];
  return items7;
}
