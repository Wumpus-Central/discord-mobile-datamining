// discord_app/modules/voice_panel/native/dock/VoicePanelDockLayout.tsx
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import RTCConnectionStore from "../../../../stores/RTCConnectionStore.tsx";
import VoicePanelStore from "../../VoicePanelStore.tsx";

const require = globalThis.__r;

const MainTabsNavigatorPanelContextDefault = tmp6(11701);
const require = fn;
function useChatDockHeight() {
  let tmp = VoicePanelStore((voicePanelsWithDock) => voicePanelsWithDock.voicePanelsWithDock.size > 0);
  _require = tmp;
  items = [RTCConnectionStore];
  const items1 = [tmp];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let tmp = closure_0;
      if (closure_0) {
        tmp = null != RTCConnectionStore.getChannelId();
      }
      return tmp;
    },
    items1,
  );
  const obj = require("initialize");
  importDefault = require("initialize").useStateFromStores(require("CallTransferDockedCall").DOCK_STORES, () => {
    const dockedCall = closure_0(dependencyMap[5]).getDockedCall();
    let channelId;
    if (dockedCall != null) {
      channelId = dockedCall.channelId;
    }
    if (channelId == null) {
      channelId = null;
    }
    return channelId;
  });
  const obj2 = require("initialize");
  VoicePanelStore((voicePanelsWithDock) =>
    Array.from(voicePanelsWithDock.voicePanelsWithDock).some((item) => {
      const voicePanelsPIP = voicePanelsWithDock.voicePanelsPIP;
      return voicePanelsPIP.has(item);
    }),
  );
  if (!stateFromStores) {
    if (!tmp4) {
      let num = 0;
    }
    let num2 = 0;
    if (!noop.useContext(MainTabsNavigatorPanelContextDefault).isNavigatorPanelsBesideChannelList) {
      num2 = num;
    }
    return num2;
  }
  num = getVoicePanelDockHeight(useSafeAreaInsetsDefault().bottom);
  tmp4 = VoicePanelStore((voicePanelsWithDock) => {
    let hasItem = null != closure_1;
    if (hasItem) {
      voicePanelsWithDock = voicePanelsWithDock.voicePanelsWithDock;
      hasItem = voicePanelsWithDock.has(tmp);
    }
    return hasItem;
  });
}
const getVoicePanelDockHeight = fn(11695).getVoicePanelDockHeight;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockLayout.tsx");

export function useVoicePanelDockHeight() {
  const tmp = VoicePanelStore((voicePanelsWithDock) => voicePanelsWithDock.voicePanelsWithDock.size > 0);
  _require = tmp;
  items = [RTCConnectionStore];
  const items1 = [tmp];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let tmp = closure_0;
      if (closure_0) {
        tmp = null != RTCConnectionStore.getChannelId();
      }
      return tmp;
    },
    items1,
  );
  const obj = require("initialize");
  importDefault = require("initialize").useStateFromStores(require("CallTransferDockedCall").DOCK_STORES, () => {
    const dockedCall = closure_0(dependencyMap[5]).getDockedCall();
    let channelId;
    if (dockedCall != null) {
      channelId = dockedCall.channelId;
    }
    if (channelId == null) {
      channelId = null;
    }
    return channelId;
  });
  const obj2 = require("initialize");
  const tmp3 = VoicePanelStore((voicePanelsWithDock) => {
    let hasItem = null != closure_1;
    if (hasItem) {
      voicePanelsWithDock = voicePanelsWithDock.voicePanelsWithDock;
      hasItem = voicePanelsWithDock.has(tmp);
    }
    return hasItem;
  });
  if (!stateFromStores) {
    if (!tmp3) {
      let num = 0;
    }
    return num;
  }
  num = getVoicePanelDockHeight(useSafeAreaInsetsDefault().bottom);
}
export { useChatDockHeight };
export function useChannelDockHeight() {
  let num = 0;
  if (noop.useContext(MainTabsNavigatorPanelContextDefault).isInMainTabs) {
    num = tmp;
  }
  return num;
}
