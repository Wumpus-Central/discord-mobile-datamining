// discord_app/modules/video_calls/native/useChannelFloatingCTAContent.tsx
import dismissible_content from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import MediaEngineStore from "../../../stores/MediaEngineStore.tsx";
import RTCConnectionStore from "../../../stores/RTCConnectionStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/video_calls/native/useChannelFloatingCTAContent.tsx");

export default function useChannelFloatingCTAContent(arg0) {
  _require = arg0;
  items = [RTCConnectionStore];
  stateFromStores = require("useStateFromStores").useStateFromStores(items, () => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = RTCConnectionStore.getChannelId() === tmp;
    }
    return tmp2;
  });
  const tmp4 = require("useGameConsoleAccounts")();
  importDefault = tmp4;
  const obj = require("useStateFromStores");
  const tmp = _require;
  let tmp2 = stateFromStores;
  if (stateFromStores) {
    stateFromStores = !obj2.useSoundboardMobileNUXConfig({ location: "useChannelFloatingCTAContent" }).enabled;
  }
  obj2 = require("SoundboardMobileNUXExperiment");
  const items1 = [MediaEngineStore];
  const stateFromStores1 = tmp(tmp2[3]).useStateFromStores(items1, () =>
    anyLocalVideoAutoDisabled.isAnyLocalVideoAutoDisabled(),
  );
  const items2 = [stateFromStores1, tmp4, stateFromStores];
  return stateFromStores1.useMemo(() => {
    items = [];
    if (stateFromStores1) {
      items.push(dismissible_content.DismissibleContent.VOICE_PANEL_BAD_CONNECTION_CTA);
    }
    if (stateFromStores) {
      items.push(dismissible_content.DismissibleContent.SOUNDBOARD_MOBILE_FLOATING_CTA);
    }
    if (closure_1.some((twoWayLink) => twoWayLink.twoWayLink)) {
      items.push(dismissible_content.DismissibleContent.DONUT_MOBILE_NUX);
    }
    return items;
  }, items2);
}
