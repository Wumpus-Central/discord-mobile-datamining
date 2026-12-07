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
    if (metroImportDefault(item10009)) {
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
  FrameIntent: closure_4,
  FrameLayoutModes: hasOwnProperty,
  getFrameIntentForSurface: closure_6,
  isLaunched: metroImportDefault,
  makeFrameId: closure_8,
} = FramesConstants);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const NOOP_TRUE = Constants.NOOP_TRUE;
const map = new Map();
let closure_12 = { audible: false };
let frameId = null;
let muted = false;
const Store = initializeDefault.Store;
class FramesStoreClass extends Store {}
const prototype = FramesStoreClass.prototype;
prototype["isPageLoaded"] = function isPageLoaded(frameId, iframeId) {
  value = map.get(frameId);
  let pageLoaded = metroImportDefault(value);
  if (pageLoaded) {
    pageLoaded = value.data.iframeId === iframeId;
  }
  if (pageLoaded) {
    pageLoaded = value.data.pageLoaded;
  }
  return pageLoaded;
};
prototype["getFrame"] = function getFrame(frameId) {
  if (null != frameId) {
    return map.get(frameId);
  }
};
prototype["isFramePooled"] = function isFramePooled(frameId) {
  value = map.get(frameId);
  let tmp2 = metroImportDefault(value);
  if (tmp2) {
    tmp2 = "unpooled" !== value.data.poolVisibility;
  }
  return tmp2;
};
prototype["isFrameVisible"] = function isFrameVisible(id) {
  value = map.get(id);
  const tmp2 = metroImportDefault(value);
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
  return map.get(React5(arg0, arg1));
};
prototype["getFramesForSurface"] = function getFramesForSurface(arg0) {
  closure_0 = arg0;
  return Array.from(map.values()).filter(
    (applicationId) => React5(applicationId.applicationId, closure_0) === applicationId.id,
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
      intent: timestampProducer(surface),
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
    const tmp = timestampProducer(surface);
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
          const obj2 = {
            id: null,
            applicationId: null,
            intent: null,
            surface: null,
            launchRequestId: null,
            state: "launched",
            data: null,
          };
          ({
            id: obj3.id,
            applicationId: obj3.applicationId,
            intent: obj3.intent,
            surface: obj3.surface,
            launchRequestId: obj3.launchRequestId,
          } = value);
          const obj4 = {
            url: tmp6,
            connectedSince: null,
            layoutMode: null,
            activityPanelMode: null,
            proxyTicket: null,
            proxyTicketRefreshing: false,
            orientationLock: null,
            pipOrientationLock: null,
            runsInBackground: false,
            pictureInPictureInteractive: false,
            poolVisibility: "unpooled",
            muted: null,
            userMuted: false,
          };
          const _Date = Date;
          obj4.connectedSince = Date.now();
          obj4.layoutMode = constants2.FOCUSED;
          obj4.activityPanelMode = ActivityPanelModes.PANEL;
          obj4.proxyTicket = proxyTicket;
          obj4.muted = muted;
          const merged = Object.assign(closure_12);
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
    if (!arr.some(metroImportDefault)) {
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
      let tmp5 = metroImportDefault(value);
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
      let tmp5 = metroImportDefault(value);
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
      let tmp4 = metroImportDefault(value);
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
      let tmp5 = metroImportDefault(value);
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
      let tmp5 = metroImportDefault(value);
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
      let tmp5 = metroImportDefault(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.proxyTicketRefreshing = tmp;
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
  FRAME_UPDATE_PROXY_TICKET: function handleUpdateProxyTicket(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = metroImportDefault(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.proxyTicket = tmp;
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
  FRAME_POOL_VISIBILITY_UPDATE: function handleFramePoolVisibilityUpdate(arg0) {
    ({ frameId, poolVisibility } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = metroImportDefault(value);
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
      let tmp3 = metroImportDefault(value);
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
        if (metroImportDefault(nextResult)) {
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
        let tmp6 = metroImportDefault(value);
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
        let tmp6 = metroImportDefault(value);
        if (tmp6) {
          let flag2 = tmp3(value.data);
          if (flag2) {
            const obj2 = {};
            const merged = Object.assign(value);
            const obj3 = {};
            const merged1 = Object.assign(value.data);
            const merged2 = Object.assign(closure_12);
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
  FRAME_PAGE_LOADED: function handleFramePageLoaded(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = metroImportDefault(value);
      if (tmp4) {
        const data = value.data;
        let flag2 = data.iframeId === tmp && !data.pageLoaded;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.pageLoaded = true;
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp4 = flag2;
        const tmp5 = data.iframeId === tmp && !data.pageLoaded;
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
      let tmp3 = metroImportDefault(value);
      if (tmp3) {
        let flag2 = value.data.iframeId !== iframeId;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.iframeId = iframeId;
          obj3.pageLoaded = false;
          obj3.pictureInPictureInteractive = false;
          const merged2 = Object.assign(closure_12);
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
      let tmp4 = metroImportDefault(value);
      if (tmp4) {
        let flag2 = value.data.iframeId === tmp;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.iframeId = null;
          obj3.pictureInPictureInteractive = false;
          const merged2 = Object.assign(closure_12);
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
      let tmp5 = metroImportDefault(value);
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
      let tmp4 = metroImportDefault(value);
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
      let tmp5 = metroImportDefault(value);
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
});
let result = size.fileFinishedImporting("modules/frames/FramesStore.tsx");

export default framesStoreClass;
