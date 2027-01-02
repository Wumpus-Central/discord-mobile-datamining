// discord_app/modules/app_channels/native/AppChannelChatPanelStore.tsx
import conjureDMAppChannel from "../../conjure/app_channel/conjureDMAppChannel.tsx";
import conjurePinnableProject from "../../conjure/rail/conjurePinnableProject.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function notifyListeners() {
  for (const item10005 of set2) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribe(arg0) {
  closure_0 = arg0;
  set2.add(arg0);
  return () => {
    set2.delete(closure_0);
  };
}
const ChannelTypes = fn(1071).ChannelTypes;
const map = new Map();
const set = new Set();
const set1 = new Set();
const set2 = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelChatPanelStore.tsx");

export function canShowAppChannelBottomBarChatButton(type, project) {
  let tmp2 = tmp;
  if (type.type === ChannelTypes.DM) {
    tmp2 = !conjureDMAppChannel.isDMAppChannelOpenedFromPin(type.id);
  }
  let tmp5 = !tmp;
  if (type.type === ChannelTypes.DM) {
    let tmp6 = !tmp2;
    if (!tmp2) {
      let projectHasBotSurfaceResult = null == project;
      if (!projectHasBotSurfaceResult) {
        projectHasBotSurfaceResult = conjurePinnableProject.projectHasBotSurface(project);
      }
      tmp6 = projectHasBotSurfaceResult;
    }
    tmp5 = tmp6;
  }
  return tmp5;
}
export function registerAppChannelChatPanelController(arg0, open) {
  closure_0 = arg0;
  closure_1 = open;
  const result = map.set(arg0, open);
  if (set1.delete(arg0)) {
    open.open();
  }
  return () => {
    if (map.get(closure_0) === closure_1) {
      map.delete(closure_0);
      if (set.delete(closure_0)) {
        notifyListeners();
      }
    }
  };
}
export function setAppChannelChatPanelOpenState(arg0, arg1) {
  let hasItem = set.has(arg0);
  if (!hasItem) {
    hasItem = set1.has(arg0);
  }
  if (arg1) {
    set.add(arg0);
    set1.delete(arg0);
  } else {
    set.delete(arg0);
  }
  let hasItem1 = set.has(arg0);
  if (!hasItem1) {
    hasItem1 = set1.has(arg0);
  }
  if (hasItem !== hasItem1) {
    notifyListeners();
  }
}
export function isAppChannelChatPanelOpen(channelId) {
  let hasItem = set.has(channelId);
  if (!hasItem) {
    hasItem = set1.has(channelId);
  }
  return hasItem;
}
export function useIsAppChannelChatPanelOpen(arg0) {
  closure_0 = arg0;
  return noop.useSyncExternalStore(
    subscribe,
    () => {
      let hasItem = set.has(closure_0);
      if (!hasItem) {
        hasItem = set1.has(closure_0);
      }
      return hasItem;
    },
    () => false,
  );
}
export function openAppChannelChatPanel(arg0) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.queueIfUnmounted;
  if (flag === undefined) {
    flag = false;
  }
  value = map.get(arg0);
  if (null != value) {
    value.open();
    return true;
  } else if (flag) {
    let hasItem = set.has(arg0);
    if (!hasItem) {
      hasItem = set1.has(arg0);
    }
    set1.add(arg0);
    if (!hasItem) {
      notifyListeners();
    }
    return true;
  } else {
    return false;
  }
}
export function closeAppChannelChatPanel(arg0) {
  const deleteResult = set1.delete(arg0);
  value = map.get(arg0);
  if (null != value) {
    value.close();
    if (deleteResult) {
      notifyListeners();
    }
  } else {
    if (tmp3) {
      notifyListeners();
    }
    tmp3 = set.delete(arg0) || deleteResult;
  }
}
