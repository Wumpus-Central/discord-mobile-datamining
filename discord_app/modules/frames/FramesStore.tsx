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

function reconcileAudioBackgroundTimer(surface) {
  set = surface;
  let tmp3 = surface.surface.type !== audible(5581).EmbeddedSurfaceType.DEMO;
  if (tmp3) {
    tmp3 = set.surface.type !== tmp(5581).EmbeddedSurfaceType.OVERLAY;
  }
  if (tmp3) {
    tmp3 = id4(5583)(set.applicationId);
  }
  if (tmp3) {
    audible = set.data.audible;
    if (audible !== set.data.audioRunsInBackground) {
      value = map2.get(set.id);
      let target;
      if (value != null) {
        target = value.target;
      }
      if (target !== audible) {
        const id3 = set.id;
        const value4 = map2.get(id3);
        if (null != value4) {
          const _clearTimeout = clearTimeout;
          clearTimeout(value4.timer);
          map2.delete(id3);
        }
        id4 = set.id;
        const _setTimeout = setTimeout;
        set = map2.set;
        const obj4 = {
          target: audible,
          timer: setTimeout(
            () => {
              map2.delete(id4);
              const tmp3 = React3(map.get(id4));
              let tmp4 = null != tmp3;
              if (tmp4) {
                tmp4 = tmp3.data.audible === audible;
              }
              if (tmp4) {
                tmp4 = tmp3.data.audioRunsInBackground !== audible;
              }
              if (tmp4) {
                const obj2 = {};
                const merged = Object.assign(tmp3);
                const obj3 = {};
                const merged1 = Object.assign(tmp3.data);
                obj3.audioRunsInBackground = audible;
                obj2.data = obj3;
                const result = map.set(id4, obj2);
                framesStoreClass.emitChange();
              }
            },
            audible ? closure_5 : closure_4,
          ),
        };
        let result = set(id4, obj4);
      }
    } else {
      const id2 = set.id;
      const value5 = map2.get(id2);
      if (null != value5) {
        const _clearTimeout3 = clearTimeout;
        clearTimeout(value5.timer);
        map2.delete(id2);
      }
    }
  } else {
    const id = set.id;
    const value6 = map2.get(id);
    if (null != value6) {
      const _clearTimeout2 = clearTimeout;
      clearTimeout(value6.timer);
      map2.delete(id);
    }
  }
  tmp = audible;
}
function computeMuted(poolVisibility, allowHiddenAudio, userMuted) {
  let tmp = "hidden" === poolVisibility;
  if (tmp) {
    tmp = !allowHiddenAudio;
  }
  if (!tmp) {
    tmp = userMuted;
  }
  if (!tmp) {
    tmp = muted;
  }
  return tmp;
}
function findFrameByIframeId(iframeId) {
  const values = map.values();
  for (const item10009 of values) {
    if (refs(item10009)) {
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
  AUDIO_BACKGROUND_SILENCE_GRACE_MS: closure_4,
  AUDIO_BACKGROUND_START_DELAY_MS: hasOwnProperty,
  FRAME_HOST_STATE_MAX_AGE_MS: closure_6,
  FrameIntent: metroImportDefault,
  FrameLayoutModes: closure_8,
  getFrameIntentForSurface: closure_9,
  isLaunched: closure_10,
  makeFrameId: closure_11,
} = FramesConstants);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const NOOP_TRUE = Constants.NOOP_TRUE;
const map = new Map();
let closure_15 = { audible: false };
let frameId = null;
const map1 = new Map();
let muted = false;
const map2 = new Map();
const Store = initializeDefault.Store;
class FramesStoreClass extends Store {}
const prototype = FramesStoreClass.prototype;
prototype["isPageLoaded"] = function isPageLoaded(frameId, iframeId) {
  value = map.get(frameId);
  let pageLoaded = refs(value);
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
  let tmp2 = refs(value);
  if (tmp2) {
    tmp2 = "unpooled" !== value.data.poolVisibility;
  }
  return tmp2;
};
prototype["isFrameVisible"] = function isFrameVisible(id) {
  value = map.get(id);
  const tmp2 = refs(value);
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
  return map.get(closure_1_11(arg0, arg1));
};
prototype["getFramesForSurface"] = function getFramesForSurface(arg0) {
  closure_0 = arg0;
  return Array.from(map.values()).filter(
    (applicationId) => closure_2_11(applicationId.applicationId, closure_0) === applicationId.id,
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
    value = map2.get(frameId);
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value.timer);
      map2.delete(frameId);
    }
    const obj2 = {
      id: frameId,
      applicationId,
      intent: React6(surface),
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
    obj2.hostWindowKey = hostWindowKey;
    obj2.launch = launch;
    obj2.invite = invite;
    obj2.launchRequestId = launchRequestId;
    const result = map.set(frameId, obj2);
    const tmp = React6(surface);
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
          ({ id, intent, surface } = value);
          const value3 = map2.get(frameId);
          if (null != value3) {
            const _clearTimeout = clearTimeout;
            clearTimeout(value3.timer);
            map2.delete(frameId);
          }
          const obj2 = {
            id,
            applicationId,
            intent,
            surface,
            launchRequestId: value.launchRequestId,
            state: "launched",
            data: null,
          };
          const obj3 = {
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
            audioRunsInBackground: false,
            pictureInPictureInteractive: false,
            poolVisibility: "unpooled",
            allowHiddenAudio: false,
            muted: null,
            userMuted: false,
          };
          const _Date = Date;
          obj3.connectedSince = Date.now();
          obj3.layoutMode = constants2.FOCUSED;
          obj3.activityPanelMode = ActivityPanelModes.PANEL;
          obj3.proxyTicket = proxyTicket;
          const value4 = map1.get(applicationId);
          let tmp16 = null != value4;
          if (tmp16) {
            const _Date2 = Date;
            tmp16 = Date.now() - value4 < timestampProducer;
          }
          obj3.proxyTicketForRefresh = tmp16;
          obj3.muted = muted;
          const merged = Object.assign(closure_15);
          obj3.iframeId = null;
          obj3.pageLoaded = false;
          if (hostWindowKey == null) {
            hostWindowKey = null;
          }
          obj3.hostWindowKey = hostWindowKey;
          obj3.launch = launch;
          obj3.invite = invite;
          obj2.data = obj3;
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
    const value2 = map2.get(frameId);
    if (null != value2) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value2.timer);
      map2.delete(frameId);
    }
    map.delete(frameId);
    if (frameId === frameId) {
      frameId = null;
    }
  },
  FRAME_STOP: function handleFrameStop(frameId) {
    frameId = frameId.frameId;
    value = map2.get(frameId);
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value.timer);
      map2.delete(frameId);
    }
    map.delete(frameId);
    if (frameId === frameId) {
      frameId = null;
    }
    if (!arr.some(refs)) {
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
      let tmp5 = refs(value);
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
      let tmp5 = refs(value);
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
      let tmp4 = refs(value);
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
      let tmp5 = refs(value);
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
      let tmp5 = refs(value);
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
      let tmp6 = refs(value);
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
      let tmp6 = refs(value);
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
              tmp14 = Date.now() - value2 < timestampProducer;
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
    ({ frameId, poolVisibility, allowHiddenAudio } = arg0);
    if (allowHiddenAudio === undefined) {
      allowHiddenAudio = false;
    }
    let userMuted = "hidden" === poolVisibility;
    let tmp = userMuted;
    if (userMuted) {
      tmp = allowHiddenAudio;
    }
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = refs(value);
      if (tmp5) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const data = value.data;
          const obj3 = {};
          const merged1 = Object.assign(data);
          obj3.poolVisibility = poolVisibility;
          obj3.allowHiddenAudio = tmp;
          if (userMuted) {
            userMuted = !tmp;
          }
          if (!userMuted) {
            userMuted = data.userMuted;
          }
          if (!userMuted) {
            userMuted = muted;
          }
          obj3.muted = userMuted;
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
  FRAME_SET_USER_MUTED: function handleSetUserMuted(arg0) {
    ({ frameId, muted } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp3 = refs(value);
      if (tmp3) {
        let flag2 = value.data.userMuted !== muted;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const data = value.data;
          const obj3 = {};
          const merged1 = Object.assign(data);
          obj3.userMuted = muted;
          obj3.muted = ("hidden" === data.poolVisibility && !data.allowHiddenAudio) || muted || muted;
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
        if (refs(nextResult)) {
          let obj = {};
          let merged = Object.assign(nextResult);
          let obj2 = {};
          let merged1 = Object.assign(tmp4.data);
          obj2.muted = computeMuted(tmp4.data.poolVisibility, tmp4.data.allowHiddenAudio, tmp4.data.userMuted);
          obj.data = obj2;
          let result = map.set(tmp4.id, obj);
        }
        continue;
      }
    }
  },
  EMBEDDED_APP_SHIM_STATE_UPDATE: function handleEmbeddedAppShimStateUpdate(state) {
    state = state.state;
    const tmp = findFrameByIframeId(state.iframeId);
    let flag = false;
    if (null != tmp) {
      const id = tmp.id;
      let flag2 = false;
      if (null != id) {
        value = map.get(id);
        let tmp5 = refs(value);
        if (tmp5) {
          let flag3 = tmp2(value.data);
          if (flag3) {
            const obj2 = {};
            const fn = (data) => {
              const obj = {};
              const merged = Object.assign(data);
              obj.audible = state.audible;
              return obj;
            };
            let merged = Object.assign(value);
            obj2.data = fn(value.data);
            const result = map.set(id, obj2);
            flag3 = true;
          }
          tmp5 = flag3;
        }
        flag2 = tmp5;
      }
      const tmp12 = React3(map.get(tmp.id));
      flag = flag2;
      if (null != tmp12) {
        reconcileAudioBackgroundTimer(tmp12);
        flag = flag2;
      }
    }
    return flag;
  },
  EMBEDDED_APP_SHIM_DISCONNECT: function handleEmbeddedAppShimDisconnect(iframeId) {
    const tmp = findFrameByIframeId(iframeId.iframeId);
    let flag = false;
    if (null != tmp) {
      const id = tmp.id;
      let flag2 = false;
      if (null != id) {
        value = map.get(id);
        let tmp5 = refs(value);
        if (tmp5) {
          let flag3 = tmp2(value.data);
          if (flag3) {
            const obj2 = {};
            const fn = (data) => {
              const merged = Object.assign(data);
              const merged1 = Object.assign(closure_1_15);
              return {};
            };
            let merged = Object.assign(value);
            obj2.data = fn(value.data);
            const result = map.set(id, obj2);
            flag3 = true;
          }
          tmp5 = flag3;
        }
        flag2 = tmp5;
      }
      const tmp12 = React3(map.get(tmp.id));
      flag = flag2;
      if (null != tmp12) {
        reconcileAudioBackgroundTimer(tmp12);
        flag = flag2;
      }
    }
    return flag;
  },
  FRAME_PAGE_LOADED: function handleFramePageLoaded(arg0) {
    ({ frameId, demoStatus } = arg0);
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = refs(value);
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
      let tmp3 = refs(value);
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
          const merged2 = Object.assign(closure_15);
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp3 = flag2;
      }
      flag = tmp3;
    }
    if (flag) {
      const tmp15 = React3(map.get(frameId));
      if (null != tmp15) {
        reconcileAudioBackgroundTimer(tmp15);
      }
    }
    return flag;
  },
  FRAME_IFRAME_UNMOUNT: function handleFrameIframeUnmount(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp4 = refs(value);
      if (tmp4) {
        let flag2 = value.data.iframeId === tmp;
        if (flag2) {
          const obj2 = {};
          const merged = Object.assign(value);
          const obj3 = {};
          const merged1 = Object.assign(value.data);
          obj3.iframeId = null;
          obj3.pictureInPictureInteractive = false;
          const merged2 = Object.assign(closure_15);
          obj2.data = obj3;
          const result = map.set(frameId, obj2);
          flag2 = true;
        }
        tmp4 = flag2;
      }
      flag = tmp4;
    }
    if (flag) {
      const tmp16 = React3(map.get(frameId));
      if (null != tmp16) {
        reconcileAudioBackgroundTimer(tmp16);
      }
    }
    return flag;
  },
  FRAME_HOST_WINDOW_MOUNT: function handleFrameHostWindowMount(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      value = map.get(frameId);
      let tmp5 = refs(value);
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
      let tmp4 = refs(value);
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
      let tmp5 = refs(value);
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
