// discord_app/modules/frames/FramesStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import Constants from "../../../discord_common/js/shared/Constants.tsx";
import URLUtilsDefault from "../../utils/URLUtils.tsx";
import ActivityPanelConstants from "../activities/panel/ActivityPanelConstants.tsx";
import getURLForApplicationDefault from "../activities/getURLForApplication.tsx";
import EmbeddedAppTypes from "../embedded_apps/EmbeddedAppTypes.tsx";
import getChannelIdForEmbeddedSurfaceDefault from "../embedded_apps/utils/getChannelIdForEmbeddedSurface.tsx";
import FramesConstants from "FramesConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

function computeMuted(poolVisibility, userMuted) {
  return "hidden" === poolVisibility || userMuted || muted;
}
function findFrameByIframeId(iframeId) {
  const values = map.values();
  for (const item10009 of values) {
    if (React5(item10009)) {
      if (item10009.data.iframeId === arg0) {
        obj.return();
        return item10009;
      }
    }
    continue;
  }
}
({
  asLaunched: c3,
  FRAME_HOST_STATE_MAX_AGE_MS: closure_4,
  FrameIntent: hasOwnProperty,
  FrameLayoutModes: closure_6,
  getFrameIntentForSurface: metroImportDefault,
  isLaunched: closure_8,
  makeFrameId: closure_9,
} = FramesConstants);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const NOOP_TRUE = Constants.NOOP_TRUE;
const map = new Map();
let closure_13 = { audible: false };
let frameId = null;
const map1 = new Map();
let muted = false;
const Store = initializeDefault.Store;
class FramesStoreClass extends Store {}
const prototype = FramesStoreClass.prototype;
prototype["isPageLoaded"] = function isPageLoaded(frameId, iframeId) {
  value = map.get(frameId);
  let pageLoaded = React5(value);
  if (pageLoaded) {
    pageLoaded = value.data.iframeId === iframeId;
  }
  if (pageLoaded) {
    pageLoaded = value.data.pageLoaded;
  }
  return pageLoaded;
};
prototype["getFrame"] = function getFrame(arg0) {
  if (null != arg0) {
    return map.get(arg0);
  }
};
prototype["isFramePooled"] = function isFramePooled(frameId) {
  value = map.get(frameId);
  let tmp2 = React5(value);
  if (tmp2) {
    tmp2 = "unpooled" !== value.data.poolVisibility;
  }
  return tmp2;
};
prototype["isFrameVisible"] = function isFrameVisible(id) {
  value = map.get(id);
  const tmp2 = React5(value);
  let tmp3 = !tmp2;
  if (tmp2) {
    tmp3 = "hidden" !== value.data.poolVisibility;
  }
  return tmp3;
};
prototype["getFrameByIframeId"] = function getFrameByIframeId(iframeId) {
  return findFrameByIframeId(iframeId);
};
prototype["isDeviceMuted"] = function isDeviceMuted() {
  return muted;
};
prototype["getMainFrame"] = function getMainFrame() {
  let tmp = null;
  if (null != frameId) {
    value = map.get(frameId);
    if (value == null) {
      value = null;
    }
    tmp = value;
  }
  return tmp;
};
prototype["getAllFrames"] = function getAllFrames() {
  return Array.from(map.values());
};
prototype["getFrameByEmbeddedContext"] = function getFrameByEmbeddedContext(context, iframeId) {
  if (context.source.type === EmbeddedAppTypes.EmbeddedContextSourceType.FRAME) {
    const tmp3 = React3(map.get(context.source.frameId));
    if (null != tmp3) {
      if (tmp3.data.iframeId === iframeId) {
        return tmp3;
      }
    }
  }
};
prototype["getFrameBySurface"] = function getFrameBySurface(arg0, arg1) {
  return map.get(React6(arg0, arg1));
};
prototype["getFramesForSurface"] = function getFramesForSurface(arg0) {
  closure_0 = arg0;
  return Array.from(map.values()).filter(
    (applicationId) => React6(applicationId.applicationId, closure_0) === applicationId.id,
  );
};
prototype["getFramesForChannel"] = function getFramesForChannel(id) {
  closure_0 = id;
  return Array.from(map.values()).filter(
    (surface) => getChannelIdForEmbeddedSurfaceDefault(surface.surface) === closure_0,
  );
};
FramesStoreClass.displayName = "FramesStore";
const framesStoreClass = new FramesStoreClass(DispatcherDefault, {
  FRAME_LAUNCH_START: function handleFrameLaunchStart(arg0) {
    ({ frameId, surface, hostWindowKey } = arg0);
    ({ applicationId, launch, invite, launchRequestId } = arg0);
    const obj = {
      id: frameId,
      applicationId,
      intent: metroImportDefault(surface),
      surface,
      state: "loading",
      data: null,
      hostWindowKey: null,
      launch: null,
      invite: null,
      launchRequestId: null,
    };
    if (hostWindowKey == null) {
      hostWindowKey = null;
    }
    obj.hostWindowKey = hostWindowKey;
    obj.launch = launch;
    obj.invite = invite;
    obj.launchRequestId = launchRequestId;
    const result = map.set(frameId, obj);
    const tmp = metroImportDefault(surface);
  },
  FRAME_LAUNCH: function handleFrameLaunch(arg0) {
    ({ frameId, launch, hostWindowKey, launchRequestId } = arg0);
    ({ proxyTicket, invite } = arg0);
    value = map.get(frameId);
    if (null != value) {
      if (!tmp2) {
        const tmp5 = getURLForApplicationDefault(value.applicationId);
        let tmp6 = tmp5;
        if (null != tmp5) {
          tmp6 = tmp5;
          if (null != launch.path) {
            const str = URLUtilsDefault.toURLSafe(launch.path, tmp5);
            let str1;
            if (str != null) {
              str1 = str.toString();
            }
            tmp6 = str1;
            const tmp3Result = URLUtilsDefault;
          }
        }
        if (null == tmp6) {
          map.delete(frameId);
          if (frameId === frameId) {
            frameId = null;
          }
        } else {
          const applicationId = value.applicationId;
          const obj2 = {
            id: value.id,
            applicationId,
            intent: null,
            surface: null,
            launchRequestId: null,
            state: "launched",
            data: null,
          };
          ({ intent: obj3.intent, surface: obj3.surface, launchRequestId: obj3.launchRequestId } = value);
          const obj4 = {
            url: tmp6,
            connectedSince: null,
            layoutMode: null,
            activityPanelMode: null,
            proxyTicket: null,
            proxyTicketRefreshing: false,
            proxyTicketRequestId: null,
            proxyTicketForRefresh: null,
            orientationLock: null,
            pipOrientationLock: null,
            runsInBackground: false,
            pictureInPictureInteractive: false,
            poolVisibility: "unpooled",
            muted: null,
            userMuted: false,
          };
          const _Date2 = Date;
          obj4.connectedSince = Date.now();
          obj4.layoutMode = constants2.FOCUSED;
          obj4.activityPanelMode = ActivityPanelModes.PANEL;
          obj4.proxyTicket = proxyTicket;
          const value2 = map1.get(applicationId);
          let tmp9 = null != value2;
          if (tmp9) {
            const _Date = Date;
            tmp9 = Date.now() - value2 < React4;
          }
          obj4.proxyTicketForRefresh = tmp9;
          obj4.muted = muted;
          const merged = Object.assign(closure_13);
          obj4.iframeId = null;
          obj4.pageLoaded = false;
          if (hostWindowKey == null) {
            hostWindowKey = null;
          }
          obj4.hostWindowKey = hostWindowKey;
          obj4.launch = launch;
          obj4.invite = invite;
          obj2.data = obj4;
          const result = map.set(frameId, obj2);
        }
      }
      tmp2 = null != launchRequestId && value.launchRequestId !== launchRequestId;
    }
    return false;
  },
  FRAME_LAUNCH_FAIL: function handleFrameLaunchFail(arg0) {
    ({ frameId, launchRequestId } = arg0);
    value = map.get(frameId);
    if (null != value) {
      if (tmp2) {
        return false;
      }
      tmp2 = null != launchRequestId && value.launchRequestId !== launchRequestId;
    }
    map.delete(frameId);
    if (frameId === frameId) {
      frameId = null;
    }
  },
  FRAME_STOP: function handleFrameStop(frameId) {
    frameId = frameId.frameId;
    map.delete(frameId);
    if (frameId === frameId) {
      frameId = null;
    }
    if (!arr.some(React5)) {
      muted = false;
    }
    arr = Array.from(map.values());
  },
  FRAME_CLEAR_MAIN_SLOT: function handleFrameClearMainSlot(frameId) {
    if (frameId !== frameId.frameId) {
      return false;
    } else {
      frameId = null;
    }
  },
  FRAME_PROMOTE: function handleFramePromote(frameId) {
    frameId = frameId.frameId;
    if (null == map.get(frameId)) {
      return false;
    }
  },
  FRAME_UPDATE_LAYOUT_MODE: function handleFrameUpdateLayoutMode(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = React5(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.layoutMode = tmp;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_SET_PANEL_MODE: function handleSetPanelMode(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = React5(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.activityPanelMode = tmp;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_SET_ORIENTATION_LOCK_STATE: function handleOrientationLockState(arg0) {
    ({ frameId, lockState, pictureInPictureLockState } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = React5(value);
      if (tmp4) {
        let flag2 = tmp(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const data = value.data;
          const obj3 = {};
          const merged1 = Object.assign(data);
          if (lockState == null) {
            lockState = null;
          }
          obj3.orientationLock = lockState;
          if (undefined === pictureInPictureLockState) {
            pictureInPictureLockState = data.pipOrientationLock;
          }
          obj3.pipOrientationLock = pictureInPictureLockState;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp4 = flag2;
      }
      flag = tmp4;
    }
    return flag;
  },
  FRAME_SET_RUNS_IN_BACKGROUND: function handleSetRunsInBackground(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = React5(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.runsInBackground = tmp;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE: function handleSetPictureInPictureInteractive(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = React5(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.pictureInPictureInteractive = tmp;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_SET_PROXY_TICKET_REFRESHING: function handleSetProxyTicketRefreshing(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp6 = React5(value);
      if (tmp6) {
        const tmp3Result = tmp3(value.data);
        if (!tmp3Result) {
          tmp6 = tmp3Result;
        } else {
          let obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          if (tmp) {
            obj3.proxyTicketRefreshing = true;
            obj3.proxyTicketRequestId = tmp2;
            let tmp13 = obj3;
          } else {
            obj3.proxyTicketRefreshing = false;
            tmp13 = obj3;
          }
          obj2.data = tmp13;
          obj2 = map.set(frameId, obj2);
        }
      }
      flag = tmp6;
    }
    return flag;
  },
  FRAME_UPDATE_PROXY_TICKET: function handleUpdateProxyTicket(arg0) {
    ({ frameId, refresh } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp6 = React5(value);
      if (tmp6) {
        let flag2 = tmp3(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.proxyTicket = tmp2;
          if (!refresh) {
            const value2 = map1.get(tmp);
            let tmp14 = null != value2;
            if (tmp14) {
              const _Date = Date;
              tmp14 = Date.now() - value2 < React4;
            }
            refresh = tmp14;
          }
          obj3.proxyTicketForRefresh = refresh;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp6 = flag2;
      }
      flag = tmp6;
    }
    return flag;
  },
  FRAME_POOL_VISIBILITY_UPDATE: function handleFramePoolVisibilityUpdate(arg0) {
    ({ frameId, poolVisibility } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = React5(value);
      if (tmp4) {
        let flag2 = tmp(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const data = value.data;
          const obj3 = {};
          const merged1 = Object.assign(data);
          obj3.poolVisibility = poolVisibility;
          obj3.muted = "hidden" === poolVisibility || data.userMuted || muted;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp4 = flag2;
      }
      flag = tmp4;
    }
    return flag;
  },
  FRAME_SET_USER_MUTED: function handleSetUserMuted(arg0) {
    ({ frameId, muted } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp3 = React5(value);
      if (tmp3) {
        let flag2 = value.data.userMuted !== muted;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const data = value.data;
          const obj3 = {};
          const merged1 = Object.assign(data);
          obj3.userMuted = muted;
          obj3.muted = "hidden" === data.poolVisibility || muted || muted;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp3 = flag2;
      }
      flag = tmp3;
    }
    return flag;
  },
  FRAME_SET_DEVICE_MUTED: function handleSetDeviceMuted(muted) {
    muted = muted.muted;
    if (muted === muted) {
      return false;
    } else {
      const values = map.values();
      const iter = values[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp4 = nextResult;
        if (React5(nextResult)) {
          let obj = {};
          let merged = Object.assign(nextResult);
          let obj2 = {};
          let merged1 = Object.assign(tmp4.data);
          obj2.muted = computeMuted(tmp4.data.poolVisibility, tmp4.data.userMuted);
          obj.data = obj2;
          let result = map.set(tmp4.id, obj);
        }
        continue;
      }
    }
  },
  EMBEDDED_APP_SHIM_STATE_UPDATE: function handleEmbeddedAppShimStateUpdate(iframeId) {
    const tmp = findFrameByIframeId(iframeId.iframeId);
    let tmp2 = null != tmp;
    if (tmp2) {
      const id = tmp.id;
      let flag = false;
      if (null != id) {
        value = map.get(id);
        let tmp6 = React5(value);
        if (tmp6) {
          let flag2 = tmp3(value.data);
          if (flag2) {
            const obj2 = {};
            const merged = Object.assign(value);
            const obj3 = {};
            const merged1 = Object.assign(value.data);
            obj3.audible = iframeId.state.audible;
            obj2.data = obj3;
            const result = map.set(id, obj2);
            flag2 = true;
          }
          tmp6 = flag2;
        }
        flag = tmp6;
      }
      tmp2 = flag;
    }
    return tmp2;
  },
  EMBEDDED_APP_SHIM_DISCONNECT: function handleEmbeddedAppShimDisconnect(iframeId) {
    const tmp = findFrameByIframeId(iframeId.iframeId);
    let tmp2 = null != tmp;
    if (tmp2) {
      const id = tmp.id;
      let flag = false;
      if (null != id) {
        value = map.get(id);
        let tmp6 = React5(value);
        if (tmp6) {
          let flag2 = tmp3(value.data);
          if (flag2) {
            const obj2 = {};
            const merged = Object.assign(value);
            const obj3 = {};
            const merged1 = Object.assign(value.data);
            const merged2 = Object.assign(closure_13);
            obj2.data = obj3;
            const result = map.set(id, obj2);
            flag2 = true;
          }
          tmp6 = flag2;
        }
        flag = tmp6;
      }
      tmp2 = flag;
    }
    return tmp2;
  },
  FRAME_PAGE_LOADED: function handleFramePageLoaded(arg0) {
    ({ frameId, demoStatus } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = React5(value);
      if (tmp4) {
        const data = value.data;
        let tmp5 = data.iframeId === tmp;
        if (tmp5) {
          const pageLoaded = data.pageLoaded;
          let tmp6 = !pageLoaded;
          if (pageLoaded) {
            tmp6 = null != demoStatus && null == data.demoStatus;
            const tmp7 = null != demoStatus && null == data.demoStatus;
          }
          tmp5 = tmp6;
        }
        if (!tmp5) {
          tmp4 = tmp8;
        } else {
          let obj2 = {};
          const merged = Object.assign(value);
          const data2 = value.data;
          const obj3 = {};
          const merged1 = Object.assign(data2);
          obj3.pageLoaded = true;
          obj3.demoStatus = demoStatus;
          let launch = data2.launch;
          if (data2.launch.waitForPreviewContent) {
            const obj4 = {};
            launch = Object.assign(launch);
            obj4.waitForPreviewContent = false;
            let tmp15 = obj4;
          } else {
            tmp15 = launch;
          }
          obj3.launch = tmp15;
          obj2.data = obj3;
          obj2 = map.set(frameId, obj2);
        }
      }
      flag = tmp4;
    }
    return flag;
  },
  FRAME_IFRAME_MOUNT: function handleFrameIframeMount(arg0) {
    ({ frameId, iframeId } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp3 = React5(value);
      if (tmp3) {
        let flag2 = value.data.iframeId !== iframeId;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.iframeId = iframeId;
          obj3.demoStatus = undefined;
          obj3.pageLoaded = false;
          obj3.pictureInPictureInteractive = false;
          const merged2 = Object.assign(closure_13);
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp3 = flag2;
      }
      flag = tmp3;
    }
    return flag;
  },
  FRAME_IFRAME_UNMOUNT: function handleFrameIframeUnmount(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = React5(value);
      if (tmp4) {
        let flag2 = value.data.iframeId === tmp;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.iframeId = null;
          obj3.pictureInPictureInteractive = false;
          const merged2 = Object.assign(closure_13);
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp4 = flag2;
      }
      flag = tmp4;
    }
    return flag;
  },
  FRAME_HOST_WINDOW_MOUNT: function handleFrameHostWindowMount(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = React5(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.hostWindowKey = tmp;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_HOST_WINDOW_UNMOUNT: function handleFrameHostWindowUnmount(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = React5(value);
      if (tmp4) {
        let flag2 = value.data.hostWindowKey === tmp;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.hostWindowKey = null;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp4 = flag2;
      }
      flag = tmp4;
    }
    return flag;
  },
  CHANNEL_SELECT: function handleChannelSelect() {
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = React5(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.layoutMode = constants2.PIP;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  APPLICATION_FRAME_UPDATE: function handleApplicationFrameUpdate(applicationId) {
    const result = map1.set(applicationId.applicationId, Date.now());
    return false;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    map1.clear();
    return false;
  },
});
let result = size.fileFinishedImporting("modules/frames/FramesStore.tsx");

export default framesStoreClass;
