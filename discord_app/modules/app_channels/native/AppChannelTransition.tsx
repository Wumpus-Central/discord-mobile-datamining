// discord_app/modules/app_channels/native/AppChannelTransition.tsx
import useWindowDimensionsDefault from "../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../safe_area/useSafeAreaInsets.native.tsx";
import conjureAppPictureInPictureLayout from "../../conjure/background_frames/native/conjureAppPictureInPictureLayout.tsx";
import pip_usePIPAvoidanceSpecsDefault from "../../activities/panel/native/pip/usePIPAvoidanceSpecs.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import FramesStore from "../../frames/FramesStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";

const require = globalThis.__r;

require = fn;
function notifyOriginListeners(id, arg1) {
  value = map1.get(id);
  if (null != value) {
    for (const item10010 of value) {
      let item10010Result = item10010(arg1);
      continue;
    }
  }
}
function clearAppChannelTransitionOrigin(id) {
  if (map.has(id)) {
    map.delete(id);
    notifyOriginListeners(id, null);
  }
}
function arePipLayoutMetasEqual(width, width2) {
  let tmp = width === width2;
  if (!tmp) {
    tmp =
      null != width &&
      null != width2 &&
      width.width === width2.width &&
      width.height === width2.height &&
      width.stackOffset === width2.stackOffset;
    const tmp3 =
      null != width &&
      null != width2 &&
      width.width === width2.width &&
      width.height === width2.height &&
      width.stackOffset === width2.stackOffset;
  }
  return tmp;
}
const ChannelTypes = fn(1071).ChannelTypes;
const FramesConstants = fn(5580);
({ asLaunched: metroImportDefault, getPipOrientationLockStateForFrame: closure_8 } = FramesConstants);
const jsx = fn(21).jsx;
let map = new Map();
const map1 = new Map();
const map2 = new Map();
let items = [
  {
    code: "(function computeAppChannelZoomStart_AppChannelTransitionTsx1(origin,cardSize,windowHeight){let[FALLBACK_CENTERED_START_SCALE,MIN_PIP_START_SCALE,MAX_PIP_START_SCALE]=this.__closure;const cardWidth=Math.max(1,cardSize.width);const cardHeight=Math.max(1,cardSize.height);const rect=origin==null?null:'rect'in origin?origin.rect:origin;if(rect==null||rect.width<=0||rect.height<=0){return{translateX:0,translateY:0,scale:FALLBACK_CENTERED_START_SCALE,scaleY:FALLBACK_CENTERED_START_SCALE,isPip:false};}const cardCenterX=cardWidth/2;const cardCenterY=cardHeight/2;const maxY=Math.max(cardHeight,windowHeight);const originCenterX=Math.max(0,Math.min(cardWidth,rect.x+rect.width/2));const originCenterY=Math.max(0,Math.min(maxY,rect.y+rect.height/2));const widthRatio=rect.width/cardWidth;const heightRatio=rect.height/cardHeight;const scale=Math.max(MIN_PIP_START_SCALE,Math.min(MAX_PIP_START_SCALE,widthRatio));const pipAspectRatio=scale>0?heightRatio/scale:1;const scaleY=pipAspectRatio>=0.8&&pipAspectRatio<=1.25?Math.max(MIN_PIP_START_SCALE,Math.min(MAX_PIP_START_SCALE,heightRatio)):scale;return{translateX:originCenterX-cardCenterX,translateY:originCenterY-cardCenterY,scale:scale,scaleY:scaleY,isPip:true};})",
  },
  0.88,
  0.15,
  0.85,
];
let closure_129_0;
let closure_129_1;
let closure_129_2;
[tmp6, tmp7, tmp8, tmp9] = items;
function computeAppChannelZoomStart(rect, width, arg2) {
  const bound = Math.max(1, width.width);
  const bound1 = Math.max(1, width.height);
  let tmp3 = null;
  if (null != rect) {
    if ("rect" in rect) {
      rect = rect.rect;
    }
    tmp3 = rect;
  }
  if (null != tmp3) {
    if (tmp3.width > 0) {
      if (tmp3.height > 0) {
        const _Math3 = Math;
        const _Math4 = Math;
        const _Math5 = Math;
        const bound2 = Math.max(bound1, arg2);
        const _Math6 = Math;
        const _Math7 = Math;
        const bound3 = Math.max(0, Math.min(bound, tmp3.x + tmp3.width / 2));
        const result = tmp3.height / bound1;
        const _Math8 = Math;
        const _Math9 = Math;
        const bound4 = Math.max(0, Math.min(bound2, tmp3.y + tmp3.height / 2));
        const bound5 = Math.max(importDefault, Math.min(dependencyMap, tmp3.width / bound));
        let num = 1;
        if (bound5 > 0) {
          num = result / bound5;
        }
        const obj = {
          translateX: bound3 - bound / 2,
          translateY: bound4 - bound1 / 2,
          scale: bound5,
          scaleY: null,
          isPip: true,
        };
        let bound6 = bound5;
        if (num >= 0.8) {
          bound6 = bound5;
          if (num <= 1.25) {
            const _Math = Math;
            const _Math2 = Math;
            bound6 = Math.max(importDefault, Math.min(dependencyMap, result));
          }
        }
        obj.scaleY = bound6;
        return obj;
      }
    }
  }
  return { translateX: 0, translateY: 0, scale: require, scaleY: require, isPip: false };
}
let items1 = [tmp7, tmp8, tmp9];
computeAppChannelZoomStart.__closure = items1;
computeAppChannelZoomStart.__workletHash = 14120718987751;
computeAppChannelZoomStart.__initData = tmp6;
let items2 = [
  {
    code: "(function resolveCardZoomFrame_AppChannelTransitionTsx2({progress:progress,origin:origin,pipMeta:pipMeta,pipSpecs:pipSpecs,cardSize:cardSize,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:radiusXl,radiusLg:radiusLg}){let[getPictureInPictureBounds,getStackedPosition,computeAppChannelZoomStart,interpolate,Extrapolation]=this.__closure;let activeOrigin=origin;if(activeOrigin==null&&pipMeta!=null){const size={width:pipMeta.width,height:pipMeta.height};const bounds=getPictureInPictureBounds({windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,size:size,topAvoidance:pipSpecs.top,bottomAvoidance:pipSpecs.bottom});const pos=getStackedPosition(pipMeta.stackOffset,bounds);activeOrigin={rect:{x:pos.x,y:pos.y,width:size.width,height:size.height},source:'pip'};}const start=computeAppChannelZoomStart(activeOrigin,cardSize,windowHeight);const pipCornerRadius=Math.min(64,radiusLg/Math.max(0.2,start.scale));const topRadius=interpolate(progress,[0,0.8,1],[pipCornerRadius,radiusXl,0],Extrapolation.CLAMP);const bottomRadius=interpolate(progress,[0,0.8,1],[pipCornerRadius,radiusXl,radiusXl],Extrapolation.CLAMP);return{start:start,topRadius:topRadius,bottomRadius:bottomRadius};})",
  },
  fn(12341).getPictureInPictureBounds,
  fn(12341).getStackedPosition,
  computeAppChannelZoomStart,
  fn(1662).interpolate,
  fn(1662).Extrapolation,
];
let closure_130_0;
let closure_130_1;
let closure_130_2;
let closure_130_3;
let closure_130_4;
[tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items2;
function resolveCardZoomFrame(arg0) {
  ({ progress, origin, pipMeta, pipSpecs, windowHeight, radiusXl } = arg0);
  let tmp3 = origin;
  ({ cardSize, radiusLg } = arg0);
  if (null == origin) {
    tmp3 = origin;
    if (null != pipMeta) {
      const size = { width: null, height: null };
      ({ width: obj2.width, height: obj2.height } = pipMeta);
      const obj4 = { windowWidth: tmp, windowHeight, safeArea: tmp2, size, topAvoidance: null, bottomAvoidance: null };
      ({ top: obj3.topAvoidance, bottom: obj3.bottomAvoidance } = pipSpecs);
      const obj7 = { rect: null, source: "pip" };
      const size1 = { x: null, y: null, width: null, height: null };
      ({ x: obj5.x, y: obj5.y } = importDefault(pipMeta.stackOffset, require(obj4)));
      ({ width: obj5.width, height: obj5.height } = size);
      obj7.rect = size1;
      tmp3 = obj7;
      const tmp8 = importDefault(pipMeta.stackOffset, require(obj4));
    }
  }
  const tmp4 = dependencyMap(tmp3, cardSize, windowHeight);
  const bound = Math.min(64, radiusLg / Math.max(0.2, tmp4.scale));
  const obj = { start: tmp4, topRadius: null, bottomRadius: null };
  items = [bound, radiusXl, 0];
  obj.topRadius = noop(progress, [0, 0.8, 1], items, FramesStore.CLAMP);
  const items1 = [bound, radiusXl, radiusXl];
  obj.bottomRadius = noop(progress, [0, 0.8, 1], items1, FramesStore.CLAMP);
  return obj;
}
let items3 = [tmp11, tmp12, tmp13, tmp14, tmp15];
resolveCardZoomFrame.__closure = items3;
resolveCardZoomFrame.__workletHash = 17441811778547;
resolveCardZoomFrame.__initData = tmp10;
let obj = { progress: null, enabled: false };
function setAppChannelTransitionOrigin(id, size) {
  let isFiniteResult = null != size;
  if (isFiniteResult) {
    const _Number = Number;
    isFiniteResult = Number.isFinite(size.x);
  }
  if (isFiniteResult) {
    const _Number2 = Number;
    isFiniteResult = Number.isFinite(size.y);
  }
  if (isFiniteResult) {
    const _Number3 = Number;
    isFiniteResult = Number.isFinite(size.width);
  }
  if (isFiniteResult) {
    const _Number4 = Number;
    isFiniteResult = Number.isFinite(size.height);
  }
  if (isFiniteResult) {
    isFiniteResult = size.width > 0;
  }
  if (isFiniteResult) {
    isFiniteResult = size.height > 0;
  }
  if (isFiniteResult) {
    const obj = { rect: size, source: "pip" };
    const result = map.set(id, obj);
    notifyOriginListeners(id, obj);
  }
}
function getAppChannelTransitionOriginEntry(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
}
const ReanimatedHelperTypes = fn(7610);
obj.progress = ReanimatedHelperTypes.createFakeSharedValue(1);
const redux = noop.createContext(obj);
let closure_18 = {
  code: "(function AppChannelTransitionTsx3(){let[zoomEnabled,progress]=this.__closure;return zoomEnabled?progress.get():1;})",
};
let closure_19 = {
  code: "(function AppChannelTransitionTsx4(current,previous){let[hasSettledOpenShared,scheduleOnRN,clearAppChannelTransitionOrigin,channelId]=this.__closure;if(current>=0.99){if(!hasSettledOpenShared.get()){hasSettledOpenShared.set(true);scheduleOnRN(clearAppChannelTransitionOrigin,channelId);}}else if(previous!=null&&previous>0&&current<=0){hasSettledOpenShared.set(false);scheduleOnRN(clearAppChannelTransitionOrigin,channelId);}})",
};
let closure_20 = {
  code: "(function AppChannelTransitionTsx5(){let[zoomEnabled,interpolate,progress,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1};}return{opacity:interpolate(progress.get(),[0,0.75,1],[0,0.52,1],workletClamp)};})",
};
let closure_21 = {
  code: "(function AppChannelTransitionTsx6(){let[zoomEnabled,workletRadiusXl,progress,resolveCardZoomFrame,hasSettledOpenShared,originShared,pipLayoutMetaShared,pipAvoidance,cardSizeShared,windowWidth,windowHeight,safeArea,workletRadiusLg,interpolate,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1,borderTopLeftRadius:0,borderTopRightRadius:0,borderBottomLeftRadius:workletRadiusXl,borderBottomRightRadius:workletRadiusXl,transform:[{translateX:0},{translateY:0},{scaleX:1},{scaleY:1}]};}const p=Math.max(0,Math.min(1,progress.get()));const{start:start,topRadius:topRadius,bottomRadius:bottomRadius}=resolveCardZoomFrame({progress:p,origin:hasSettledOpenShared.get()?null:originShared.get(),pipMeta:pipLayoutMetaShared.get(),pipSpecs:pipAvoidance.get(),cardSize:cardSizeShared.get(),windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:workletRadiusXl,radiusLg:workletRadiusLg});const invP=1-p;return{opacity:start.isPip?1:interpolate(p,[0.04,0.26],[0,1],workletClamp),borderTopLeftRadius:topRadius,borderTopRightRadius:topRadius,borderBottomLeftRadius:bottomRadius,borderBottomRightRadius:bottomRadius,transform:[{translateX:start.translateX*invP},{translateY:start.translateY*invP},{scaleX:start.scale+(1-start.scale)*p},{scaleY:start.scaleY+(1-start.scaleY)*p}]};})",
};
let closure_22 = {
  code: "(function AppChannelTransitionTsx7(){let[zoomEnabled,workletRadiusXl,FULL_BLEED_BORDER_WIDTH,progress,resolveCardZoomFrame,hasSettledOpenShared,originShared,pipLayoutMetaShared,pipAvoidance,cardSizeShared,windowWidth,windowHeight,safeArea,workletRadiusLg]=this.__closure;if(!zoomEnabled){return{borderTopLeftRadius:0,borderTopRightRadius:0,borderBottomLeftRadius:workletRadiusXl-FULL_BLEED_BORDER_WIDTH,borderBottomRightRadius:workletRadiusXl-FULL_BLEED_BORDER_WIDTH};}const p=Math.max(0,Math.min(1,progress.get()));const{topRadius:topRadius,bottomRadius:bottomRadius}=resolveCardZoomFrame({progress:p,origin:hasSettledOpenShared.get()?null:originShared.get(),pipMeta:pipLayoutMetaShared.get(),pipSpecs:pipAvoidance.get(),cardSize:cardSizeShared.get(),windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:workletRadiusXl,radiusLg:workletRadiusLg});const innerTopRadius=Math.max(0,topRadius-FULL_BLEED_BORDER_WIDTH);const innerBottomRadius=Math.max(0,bottomRadius-FULL_BLEED_BORDER_WIDTH);return{borderTopLeftRadius:innerTopRadius,borderTopRightRadius:innerTopRadius,borderBottomLeftRadius:innerBottomRadius,borderBottomRightRadius:innerBottomRadius};})",
};
let closure_23 = {
  code: "(function AppChannelTransitionTsx8(){let[zoomEnabled,progress,interpolate,workletClamp,BOTTOM_BAR_TRANSLATE_Y]=this.__closure;if(!zoomEnabled){return{opacity:1,transform:[{translateY:0}]};}const p=Math.max(0,Math.min(1,progress.get()));return{opacity:interpolate(p,[0.45,1],[0,1],workletClamp),transform:[{translateY:interpolate(p,[0.45,1],[BOTTOM_BAR_TRANSLATE_Y,0],workletClamp)}]};})",
};
let closure_24 = {
  code: "(function AppChannelTransitionTsx9(){let[zoomEnabled,progress,interpolate,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1};}const p=Math.max(0,Math.min(1,progress.get()));return{opacity:interpolate(p,[0.6,1],[0,1],workletClamp)};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelTransition.tsx");

export const APP_CHANNEL_ZOOM_OPEN_CONFIG = {
  mass: 1,
  stiffness: 340,
  damping: 34,
  overshootClamping: true,
  energyThreshold: 0.0001,
};
export const APP_CHANNEL_ZOOM_CLOSE_CONFIG = {
  mass: 1,
  stiffness: 420,
  damping: 38,
  overshootClamping: true,
  energyThreshold: 0.0001,
};
export { setAppChannelTransitionOrigin };
export function captureAppChannelPipOrigin(id) {
  value = map2.get(id);
  let tmp2 = null;
  if (null != value) {
    const size = value();
    let isFiniteResult = null != size;
    if (isFiniteResult) {
      const _Number = Number;
      isFiniteResult = Number.isFinite(size.x);
    }
    if (isFiniteResult) {
      const _Number2 = Number;
      isFiniteResult = Number.isFinite(size.y);
    }
    if (isFiniteResult) {
      const _Number3 = Number;
      isFiniteResult = Number.isFinite(size.width);
    }
    if (isFiniteResult) {
      const _Number4 = Number;
      isFiniteResult = Number.isFinite(size.height);
    }
    if (isFiniteResult) {
      isFiniteResult = size.width > 0;
    }
    if (isFiniteResult) {
      isFiniteResult = size.height > 0;
    }
    let tmp8 = null;
    if (isFiniteResult) {
      tmp8 = size;
    }
    tmp2 = tmp8;
  }
  let flag = null != tmp2;
  if (flag) {
    let isFiniteResult1 = null != tmp2;
    if (isFiniteResult1) {
      const _Number5 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.x);
    }
    if (isFiniteResult1) {
      const _Number6 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.y);
    }
    if (isFiniteResult1) {
      const _Number7 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.width);
    }
    if (isFiniteResult1) {
      const _Number8 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.height);
    }
    if (isFiniteResult1) {
      isFiniteResult1 = tmp2.width > 0;
    }
    if (isFiniteResult1) {
      isFiniteResult1 = tmp2.height > 0;
    }
    flag = true;
    if (isFiniteResult1) {
      const obj = { rect: tmp2, source: "pip" };
      const result = map.set(id, obj);
      notifyOriginListeners(id, obj);
      flag = true;
    }
  }
  return flag;
}
export { getAppChannelTransitionOriginEntry };
export function clearAllAppChannelTransitionOrigins() {
  map.clear();
  map2.clear();
  const arr = Array.from(map.keys());
  while (tmp4 !== undefined) {
    let tmp7 = notifyOriginListeners(tmp5, null);
    continue;
  }
  tmp4 = Array.from(map.keys())[Symbol.iterator]();
}
export function registerAppChannelPipRect(arg0, getLiveRect) {
  const result = map2.set(arg0, getLiveRect);
}
export function unregisterAppChannelPipRect(c14, getLiveRect) {
  let tmp = null != getLiveRect;
  if (tmp) {
    tmp = map2.get(c14) !== getLiveRect;
  }
  if (!tmp) {
    map2.delete(c14);
  }
}
export function useIsAppChannelPipZoom(channelId, showCreateThread) {
  _require = channelId;
  importDefault = showCreateThread;
  isDMAppChannelOpen = require("conjureDMAppChannel").useIsDMAppChannelOpen(channelId);
  items = [channelId];
  let syncExternalStore = stateFromStores.useSyncExternalStore(
    stateFromStores.useCallback((arg0) => {
      if (null != closure_0) {
        closure_0 = tmp;
        closure_1 = arg0;
        value = map1.get(tmp);
        if (null == value) {
          const _Set = Set;
          set = new Set();
          const result = map1.set(tmp, set);
          value = set;
        }
        value.add(arg0);
        let fn = () => {
          value = map.get(closure_0);
          if (null != value) {
            value.delete(fn);
            if (0 === value.size) {
              map.delete(closure_0);
            }
          }
        };
      } else {
        fn = () => {};
      }
      return fn;
    }, items),
    () => {
      let hasItem = null != closure_0;
      if (hasItem) {
        hasItem = map.has(tmp);
      }
      return hasItem;
    },
    () => false,
  );
  const obj = require("conjureDMAppChannel");
  const items1 = [ChannelStore];
  const items2 = [channelId, showCreateThread, isDMAppChannelOpen];
  stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => {
      if (null != closure_0) {
        if (true !== closure_1) {
          const channel = ChannelStore.getChannel(tmp);
          let tmp5 = null != channel;
          if (tmp5) {
            let tmp7 = channel.type === ChannelTypes.GUILD_APP;
            if (!tmp7) {
              tmp7 = channel.type === tmp6.DM && isDMAppChannelOpen;
              const tmp8 = channel.type === tmp6.DM && isDMAppChannelOpen;
            }
            tmp5 = tmp7;
          }
          return tmp5;
        }
      }
      return false;
    },
    items2,
  );
  let obj2 = require("initialize");
  const items3 = [stateFromStores, channelId];
  if (stateFromStores) {
    if (!syncExternalStore) {
      syncExternalStore = obj3.useStateFromStores(
        require("conjureAppPictureInPictureFrames").FLOATING_APP_STORES,
        () => {
          let tmp = !stateFromStores;
          if (stateFromStores) {
            tmp = null == closure_0;
          }
          let tmp4 = !tmp;
          if (!tmp) {
            tmp4 = (function hasFloatableAppFrameForChannel(arg0) {
              allFrames = allFrames.getAllFrames();
              for (const item10009 of allFrames) {
                if (showCreateThread(isDMAppChannelOpen[6])(item10009.surface) === arg0) {
                  let obj2 = channelId(isDMAppChannelOpen[7]);
                  if (obj2.canFloat(item10009)) {
                    obj.return();
                    let flag = true;
                    return true;
                  }
                }
                continue;
              }
              return false;
            })(closure_0);
          }
          return tmp4;
        },
        items3,
      );
    }
    stateFromStores = syncExternalStore;
  }
  if (stateFromStores) {
    stateFromStores = !require("useChannelRoleSubscriptionStatus")(channelId).needSubscriptionToAccess;
  }
  return stateFromStores;
}
export { computeAppChannelZoomStart };
export function AppChannelTransitionProvider(children) {
  const progress = children.progress;
  const enabled = children.enabled;
  items = [progress, enabled];
  return (
    <redux.Provider value={noop.useMemo(() => ({ progress, enabled }), items)}>{children.children}</redux.Provider>
  );
}
export function useAppChannelZoomTransitionStyles(id, arg1, frame) {
  _require = id;
  let enabled = arg1;
  importDefault = frame;
  const context = noop.useContext(closure_16);
  const progress = context.progress;
  if (arg1) {
    enabled = context.enabled;
  }
  dependencyMap = enabled;
  let size = useWindowDimensionsDefault();
  const width = size.width;
  noop = width;
  const height = size.height;
  c4 = height;
  const tmp4 = useSafeAreaInsetsDefault();
  const tmp5 = pip_usePIPAvoidanceSpecsDefault(tmp4);
  items = [enabled, frame, width];
  const stateFromStores = require("initialize").useStateFromStores(
    require("conjureAppPictureInPictureFrames").FLOATING_APP_STORES,
    () => {
      if (_undefined3) {
        if (null != set) {
          let frame = _undefined5.getFrame(tmp.id);
          if (frame == null) {
            frame = tmp;
          }
          if (obj.canFloat(frame)) {
            const tmp7 = _undefined8(frame);
            const pictureInPictureSize = _undefined(_undefined3[11]).getPictureInPictureSize(c3, _undefined9(tmp7));
            const tmp4Result = _undefined(_undefined3[11]);
            const conjureAppPictureInPictureFrameIds = _undefined(
              _undefined3[7],
            ).getConjureAppPictureInPictureFrameIds();
            const found = conjureAppPictureInPictureFrameIds.filter((item) => item !== set.id);
            const _Set = Set;
            const _Math = Math;
            set = new Set(found.slice(Math.max(0, found.length - (_undefined(_undefined3[7]).MAX_FLOATING_APPS - 1))));
            const allFrames = _undefined5.getAllFrames();
            const mapped = allFrames.map((id) => id.id);
            const found1 = mapped.filter((item) => {
              let hasItem = item === set.id;
              if (!hasItem) {
                hasItem = set.has(item);
              }
              return hasItem;
            });
            const index = found1.indexOf(tmp.id);
            if (-1 === index) {
              return null;
            } else {
              const mapped1 = found1.map((item) => {
                if (item !== set.id) {
                  frame = FramesStore.getFrame(item);
                }
                const tmpResult = metroImportDefault(frame);
                return conjureAppPictureInPictureLayout.getPictureInPictureSize(c3, React5(tmpResult)).height;
              });
              const size = { width: null, height: null, stackOffset: null };
              ({ width: obj5.width, height: obj5.height } = pictureInPictureSize);
              let num4 = _undefined(_undefined3[11]).getStackOffsets(mapped1)[index];
              if (num4 == null) {
                num4 = 0;
              }
              size.stackOffset = num4;
              return size;
            }
            const tmp4Result3 = _undefined(_undefined3[7]);
          } else {
            return null;
          }
          obj = _undefined(_undefined3[7]);
        }
      }
      return null;
    },
    items,
    arePipLayoutMetasEqual,
  );
  c5 = stateFromStores;
  let obj2 = require("initialize");
  let tmp8 = null;
  if (enabled) {
    value = map.get(id);
    if (value == null) {
      value = null;
    }
    tmp8 = value;
  }
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(tmp8);
  c6 = sharedValue;
  let obj3 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01662__.js").useSharedValue(stateFromStores);
  c7 = sharedValue1;
  const tmp6Result = require("../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../_runtime/metro/01662__.js").useSharedValue(progress.get() >= 0.99);
  const tmp6Result9 = require("../../../../_runtime/metro/01662__.js");
  const size1 = { width: Math.max(1, width), height: Math.max(1, height - 84) };
  const sharedValue3 = require("../../../../_runtime/metro/01662__.js").useSharedValue(size1);
  c8 = sharedValue3;
  let items1 = [id, enabled, sharedValue];
  const effect = obj.useEffect(() => {
    if (c2) {
      value = map.get(c0);
      if (value == null) {
        value = null;
      }
      let result = _undefined7.set(value);
      const fn = (arg0) => {
        const result = _undefined7.set(arg0);
      };
      closure_0 = c0;
      let value2 = map1.get(c0);
      if (null == value2) {
        const _Set = Set;
        set = new Set();
        const result1 = map1.set(c0, set);
        value2 = set;
      }
      value2.add(fn);
      return () => {
        value = map.get(closure_0);
        if (null != value) {
          value.delete(fn);
          if (0 === value.size) {
            map.delete(closure_0);
          }
        }
      };
    }
  }, items1);
  let items2 = [stateFromStores, sharedValue1];
  const effect1 = obj.useEffect(() => {
    const result = _undefined8.set(c5);
  }, items2);
  const items3 = [width, height, sharedValue3];
  const effect2 = obj.useEffect(() => {
    const size = { width: Math.max(1, c3), height: Math.max(1, c4 - 84) };
    const result = _undefined9.set(size);
  }, items3);
  const tmp6Result10 = require("../../../../_runtime/metro/01662__.js");
  const items4 = [closure_18, enabled, progress];
  _require = undefined;
  importDefault = undefined;
  [tmp18, tmp19, tmp20] = items4;
  class AppChannelTransitionTsx3 {
    constructor() {
      num = 1;
      if (closure_0) {
        tmp = closure_1;
        num = closure_1.get();
      }
      return num;
    }
  }
  const items5 = [tmp19, tmp20];
  AppChannelTransitionTsx3.__closure = items5;
  AppChannelTransitionTsx3.__workletHash = 16843403146934;
  AppChannelTransitionTsx3.__initData = tmp18;
  const items6 = [closure_19, sharedValue2, require("../../../../_runtime/metro/01715__.js").scheduleOnRN, c14, id];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp21, tmp22, tmp23, tmp24, tmp25] = items6;
  class AppChannelTransitionTsx4 {
    constructor(arg0, arg1) {
      if (id >= 0.99) {
        obj = closure_0;
        if (!closure_0.get()) {
          flag2 = true;
          result = obj.set(true);
          tmp11 = closure_1;
          tmp12 = closure_2;
          tmp13 = closure_3;
          tmp14 = closure_1(closure_2, closure_3);
        }
      } else {
        tmp = arg1;
        tmp2 = null;
        tmp3 = null != arg1;
        if (tmp3) {
          num = 0;
          tmp3 = arg1 > 0;
        }
        if (tmp3) {
          num2 = 0;
          tmp3 = id <= 0;
        }
        if (tmp3) {
          tmp4 = closure_0;
          flag = false;
          result1 = closure_0.set(false);
          tmp6 = closure_1;
          tmp7 = closure_2;
          tmp8 = closure_3;
          tmp9 = closure_1(closure_2, closure_3);
        }
      }
      return;
    }
  }
  const items7 = [tmp22, tmp23, tmp24, tmp25];
  AppChannelTransitionTsx4.__closure = items7;
  AppChannelTransitionTsx4.__workletHash = 8906720142414;
  AppChannelTransitionTsx4.__initData = tmp21;
  const animatedReaction = require("../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    AppChannelTransitionTsx3,
    AppChannelTransitionTsx4,
  );
  const items8 = [sharedValue3];
  const callback = obj.useCallback((nativeEvent) => {
    ({ width, height } = nativeEvent.nativeEvent.layout);
    if (tmp) {
      const size = { width, height };
      const result = _undefined9.set(size);
    }
    tmp = width > 0 && height > 0;
  }, items8);
  const CLAMP = tmp6(1662).Extrapolation.CLAMP;
  const xl = tmp2(575).radii.xl;
  const lg = tmp2(575).radii.lg;
  const tmp6Result11 = require("../../../../_runtime/metro/01662__.js");
  const items9 = [closure_20, enabled, require("../../../../_runtime/metro/01662__.js").interpolate, progress, CLAMP];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32] = items9;
  class AppChannelTransitionTsx5 {
    constructor() {
      if (closure_0) {
        obj1 = { opacity: null };
        tmp = closure_1;
        tmp2 = closure_2;
        tmp3 = closure_3;
        obj1.opacity = closure_1(closure_2.get(), [0, 0.75, 1], [0, 0.52, 1], closure_3);
        obj = obj1;
      } else {
        obj = { opacity: 1 };
      }
      return obj;
    }
  }
  const items10 = [tmp29, tmp30, tmp31, tmp32];
  AppChannelTransitionTsx5.__closure = items10;
  AppChannelTransitionTsx5.__workletHash = 7458362179685;
  AppChannelTransitionTsx5.__initData = tmp28;
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(AppChannelTransitionTsx5);
  const tmp6Result12 = require("../../../../_runtime/metro/01662__.js");
  const items11 = [
    closure_21,
    enabled,
    xl,
    progress,
    resolveCardZoomFrame,
    sharedValue2,
    sharedValue,
    sharedValue1,
    tmp5,
    sharedValue3,
    width,
    height,
    tmp4,
    lg,
    require("../../../../_runtime/metro/01662__.js").interpolate,
    CLAMP,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  map = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] =
    items11;
  class AppChannelTransitionTsx6 {
    constructor() {
      if (closure_0) {
        tmp2 = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp3 = closure_2;
        num = 1;
        num2 = 0;
        bound = Math.max(0, Math.min(1, closure_2.get()));
        obj1 = {
          progress: null,
          origin: null,
          pipMeta: null,
          pipSpecs: null,
          cardSize: null,
          windowWidth: null,
          windowHeight: null,
          safeArea: null,
          radiusXl: null,
          radiusLg: null,
        };
        obj1.progress = bound;
        tmp6 = closure_4;
        tmp5 = closure_3;
        value = null;
        if (!closure_4.get()) {
          tmp8 = closure_5;
          value = closure_5.get();
        }
        obj1.origin = value;
        tmp9 = closure_6;
        obj1.pipMeta = closure_6.get();
        tmp10 = closure_7;
        obj1.pipSpecs = closure_7.get();
        tmp11 = closure_8;
        obj1.cardSize = closure_8.get();
        tmp12 = closure_9;
        obj1.windowWidth = closure_9;
        tmp13 = closure_10;
        obj1.windowHeight = closure_10;
        tmp14 = closure_11;
        obj1.safeArea = closure_11;
        tmp15 = closure_1;
        obj1.radiusXl = closure_1;
        tmp16 = closure_12;
        obj1.radiusLg = closure_12;
        tmp5Result = tmp5(obj1);
        ({ start, topRadius, bottomRadius } = tmp5Result);
        diff = 1 - bound;
        num3 = 1;
        if (!start.isPip) {
          tmp19 = closure_13;
          tmp20 = closure_14;
          tmp21 = bound;
          num3 = closure_13(bound, [0.04, 0.26], [0, 1], closure_14);
        }
        obj8 = {
          opacity: null,
          borderTopLeftRadius: null,
          borderTopRightRadius: null,
          borderBottomLeftRadius: null,
          borderBottomRightRadius: null,
          transform: null,
        };
        obj8.opacity = num3;
        obj8.borderTopLeftRadius = topRadius;
        obj8.borderTopRightRadius = topRadius;
        obj8.borderBottomLeftRadius = bottomRadius;
        obj8.borderBottomRightRadius = bottomRadius;
        obj9 = { translateX: null };
        obj9.translateX = start.translateX * diff;
        items = [, , ,];
        items[0] = obj9;
        obj10 = { translateY: null };
        obj10.translateY = start.translateY * diff;
        items[1] = obj10;
        obj11 = { scaleX: null };
        obj11.scaleX = start.scale + (1 - start.scale) * bound;
        items[2] = obj11;
        obj12 = { scaleY: null };
        obj12.scaleY = start.scaleY + (1 - start.scaleY) * bound;
        items[3] = obj12;
        obj8.transform = items;
        return obj8;
      } else {
        obj = {
          opacity: 1,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          borderBottomLeftRadius: null,
          borderBottomRightRadius: null,
          transform: null,
        };
        tmp = closure_1;
        obj.borderBottomLeftRadius = closure_1;
        obj.borderBottomRightRadius = closure_1;
        items1 = [, , ,];
        items1[0] = { translateX: 0 };
        items1[1] = { translateY: 0 };
        items1[2] = { scaleX: 1 };
        items1[3] = { scaleY: 1 };
        obj.transform = items1;
        return obj;
      }
    }
  }
  const items12 = [
    tmp36,
    tmp37,
    tmp38,
    tmp39,
    tmp40,
    tmp41,
    tmp42,
    tmp43,
    tmp44,
    tmp45,
    tmp46,
    tmp47,
    tmp48,
    tmp49,
    tmp50,
  ];
  AppChannelTransitionTsx6.__closure = items12;
  AppChannelTransitionTsx6.__workletHash = 16441996887236;
  AppChannelTransitionTsx6.__initData = tmp35;
  const animatedStyle1 = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(AppChannelTransitionTsx6);
  const tmp6Result13 = require("../../../../_runtime/metro/01662__.js");
  const items13 = [
    closure_22,
    enabled,
    xl,
    1,
    progress,
    resolveCardZoomFrame,
    sharedValue2,
    sharedValue,
    sharedValue1,
    tmp5,
    sharedValue3,
    width,
    height,
    tmp4,
    lg,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  map = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  [tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66] = items13;
  class AppChannelTransitionTsx7 {
    constructor() {
      if (closure_0) {
        tmp3 = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp4 = closure_3;
        num = 1;
        num2 = 0;
        obj1 = {
          progress: null,
          origin: null,
          pipMeta: null,
          pipSpecs: null,
          cardSize: null,
          windowWidth: null,
          windowHeight: null,
          safeArea: null,
          radiusXl: null,
          radiusLg: null,
        };
        obj1.progress = Math.max(0, Math.min(1, closure_3.get()));
        tmp6 = closure_5;
        tmp5 = closure_4;
        value = null;
        if (!closure_5.get()) {
          tmp8 = closure_6;
          value = closure_6.get();
        }
        obj1.origin = value;
        tmp9 = closure_7;
        obj1.pipMeta = closure_7.get();
        tmp10 = closure_8;
        obj1.pipSpecs = closure_8.get();
        tmp11 = closure_9;
        obj1.cardSize = closure_9.get();
        tmp12 = closure_10;
        obj1.windowWidth = closure_10;
        tmp13 = closure_11;
        obj1.windowHeight = closure_11;
        tmp14 = closure_12;
        obj1.safeArea = closure_12;
        tmp15 = closure_1;
        obj1.radiusXl = closure_1;
        tmp16 = closure_13;
        obj1.radiusLg = closure_13;
        tmp5Result = tmp5(obj1);
        _Math3 = Math;
        tmp18 = closure_2;
        bound = Math.max(0, tmp5Result.topRadius - closure_2);
        _Math4 = Math;
        bound1 = Math.max(0, tmp5Result.bottomRadius - closure_2);
        obj4 = {
          borderTopLeftRadius: null,
          borderTopRightRadius: null,
          borderBottomLeftRadius: null,
          borderBottomRightRadius: null,
        };
        obj4.borderTopLeftRadius = bound;
        obj4.borderTopRightRadius = bound;
        obj4.borderBottomLeftRadius = bound1;
        obj4.borderBottomRightRadius = bound1;
        return obj4;
      } else {
        obj = {
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          borderBottomLeftRadius: null,
          borderBottomRightRadius: null,
        };
        tmp = closure_1;
        tmp2 = closure_2;
        obj.borderBottomLeftRadius = closure_1 - closure_2;
        obj.borderBottomRightRadius = closure_1 - closure_2;
        return obj;
      }
    }
  }
  const items14 = [tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66];
  AppChannelTransitionTsx7.__closure = items14;
  AppChannelTransitionTsx7.__workletHash = 11184987003704;
  AppChannelTransitionTsx7.__initData = tmp52;
  const animatedStyle2 = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(AppChannelTransitionTsx7);
  const tmp6Result14 = require("../../../../_runtime/metro/01662__.js");
  const items15 = [
    closure_23,
    enabled,
    progress,
    require("../../../../_runtime/metro/01662__.js").interpolate,
    CLAMP,
    8,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp68, tmp69, tmp70, tmp71, tmp72, tmp73] = items15;
  class AppChannelTransitionTsx8 {
    constructor() {
      if (closure_0) {
        tmp = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp2 = closure_1;
        num = 1;
        num2 = 0;
        bound = Math.max(0, Math.min(1, closure_1.get()));
        obj1 = { opacity: null, transform: null };
        tmp4 = closure_2;
        tmp5 = closure_3;
        tmp6 = bound;
        tmp7 = closure_3;
        obj1.opacity = closure_2(bound, [0.45, 1], [0, 1], closure_3);
        obj4 = { translateY: null };
        tmp8 = closure_4;
        items = [,];
        items[0] = closure_4;
        items[1] = 0;
        tmp9 = bound;
        tmp10 = items;
        tmp11 = closure_3;
        obj4.translateY = closure_2(bound, [0.45, 1], items, closure_3);
        items1 = [];
        items1[0] = obj4;
        obj1.transform = items1;
        return obj1;
      } else {
        obj = { opacity: 1, transform: null };
        items2 = [];
        items2[0] = { translateY: 0 };
        obj.transform = items2;
        return obj;
      }
    }
  }
  const items16 = [tmp69, tmp70, tmp71, tmp72, tmp73];
  AppChannelTransitionTsx8.__closure = items16;
  AppChannelTransitionTsx8.__workletHash = 1535220976585;
  AppChannelTransitionTsx8.__initData = tmp68;
  const animatedStyle3 = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(AppChannelTransitionTsx8);
  const tmp6Result15 = require("../../../../_runtime/metro/01662__.js");
  const items17 = [closure_24, enabled, progress, require("../../../../_runtime/metro/01662__.js").interpolate, CLAMP];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp75, tmp76, tmp77, tmp78, tmp79] = items17;
  class AppChannelTransitionTsx9 {
    constructor() {
      if (closure_0) {
        tmp = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp2 = closure_1;
        num = 1;
        num2 = 0;
        obj = { opacity: null };
        tmp3 = closure_2;
        tmp4 = closure_3;
        obj.opacity = closure_2(Math.max(0, Math.min(1, closure_1.get())), [0.6, 1], [0, 1], closure_3);
        return obj;
      } else {
        return { opacity: 1 };
      }
    }
  }
  const items18 = [tmp76, tmp77, tmp78, tmp79];
  AppChannelTransitionTsx9.__closure = items18;
  AppChannelTransitionTsx9.__workletHash = 451949630856;
  AppChannelTransitionTsx9.__initData = tmp75;
  const tmp6Result16 = require("../../../../_runtime/metro/01662__.js");
  return {
    zoomEnabled: enabled,
    onCardLayout: callback,
    backdropStyle: animatedStyle,
    cardStyle: animatedStyle1,
    viewportStyle: animatedStyle2,
    bottomBarStyle: animatedStyle3,
    toastsStyle: require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(AppChannelTransitionTsx9),
  };
}
