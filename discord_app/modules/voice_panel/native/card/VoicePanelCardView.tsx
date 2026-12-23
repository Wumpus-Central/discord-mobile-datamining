// discord_app/modules/voice_panel/native/card/VoicePanelCardView.tsx
import applyDefault from "../../../../../_runtime/00012_apply.js";
import util from "../../../../intl/index.native.tsx";
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import Suspender from "../../../../../_runtime/05874_Suspender.js";
import VoicePanelCardDefault from "VoicePanelCard.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelRTCStore from "../../../calls/ChannelRTCStore.tsx";
import RTCConnectionStore from "../../../../stores/RTCConnectionStore.tsx";

const require = globalThis.__r;

require = fn;
function getCardKey(type) {
  return "" + type.type + "-" + type.id;
}
function renderCard(key, item, transitionState, cleanUp) {
  return jsx(VoicePanelCardDefault, { item, transitionState, cleanUp }, key);
}
function CardContentFreezer(children) {
  children = children.children;
  _require = undefined;
  importDefault = undefined;
  let animatedStyle;
  const context = noop.useContext(require("VoicePanelStateContext"));
  ({ isDockEnabled, pipHandoff } = context);
  const context1 = noop.useContext(require("VoicePanelStateContext"));
  ({ mode, dockMinimizeProgress, dockPressed, wrapperOffset } = context1);
  obj = require("VoicePanelPIPStateContext");
  const tmp6 = _slicedToArray;
  [tmp8, tmp9] = noop.useState(false);
  const tmp7 = _slicedToArray(noop.useState(false), 2);
  items = [
    closure_23,
    isDockEnabled,
    mode,
    c10,
    dockMinimizeProgress,
    require("VoicePanelSheetMorph").SHEET_MORPH_PHYSICS,
    dockPressed,
    wrapperOffset,
  ];
  _require = undefined;
  importDefault = undefined;
  animatedStyle = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items;
  class VoicePanelCardViewTsx4 {
    constructor() {
      tmp = closure_0;
      if (closure_0) {
        tmp2 = closure_1;
        tmp3 = closure_2;
        tmp = closure_1.get() === closure_2.PIP;
      }
      if (tmp) {
        tmp4 = closure_3;
        tmp5 = closure_4;
        num = 1;
        tmp = closure_3.get() >= 1 - closure_4.restDisplacementThreshold;
      }
      if (tmp) {
        tmp6 = closure_5;
        tmp = !closure_5.get();
      }
      if (tmp) {
        tmp7 = closure_6;
        tmp = !closure_6.get().gestureActive;
      }
      return tmp;
    }
  }
  const items1 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18];
  VoicePanelCardViewTsx4.__closure = items1;
  VoicePanelCardViewTsx4.__workletHash = 13976123982266;
  VoicePanelCardViewTsx4.__initData = tmp11;
  const items2 = [closure_24, require("../../../../../_runtime/metro/01715__.js").scheduleOnRN, tmp9];
  _require = undefined;
  importDefault = undefined;
  [tmp19, tmp20, tmp21] = items2;
  class VoicePanelCardViewTsx5 {
    constructor(arg0, arg1) {
      if (children !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, children);
      }
      return;
    }
  }
  const items3 = [tmp20, tmp21];
  VoicePanelCardViewTsx5.__closure = items3;
  VoicePanelCardViewTsx5.__workletHash = 5067780860290;
  VoicePanelCardViewTsx5.__initData = tmp19;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelCardViewTsx4,
    VoicePanelCardViewTsx5,
  );
  require("VoicePanelPIPCardThaw");
  if (!isDockEnabled) {
    tmp8 = obj.usePIPState().mode === VoicePanelPIPModes.IN_APP && !tmp24;
    const tmp26 = obj.usePIPState().mode === VoicePanelPIPModes.IN_APP && !tmp24;
  }
  _require = tmp8;
  const ref = noop.useRef(tmp8);
  importDefault = ref;
  animatedStyle = tmp6(obj2.useState({}), 2)[1];
  const items4 = [tmp8];
  const effect = obj2.useEffect(() => {
    if (timeout) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(() => {
        if (!ref.current) {
          tmp.current = true;
          animatedStyle({});
        }
      }, 700);
      return () => {
        clearTimeout(closure_0);
      };
    } else {
      c1.current = false;
    }
  }, items4);
  const tmp29 = tmp8 && require("useRefValue")(ref);
  const obj3 = require("../../../../../_runtime/metro/01662__.js");
  const tmp10 = c10;
  let tmp30 = tmp29;
  if (tmp29) {
    tmp30 = !isDockEnabled;
  }
  const pIPCardThaw = require("VoicePanelPIPCardThaw").usePIPCardThaw(pipHandoff.cardThaw, tmp30);
  importDefault = tmp29;
  const context2 = obj2.useContext(tmp3(tmp2[15]));
  ({
    connected,
    controlsSpecs,
    safeArea,
    contentDimensions,
    windowDimensions,
    mode: mode2,
    focused,
    wrapperOffset: wrapperOffset2,
    isDockEnabled: isDockEnabled2,
  } = context2);
  const tmpResult5 = require("VoicePanelPIPCardThaw");
  const items5 = [c8];
  const stateFromStores = require("initialize").useStateFromStores(items5, () => _undefined6.isConnected());
  const tmpResult6 = require("initialize");
  const token = require("useToken").useToken(tmp3(tmp2[18]).modules.mobile.VOICE_PANEL_GUTTER);
  const tmpResult7 = require("useToken");
  const items6 = [
    closure_22,
    controlsSpecs,
    VoicePanelControlsModes.HIDDEN,
    safeArea,
    c13,
    require("calculateVoicePanelHeaderSpecs"),
    token,
    connected,
    contentDimensions,
    windowDimensions,
    isDockEnabled2,
    mode2,
    tmp10.PIP,
    focused,
    wrapperOffset2,
    c16,
    c9,
    stateFromStores,
    require("roundToNearestPixel"),
    require("spring/spring").withSpring,
    tmp29,
    context2.pipHandoff.cardThaw.thawing,
  ];
  _require = undefined;
  importDefault = undefined;
  animatedStyle = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  VoicePanelControlsModes = undefined;
  VoicePanelPIPModes = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  c17 = undefined;
  c18 = undefined;
  c19 = undefined;
  c20 = undefined;
  [
    tmp35,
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
    tmp51,
    tmp52,
    tmp53,
    tmp54,
    tmp55,
    tmp56,
  ] = items6;
  class VoicePanelCardViewTsx3 {
    constructor() {
      obj = closure_0;
      tmp = closure_1;
      tmp2 = closure_3;
      bound = Math.max(closure_2.get().bottom, closure_3);
      tmp4 = closure_4(closure_2.get(), closure_5);
      ({ height, paddingTop } = tmp4);
      num = 1;
      num2 = 0;
      num3 = 1;
      num4 = 0;
      if (closure_6.get()) {
        obj2 = closure_7;
        tmp5 = paddingTop;
        height2 = tmp5 + closure_7.get().height + bound;
        obj3 = closure_8;
        num5 = 8;
        if (height2 - closure_8.get().height < 8) {
          height2 = obj3.get().height;
        }
        tmp6 = closure_9;
        if (closure_9) {
          num2 = 0;
          num3 = num;
          num4 = height2;
          if (closure_0.get().mode !== tmp) {
            tmp30 = closure_12;
            tmp31 = null;
            num2 = 0;
            num3 = num;
            num4 = height2;
            if (null == closure_12.get()) {
              diff = height2 - height - tmp2;
              diff1 = diff - obj.get().height - bound;
              diff2 = obj3.get().height - paddingTop - bound;
              diff3 = obj3.get().height - height;
              diff4 = diff3 - obj.get().height - bound;
              result = num;
              if (obj2.get().height > diff1) {
                result = diff1 / obj2.get().height;
              }
              tmp15 = obj2.get().height < diff2 && obj2.get().height > diff4;
              diff5 = height;
              if (tmp15) {
                num6 = 2;
                result1 = (diff2 - obj2.get().height) / 2;
                diff5 = height - (result1 - (diff4 - obj2.get().height * result) / 2) * result;
              }
              if (obj2.get().height > diff1) {
                num8 = 2;
                sum = diff5 + (height2 * result - height2) / 2;
              } else {
                num7 = 2;
                sum = diff5 + (diff1 - (obj3.get().height - paddingTop - bound)) / 2;
              }
              paddingTop = paddingTop * result;
              diff6 = sum - paddingTop;
              tmp20 = result;
              tmp21 = height2;
            }
          }
        } else {
          tmp7 = closure_10;
          tmp8 = closure_11;
          num2 = 0;
          num3 = num;
          num4 = height2;
        }
      }
      tmp22 = closure_9;
      num9 = 0;
      if (!closure_9) {
        tmp23 = closure_13;
        num9 = closure_13.get().y;
      }
      if (tmp22) {
        tmp27 = closure_14;
      } else {
        tmp24 = closure_13;
        if (!closure_13.get().gestureActive) {
          tmp25 = closure_10;
          tmp26 = closure_11;
        }
        tmp27 = closure_15;
      }
      str = "respect-motion-settings";
      if (tmp22) {
        tmp28 = closure_16;
        str = "respect-motion-settings";
        if (!closure_16) {
          str = "animate-never";
        }
      }
      size = {
        position: "relative",
        width: closure_8.get().width,
        height: closure_17(num4),
        transform: null,
        opacity: null,
      };
      obj1 = { translateY: closure_18(num2 + num9, tmp27, str) };
      items = [,];
      items[0] = obj1;
      obj7 = { scale: closure_18(num3, closure_14, str) };
      items[1] = obj7;
      size.transform = items;
      if (closure_19) {
        num = 0;
      } else {
        tmp29 = closure_20;
      }
      size.opacity = num;
      return size;
    }
  }
  const items7 = [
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
    tmp51,
    tmp52,
    tmp53,
    tmp54,
    tmp55,
    tmp56,
  ];
  VoicePanelCardViewTsx3.__closure = items7;
  VoicePanelCardViewTsx3.__workletHash = 6649058918060;
  VoicePanelCardViewTsx3.__initData = tmp35;
  animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(VoicePanelCardViewTsx3);
  const items8 = [animatedStyle, tmp29, children];
  return noop.useMemo(() => {
    obj = { style: animatedStyle, children: null };
    const obj2 = {
      freeze,
      children: (
        <timestampProducer collapsable={false} style={hasOwnProperty.absoluteFill}>
          {children}
        </timestampProducer>
      ),
    };
    obj.children = jsx(Suspender.Freeze, {
      freeze,
      children: (
        <timestampProducer collapsable={false} style={hasOwnProperty.absoluteFill}>
          {children}
        </timestampProducer>
      ),
    });
    return jsx(_modDef1662.View, { style: animatedStyle, children: null });
  }, items8);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const VoicePanelConstants = fn(12111);
({
  LAYOUT_PHYSICS: closure_9,
  VoicePanelModes: closure_10,
  UI_SHOW_HIDE_PHYSICS,
  VOICE_PANEL_CHUNK_DIVISOR,
} = VoicePanelConstants);
let VoicePanelControlsModes = fn(12109).VoicePanelControlsModes;
let VoicePanelPIPModes = fn(20395).VoicePanelPIPModes;
const EDGE_GUTTER = fn(12114).EDGE_GUTTER;
const isUserParticipant = fn(5590).isUserParticipant;
const jsx = fn(21).jsx;
let obj = {};
const merged = Object.assign(UI_SHOW_HIDE_PHYSICS);
obj.mass = 1;
let closure_19 = { start: 0, end: VOICE_PANEL_CHUNK_DIVISOR };
let closure_20 = {
  code: "(function VoicePanelCardViewTsx1(){let[viewableChunks]=this.__closure;return viewableChunks.get();})",
};
let closure_21 = {
  code: "(function VoicePanelCardViewTsx2(newChunks,previous){let[cheapWorkletShallowEqual,scheduleOnRN,updateValueIfChange]=this.__closure;if(cheapWorkletShallowEqual(newChunks,previous!==null&&previous!==void 0?previous:undefined))return;scheduleOnRN(updateValueIfChange,newChunks);})",
};
let closure_22 = {
  code: "(function VoicePanelCardViewTsx3(){let[controlsSpecs,workletVoicePanelControlsModesHidden,safeArea,EDGE_GUTTER,calculateVoicePanelHeaderSpecs,edgeGutter,connected,contentDimensions,windowDimensions,isDockEnabled,mode,workletVoicePanelModesPip,focused,wrapperOffset,SCALE_PHYSICS,LAYOUT_PHYSICS,isRTCConnected,roundToNearestPixel,withSpring,freeze,thawing]=this.__closure;const hidden=controlsSpecs.get().mode===workletVoicePanelControlsModesHidden;let height=0;let scale=1;let top=0;const safeAreaBottom=Math.max(safeArea.get().bottom,EDGE_GUTTER);const{height:headerBarHeight,paddingTop:safeAreaTop}=calculateVoicePanelHeaderSpecs(safeArea.get(),edgeGutter);if(connected.get()){height+=safeAreaTop;height+=contentDimensions.get().height;height+=safeAreaBottom;if(height-windowDimensions.get().height<8){height=windowDimensions.get().height;}if((isDockEnabled||mode.get()!==workletVoicePanelModesPip)&&!hidden&&focused.get()==null){const targetHeight=height-headerBarHeight-EDGE_GUTTER-controlsSpecs.get().height-safeAreaBottom;const fullView=windowDimensions.get().height-safeAreaTop-safeAreaBottom;const controlsView=windowDimensions.get().height-headerBarHeight-controlsSpecs.get().height-safeAreaBottom;top=headerBarHeight;scale=function(){if(contentDimensions.get().height>targetHeight){return targetHeight/contentDimensions.get().height;}return 1;}();if(contentDimensions.get().height<fullView&&contentDimensions.get().height>controlsView){const offsetOriginal=(fullView-contentDimensions.get().height)/2;const scaledContent=contentDimensions.get().height*scale;const scaledOffset=(controlsView-scaledContent)/2;top-=(offsetOriginal-scaledOffset)*scale;}if(contentDimensions.get().height>targetHeight){top+=(height*scale-height)/2;}else{top+=(targetHeight-(windowDimensions.get().height-safeAreaTop-safeAreaBottom))/2;}top-=safeAreaTop*scale;}}const offsetY=isDockEnabled?0:wrapperOffset.get().y;const translatePhysics=isDockEnabled||!wrapperOffset.get().gestureActive&&mode.get()!==workletVoicePanelModesPip?SCALE_PHYSICS:LAYOUT_PHYSICS;const motion=isDockEnabled&&!isRTCConnected?'animate-never':'respect-motion-settings';return{position:'relative',width:windowDimensions.get().width,height:roundToNearestPixel(height),transform:[{translateY:withSpring(top+offsetY,translatePhysics,motion)},{scale:withSpring(scale,SCALE_PHYSICS,motion)}],opacity:freeze||thawing.get()?0:1};})",
};
let closure_23 = {
  code: "(function VoicePanelCardViewTsx4(){let[isDockEnabled,mode,VoicePanelModes,dockMinimizeProgress,SHEET_MORPH_PHYSICS,dockPressed,wrapperOffset]=this.__closure;return isDockEnabled&&mode.get()===VoicePanelModes.PIP&&dockMinimizeProgress.get()>=1-SHEET_MORPH_PHYSICS.restDisplacementThreshold&&!dockPressed.get()&&!wrapperOffset.get().gestureActive;})",
};
let closure_24 = {
  code: "(function VoicePanelCardViewTsx5(current,previous){let[scheduleOnRN,setIsDockFrozen]=this.__closure;if(current!==previous){scheduleOnRN(setIsDockFrozen,current);}})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/card/VoicePanelCardView.tsx");

export default noop.memo(function VoicePanelCardView(viewableChunks) {
  let chunkedParticipants;
  let stateFromStoresArray;
  _slicedToArray = undefined;
  const channelId = noop.useContext(chunkedParticipants(stateFromStoresArray[15])).channelId;
  [tmp3, c0] = noop.useState(closure_19);
  const callback = noop.useCallback((arg0) => {
    const start = arg0;
    _undefined((start) => {
      let tmp2 = start;
      if (start.start === start.start) {
        tmp2 = start;
        if (start.end === start.end) {
          tmp2 = start;
        }
      }
      return tmp2;
    });
  }, []);
  let tmp2 = _slicedToArray(noop.useState(closure_19), 2);
  items = [closure_20, viewableChunks.viewableChunks];
  _require = undefined;
  [tmp6, tmp7] = items;
  class VoicePanelCardViewTsx1 {
    constructor() {
      return closure_0.get();
    }
  }
  const items1 = [tmp7];
  VoicePanelCardViewTsx1.__closure = items1;
  VoicePanelCardViewTsx1.__workletHash = 4293143028920;
  VoicePanelCardViewTsx1.__initData = tmp6;
  const items2 = [
    closure_21,
    require("cheapWorkletShallowEqual").cheapWorkletShallowEqual,
    require("../../../../../_runtime/metro/01715__.js").scheduleOnRN,
    callback,
  ];
  _require = undefined;
  chunkedParticipants = undefined;
  stateFromStoresArray = undefined;
  [tmp8, tmp9, tmp10, tmp11] = items2;
  class VoicePanelCardViewTsx2 {
    constructor(arg0, arg1) {
      tmp = arg1;
      tmp2 = closure_0;
      if (!tmp2(viewableChunks, tmp)) {
        tmp3 = closure_1;
        tmp4 = closure_2;
        tmp5 = closure_1(closure_2, viewableChunks);
      }
      return;
    }
  }
  const items3 = [tmp9, tmp10, tmp11];
  VoicePanelCardViewTsx2.__closure = items3;
  VoicePanelCardViewTsx2.__workletHash = 9848593615087;
  VoicePanelCardViewTsx2.__initData = tmp8;
  const animatedReaction = require("../../../../../_runtime/metro/01662__.js").useAnimatedReaction(
    VoicePanelCardViewTsx1,
    VoicePanelCardViewTsx2,
  );
  let obj2 = require("../../../../../_runtime/metro/01662__.js");
  chunkedParticipants = require("useVoicePanelParticipants").useChunkedParticipants(channelId, tmp3);
  const tmp5Result = require("useVoicePanelParticipants");
  const items4 = [ChannelRTCStore];
  const items5 = [channelId];
  stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items4,
    () => {
      const participants = ChannelRTCStore.getParticipants(c0);
      return participants.filter((item) => closure_1_14(item));
    },
    items5,
  );
  _slicedToArray = noop.useRef(stateFromStoresArray);
  const tmp5Result3 = require("initialize");
  const voicePanelGridAlignmentSentry = require("VoicePanelGridAlignmentSentry").useVoicePanelGridAlignmentSentry(
    chunkedParticipants,
  );
  const items6 = [stateFromStoresArray, channelId];
  const effect = noop.useEffect(() => {
    if (!obj.isEqual(ref.current, stateFromStoresArray)) {
      const differenceWithResult = applyDefault.differenceWith(
        ref.current,
        stateFromStoresArray,
        (id, id2) => id.id === id2.id,
      );
      let user = null;
      if (differenceWithResult.length > 0) {
        user = differenceWithResult[0].user;
      }
      if (null != user) {
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        const intl = util.intl;
        const obj2 = { username: user.username };
        AccessibilityAnnouncer.announce(intl.formatToPlainString(util.t["9NqwWZ"], obj2));
      }
      const tmpResult = applyDefault;
    }
    ref.current = stateFromStoresArray;
    obj = applyDefault;
  }, items6);
  const items7 = [chunkedParticipants];
  return noop.useMemo(() => {
    obj = {
      children: jsx(native.TransitionGroup, {
        items: chunkedParticipants,
        renderItem: renderCard,
        getItemKey: getCardKey,
        lazyCleanUpDelay: 1000,
      }),
    };
    return (
      <CardContentFreezer>
        {jsx(native.TransitionGroup, {
          items: chunkedParticipants,
          renderItem: renderCard,
          getItemKey: getCardKey,
          lazyCleanUpDelay: 1000,
        })}
      </CardContentFreezer>
    );
  }, items7);
});
