// discord_app/modules/voice_panel/native/dock/VoicePanelDockStatusDisplay.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import _modDef3503 from "VoicePanelDock.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import VoicePanelDockStatusViews from "VoicePanelDockStatusViews.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import CallStore from "../../../../stores/CallStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import VoiceStateStore from "../../../../stores/VoiceStateStore.tsx";

const _modDef1659 = _mod1659;

require = fn;
function TransferStatusText(children) {
  const obj = { children: null };
  items = [
    closure_1_11(VoicePanelDockStatusViews.DockChannelTitle, {}),
    closure_1_11(Text_Text.Text, {
      variant: "body-xs/medium",
      color: "text-voice-connected",
      lineClamp: 1,
      children: children.status.text,
    }),
  ];
  obj.children = items;
  return application_id(hasOwnProperty, obj);
}
function StatusText(status) {
  status = status.status;
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  const kind = status.kind;
  let stringResult = null;
  if ("transfer" !== kind) {
    stringResult = null;
    if ("channel" !== kind) {
      stringResult = null;
      if ("speaker" !== kind) {
        if ("self-joined" === kind) {
          const intl4 = require("util").intl;
          stringResult = intl4.string(_modDef3503.ITAyPA);
        } else if ("joined" === kind) {
          const intl3 = require("util").intl;
          stringResult = intl3.string(_modDef3503.f9Cdb5);
        } else if ("left" === kind) {
          const intl2 = require("util").intl;
          stringResult = intl2.string(_modDef3503.aZoM2c);
        } else if ("streaming" === kind) {
          const intl = require("util").intl;
          stringResult = intl.string(_modDef3503.syN59i);
        }
      }
    }
  }
  _require = tmp15;
  const tmp16 = _slicedToArray(noop.useState(status.kind), 2);
  let kind2 = tmp16[0];
  let tmp17 = tmp15;
  if (null != stringResult) {
    tmp17 = status.kind !== kind2;
  }
  if (tmp17) {
    tmp16[1](status.kind);
  }
  if (null != stringResult) {
    kind2 = status.kind;
  }
  let stringResult1 = null;
  if ("transfer" !== kind2) {
    stringResult1 = null;
    if ("channel" !== kind2) {
      stringResult1 = null;
      if ("speaker" !== kind2) {
        if ("self-joined" === kind2) {
          const intl8 = require("util").intl;
          stringResult1 = intl8.string(_modDef3503.ITAyPA);
        } else if ("joined" === kind2) {
          const intl7 = require("util").intl;
          stringResult1 = intl7.string(_modDef3503.f9Cdb5);
        } else if ("left" === kind2) {
          const intl6 = require("util").intl;
          stringResult1 = intl6.string(_modDef3503.aZoM2c);
        } else if ("streaming" === kind2) {
          const intl5 = require("util").intl;
          stringResult1 = intl5.string(_modDef3503.syN59i);
        }
      }
    }
  }
  const tmp = closure_17();
  let num = 0;
  if (null != stringResult) {
    num = 1;
  }
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num);
  items = [sharedValue, null != stringResult];
  const effect = obj.useEffect(() => {
    if (c0) {
      const tmp2Result = _mod1659;
      let withDelayResult = tmp2Result.withDelay(70, timing_timing.withTiming(1, { duration: 175 }));
    } else {
      withDelayResult = spring_spring.withSpring(0, closure_14);
      const tmp2Result2 = spring_spring;
    }
    const result = _undefined2.set(withDelayResult);
  }, items);
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(lineHeight);
  const tmp32Result = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(lineHeight);
  const items1 = [sharedValue1];
  const items2 = [sharedValue2];
  const callback = obj.useCallback((nativeEvent) => _undefined3.set(nativeEvent.nativeEvent.layout.height), items1);
  const callback1 = obj.useCallback((nativeEvent) => _undefined4.set(nativeEvent.nativeEvent.layout.height), items2);
  const tmp32Result4 = require("../../../../../_runtime/metro/01659__.js");
  const items3 = [closure_20, 1, sharedValue1, lineHeight, sharedValue, sharedValue2];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp41, tmp42, tmp43, tmp44, tmp45, tmp46] = items3;
  class VoicePanelDockStatusDisplayTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: null };
      result = (closure_0 * closure_1.get()) / closure_2;
      tmp2 = -closure_3.get();
      obj1.translateY = (tmp2 * (closure_4.get() + result)) / 2;
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items4 = [tmp42, tmp43, tmp44, tmp45, tmp46];
  VoicePanelDockStatusDisplayTsx1.__closure = items4;
  VoicePanelDockStatusDisplayTsx1.__workletHash = 4330268106479;
  VoicePanelDockStatusDisplayTsx1.__initData = tmp41;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    VoicePanelDockStatusDisplayTsx1,
  );
  const tmp32Result5 = require("../../../../../_runtime/metro/01659__.js");
  const items5 = [
    closure_21,
    sharedValue1,
    1,
    lineHeight,
    require("../../../../../_runtime/metro/01659__.js").interpolate,
    sharedValue,
    0.5,
    require("../../../../../_runtime/metro/01659__.js").Extrapolation,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55] = items5;
  class VoicePanelDockStatusDisplayTsx2 {
    constructor() {
      obj = { top: closure_0.get() * (1 + closure_1 / closure_2), opacity: null };
      items = [,];
      items[0] = closure_5;
      items[1] = 1;
      obj.opacity = closure_3(closure_4.get(), items, [0, 1], closure_6.CLAMP);
      return obj;
    }
  }
  const items6 = [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55];
  VoicePanelDockStatusDisplayTsx2.__closure = items6;
  VoicePanelDockStatusDisplayTsx2.__workletHash = 5280168993712;
  VoicePanelDockStatusDisplayTsx2.__initData = tmp48;
  const animatedStyle1 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    VoicePanelDockStatusDisplayTsx2,
  );
  let obj3 = { style: animatedStyle, children: null };
  const obj4 = { onLayout: callback, children: null };
  if ("self-joined" === status.kind) {
    const obj5 = { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: null };
    const intl9 = tmp32(1113).intl;
    obj5.children = intl9.string(tmp32(1113).t.LuZzxn);
    let tmp59Result = closure_11(tmp32(5762).Text, obj5);
  } else if (null != status.userId) {
    const obj6 = { userId: status.userId, dimmed: null, ringing: null };
    let tmp62 = "left" === status.kind;
    if (!tmp62) {
      const dm = status.dm;
      let alone;
      if (dm != null) {
        alone = dm.alone;
      }
      tmp62 = true === alone;
    }
    obj6.dimmed = tmp62;
    const dm2 = status.dm;
    let ringing;
    if (dm2 != null) {
      ringing = dm2.ringing;
    }
    obj6.ringing = ringing;
    tmp59Result = closure_11(tmp32(18814).DockUserTitle, obj6);
  } else {
    tmp59Result = closure_11(tmp32(18814).DockChannelTitle, {});
  }
  obj4.children = tmp59Result;
  const items7 = [closure_11(c5, obj4)];
  let tmp59Result2 = null != stringResult1;
  if (tmp59Result2) {
    const obj7 = { style: null, onLayout: null, children: null };
    const items8 = [tmp.subtext, animatedStyle1];
    obj7.style = items8;
    obj7.onLayout = callback1;
    let str4 = "text-voice-connected";
    if ("left" === kind2) {
      str4 = "text-muted";
    }
    const obj8 = { variant: "body-xs/medium", color: str4, lineClamp: 1, children: stringResult1 };
    obj7.children = closure_11(tmp32(5762).Text, obj8);
    tmp59Result2 = closure_11(_modDef1659.View, obj7);
  }
  items7[1] = tmp59Result2;
  obj3.children = items7;
  return closure_12(_modDef1659.View, obj3);
}
function StatusLayer(exit) {
  ({ status, enter } = exit);
  _require = enter;
  exit = exit.exit;
  importDefault = exit;
  state = exit.state;
  dependencyMap = state;
  const cleanUp = exit.cleanUp;
  _slicedToArray = cleanUp;
  const onExited = exit.onExited;
  noop = onExited;
  c5 = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  let sharedValue5;
  let sharedValue6;
  closure_13 = undefined;
  const tmp = closure_17();
  if (null != status.transfer) {
    let str2 = "held";
    if (status.transfer.moment) {
      str2 = status.transfer.text;
    }
    const _HermesInternal = HermesInternal;
    let str = "transfer:" + str2;
  } else {
    str = status.userId;
    if (str == null) {
      str = "channel";
    }
  }
  c5 = str;
  let num;
  if (enter != null) {
    num = enter.x;
  }
  if (num == null) {
    num = 0;
  }
  sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num);
  let obj = require("../../../../../_runtime/metro/01659__.js");
  let num2;
  if (enter != null) {
    num2 = enter.x;
  }
  if (num2 == null) {
    num2 = 0;
  }
  sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num2);
  const tmp3Result = require("../../../../../_runtime/metro/01659__.js");
  let num3;
  if (enter != null) {
    num3 = enter.y;
  }
  if (num3 == null) {
    num3 = 0;
  }
  sharedValue2 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num3);
  const tmp3Result8 = require("../../../../../_runtime/metro/01659__.js");
  let num4;
  if (enter != null) {
    num4 = enter.y;
  }
  if (num4 == null) {
    num4 = 0;
  }
  sharedValue3 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num4);
  const tmp3Result9 = require("../../../../../_runtime/metro/01659__.js");
  let num5 = 1;
  let num6 = 1;
  if (null != enter) {
    num6 = 0;
  }
  sharedValue4 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num6);
  const tmp3Result10 = require("../../../../../_runtime/metro/01659__.js");
  if (null != enter) {
    num5 = 0;
  }
  sharedValue5 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num5);
  const tmp3Result11 = require("../../../../../_runtime/metro/01659__.js");
  let tmp11 = enter;
  if (enter == null) {
    tmp11 = point;
  }
  sharedValue6 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(tmp11.fadeStartProgress);
  const tmp13 = _slicedToArray(noop.useState(null == enter), 2);
  closure_13 = tmp13[1];
  items = [
    cleanUp,
    enter,
    exit,
    sharedValue4,
    sharedValue,
    sharedValue2,
    sharedValue6,
    onExited,
    state,
    str,
    sharedValue5,
    sharedValue1,
    sharedValue3,
  ];
  const effect = noop.useEffect(() => {
    const tmp3 = closure_2 === _undefined(_undefined3[18]).TransitionStates.YEETED;
    if (tmp3) {
      let tmp4 = c1;
    } else {
      tmp4 = _undefined;
      if (_undefined == null) {
        tmp4 = closure_1_18;
      }
    }
    _undefined = tmp4;
    if (tmp3) {
      const point1 = { x: null, y: null, fade: 0 };
      ({ x: obj2.x, y: obj2.y } = c1);
      let point2 = point1;
    } else {
      point2 = { x: 0, y: 0, fade: 1 };
    }
    c1 = point2;
    point = _undefined;
    let num;
    value = sharedValue.get();
    if (_undefined != null) {
      num = point.x;
    }
    if (num == null) {
      num = 0;
    }
    let tmp9 = value === num;
    if (tmp9) {
      let num2;
      const value2 = sharedValue2.get();
      if (point != null) {
        num2 = point.y;
      }
      if (num2 == null) {
        num2 = 0;
      }
      tmp9 = value2 === num2;
    }
    let tmp12 = tmp3;
    if (!tmp3) {
      tmp12 = tmp9;
    }
    function animateView(sharedValue, sharedValue2, sharedValue4, faceLagMs, VoicePanelDockStatusDisplayTsx3) {
      let num = 0;
      if (closure_2) {
        num = _undefined.delayMs + faceLagMs;
      }
      let num2 = 0;
      if (closure_2) {
        num2 = num + _undefined.fadeDelayMs;
      }
      const obj = _mod1659;
      const result = sharedValue.set(obj.withDelay(num, spring_spring.withSpring(_undefined2.x, _undefined.spring)));
      const obj3 = _mod1659;
      const result1 = sharedValue2.set(obj3.withDelay(num, spring_spring.withSpring(_undefined2.y, _undefined.spring)));
      const obj5 = _mod1659;
      const result2 = sharedValue4.set(
        obj5.withDelay(
          num2,
          timing_timing.withTiming(
            _undefined2.fade,
            closure_3,
            "respect-motion-settings",
            VoicePanelDockStatusDisplayTsx3,
          ),
        ),
      );
    }
    closure_2 = tmp12;
    closure_3 = { duration: tmp4.fadeMs, easing: tmp4.fadeEasing };
    let result = sharedValue6.set(tmp4.fadeStartProgress);
    if (tmp3) {
      items = [
        closure_1_23,
        tmp(_undefined3[19]).scheduleOnRN,
        function finishExit() {
          closure_3();
          _undefined5(_undefined6);
        },
      ];
      _undefined = undefined;
      c1 = undefined;
      [tmp31, tmp32, tmp33] = items;
      class VoicePanelDockStatusDisplayTsx3 {
        constructor(arg0) {
          if (true === arg0) {
            tmp = closure_0;
            tmp2 = closure_1;
            tmp3 = closure_0(closure_1);
          }
          return;
        }
      }
      const items1 = [tmp32, tmp33];
      VoicePanelDockStatusDisplayTsx3.__closure = items1;
      VoicePanelDockStatusDisplayTsx3.__workletHash = 4840412944787;
      VoicePanelDockStatusDisplayTsx3.__initData = tmp31;
      const faceLagMs = tmp4.faceLagMs;
      let tmp37;
      if (tmp4.textLagMs < tmp4.faceLagMs) {
        tmp37 = VoicePanelDockStatusDisplayTsx3;
      }
      animateView(sharedValue, sharedValue2, sharedValue4, faceLagMs, tmp37);
      const textLagMs = tmp4.textLagMs;
      let tmp47;
      if (tmp4.textLagMs >= tmp4.faceLagMs) {
        tmp47 = VoicePanelDockStatusDisplayTsx3;
      }
      animateView(sharedValue1, sharedValue3, sharedValue5, textLagMs, tmp47);
    } else {
      const items2 = [closure_1_24, tmp(_undefined3[19]).scheduleOnRN, closure_13];
      _undefined = undefined;
      c1 = undefined;
      class VoicePanelDockStatusDisplayTsx3 {
        constructor(arg0) {
          if (true === arg0) {
            tmp = closure_0;
            tmp2 = closure_1;
            tmp3 = closure_0(closure_1);
          }
          return;
        }
      }
      class VoicePanelDockStatusDisplayTsx4 {
        constructor(arg0) {
          if (true === arg0) {
            tmp = closure_0;
            tmp2 = closure_1;
            tmp3 = closure_0(closure_1, true);
          }
          return;
        }
      }
      const items3 = [tmp18, tmp19];
      VoicePanelDockStatusDisplayTsx4.__closure = items3;
      VoicePanelDockStatusDisplayTsx4.__workletHash = 16935496833998;
      VoicePanelDockStatusDisplayTsx4.__initData = tmp17;
      animateView(sharedValue, sharedValue2, sharedValue4, tmp4.faceLagMs, VoicePanelDockStatusDisplayTsx4);
      animateView(sharedValue1, sharedValue3, sharedValue5, tmp4.textLagMs);
    }
  }, items);
  const tmp3Result12 = require("../../../../../_runtime/metro/01659__.js");
  let items1 = [
    closure_25,
    require("../../../../../_runtime/metro/01659__.js").interpolate,
    sharedValue4,
    sharedValue6,
    require("../../../../../_runtime/metro/01659__.js").Extrapolation,
    sharedValue,
    sharedValue2,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items1;
  class VoicePanelDockStatusDisplayTsx5 {
    constructor() {
      obj = { opacity: null, transform: null };
      value = closure_1.get();
      items = [,];
      items[0] = closure_2.get();
      items[1] = 1;
      obj.opacity = closure_0(value, items, [0, 1], closure_3.CLAMP);
      obj1 = { translateX: closure_4.get() };
      items1 = [,];
      items1[0] = obj1;
      obj4 = { translateY: closure_5.get() };
      items1[1] = obj4;
      obj.transform = items1;
      return obj;
    }
  }
  let items2 = [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  VoicePanelDockStatusDisplayTsx5.__closure = items2;
  VoicePanelDockStatusDisplayTsx5.__workletHash = 7517298836265;
  VoicePanelDockStatusDisplayTsx5.__initData = tmp15;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    VoicePanelDockStatusDisplayTsx5,
  );
  const tmp3Result13 = require("../../../../../_runtime/metro/01659__.js");
  let items3 = [
    closure_26,
    require("../../../../../_runtime/metro/01659__.js").interpolate,
    sharedValue5,
    sharedValue6,
    require("../../../../../_runtime/metro/01659__.js").Extrapolation,
    sharedValue1,
    sharedValue3,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items3;
  class VoicePanelDockStatusDisplayTsx6 {
    constructor() {
      obj = { opacity: null, transform: null };
      value = closure_1.get();
      items = [,];
      items[0] = closure_2.get();
      items[1] = 1;
      obj.opacity = closure_0(value, items, [0, 1], closure_3.CLAMP);
      obj1 = { translateX: closure_4.get() };
      items1 = [,];
      items1[0] = obj1;
      obj4 = { translateY: closure_5.get() };
      items1[1] = obj4;
      obj.transform = items1;
      return obj;
    }
  }
  const items4 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29];
  VoicePanelDockStatusDisplayTsx6.__closure = items4;
  VoicePanelDockStatusDisplayTsx6.__workletHash = 17078561971370;
  VoicePanelDockStatusDisplayTsx6.__initData = tmp23;
  let obj2 = { style: tmp.layer, pointerEvents: "none", children: null };
  const animatedStyle1 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    VoicePanelDockStatusDisplayTsx6,
  );
  const items5 = [tmp.tile, ,];
  let selfJoinTile = "self-joined" === status.kind;
  if (selfJoinTile) {
    selfJoinTile = tmp.selfJoinTile;
  }
  let obj3 = { style: items5, children: null };
  items5[1] = selfJoinTile;
  items5[2] = animatedStyle;
  const transfer = status.transfer;
  let moment;
  if (transfer != null) {
    moment = transfer.moment;
  }
  if (moment) {
    let obj4 = { glyph: status.transfer.glyph };
    let tmp31Result = tmp33(tmp3(18818).TransferTile, obj4);
  } else if ("self-joined" === status.kind) {
    let obj5 = { children: null };
    let obj6 = { size: "xs", color: tmp34(575).colors.ICON_VOICE_CONNECTED, accessible: false };
    const items6 = [tmp33(tmp3(18839).ArrowLargeRightIcon, obj6)];
    const obj7 = { style: tmp.selfJoinTileBorder, pointerEvents: "none" };
    items6[1] = tmp33(tmp32, obj7);
    obj5.children = items6;
    tmp31Result = tmp31(closure_13, obj5);
  } else if (null != status.userId) {
    const obj8 = { userId: status.userId, dimmed: null, entered: null };
    let tmp37 = "left" === status.kind;
    if (tmp37) {
      tmp37 = null == status.dm;
    }
    obj8.dimmed = tmp37;
    obj8.entered = tmp13[0];
    tmp31Result = tmp33(tmp3(18814).DockFace, obj8);
  } else {
    const obj9 = { streaming: status.streaming };
    tmp31Result = tmp33(tmp3(18814).DockChannelIcon, obj9);
  }
  obj3.children = tmp31Result;
  const items7 = [sharedValue5(_modDef1659.View, obj3)];
  const obj10 = { style: null, children: null };
  const items8 = [tmp.textSlot, animatedStyle1];
  obj10.style = items8;
  if (null != status.transfer) {
    const obj11 = { status: status.transfer };
    let tmp33Result2 = tmp33(TransferStatusText, obj11);
  } else {
    const obj12 = { status };
    tmp33Result2 = tmp33(StatusText, obj12);
  }
  obj10.children = tmp33Result2;
  items7[1] = sharedValue5(_modDef1659.View, obj10);
  obj2.children = items7;
  return sharedValue6(c5, obj2);
}
function getStatusItemKey(status) {
  status = status.status;
  if (null != status.transfer) {
    let str2 = "held";
    if (status.transfer.moment) {
      str2 = status.transfer.text;
    }
    const _HermesInternal = HermesInternal;
    let str = "transfer:" + str2;
  } else {
    str = status.userId;
    if (str == null) {
      str = "channel";
    }
  }
  return str;
}
get_ActivityIndicator = fn(17);
({ StyleSheet, View: hasOwnProperty } = get_ActivityIndicator);
const VoicePanelDockStatusStore = fn(18813);
({ useDockHasStreamers: closure_9, useDockSubject: closure_10 } = VoicePanelDockStatusStore);
const VoicePanelDockConstants = fn(11708);
({ DOCK_TILE_RADIUS, DOCK_TILE_SIZE, DOCK_GAP } = VoicePanelDockConstants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12, Fragment: map1 } = jsxProd);
const spring = { mass: 0.6, stiffness: 560, damping: 24 };
fn(5762).TextStyleSheet["body-md/medium"].lineHeight;
const lineHeight = fn(5762).TextStyleSheet["body-xs/medium"].lineHeight;
const createStyles = fn(5244);
let obj = {
  display: { flexGrow: 1, flexShrink: 1, height: DOCK_TILE_SIZE },
  layer: null,
  tile: null,
  selfJoinTile: null,
  selfJoinTileBorder: null,
  textSlot: null,
  subtext: null,
};
let obj3 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.flexDirection = "row";
obj3.alignItems = "center";
obj3.gap = DOCK_GAP;
obj.layer = obj3;
obj.tile = { width: DOCK_TILE_SIZE, height: DOCK_TILE_SIZE, alignItems: "center", justifyContent: "center" };
obj.selfJoinTile = {
  borderRadius: DOCK_TILE_RADIUS,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE,
};
let obj5 = {};
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj5.borderRadius = DOCK_TILE_RADIUS;
obj5.borderWidth = 1;
obj5.borderColor = nativeDefault.colors.BORDER_MUTED;
obj.selfJoinTileBorder = obj5;
obj.textSlot = { flexGrow: 1, flexShrink: 1, alignSelf: "stretch", justifyContent: "center" };
obj.subtext = { position: "absolute", left: 0, right: 0, justifyContent: "center" };
let closure_17 = createStyles.createStyles(obj);
let point = {
  x: 0,
  y: 0,
  delayMs: 0,
  faceLagMs: 0,
  textLagMs: 0,
  fadeStartProgress: 0.5,
  fadeMs: 120,
  fadeDelayMs: 0,
  fadeEasing: null,
  spring: null,
};
let Easing = fn(1659).Easing;
point.fadeEasing = Easing.inOut(fn(1659).Easing.quad);
point.spring = { mass: 0.5, stiffness: 300, damping: 15 };
let closure_20 = {
  code: "(function VoicePanelDockStatusDisplayTsx1(){let[SUBTEXT_GAP,nameHeight,NAME_LINE_HEIGHT,progress,subtextHeight]=this.__closure;const gap=SUBTEXT_GAP*nameHeight.get()/NAME_LINE_HEIGHT;return{transform:[{translateY:-progress.get()*(subtextHeight.get()+gap)/2}]};})",
};
let closure_21 = {
  code: "(function VoicePanelDockStatusDisplayTsx2(){let[nameHeight,SUBTEXT_GAP,NAME_LINE_HEIGHT,interpolate,progress,SUBTEXT_FADE_START,Extrapolation]=this.__closure;return{top:nameHeight.get()*(1+SUBTEXT_GAP/NAME_LINE_HEIGHT),opacity:interpolate(progress.get(),[SUBTEXT_FADE_START,1],[0,1],Extrapolation.CLAMP)};})",
};
let closure_23 = {
  code: "(function VoicePanelDockStatusDisplayTsx3(finished){let[scheduleOnRN,finishExit]=this.__closure;if(finished===true){scheduleOnRN(finishExit);}})",
};
let closure_24 = {
  code: "(function VoicePanelDockStatusDisplayTsx4(finished){let[scheduleOnRN,setFaceEntered]=this.__closure;if(finished===true){scheduleOnRN(setFaceEntered,true);}})",
};
let closure_25 = {
  code: "(function VoicePanelDockStatusDisplayTsx5(){let[interpolate,faceFade,fadeStartProgress,Extrapolation,faceX,faceY]=this.__closure;return{opacity:interpolate(faceFade.get(),[fadeStartProgress.get(),1],[0,1],Extrapolation.CLAMP),transform:[{translateX:faceX.get()},{translateY:faceY.get()}]};})",
};
let closure_26 = {
  code: "(function VoicePanelDockStatusDisplayTsx6(){let[interpolate,textFade,fadeStartProgress,Extrapolation,textX,textY]=this.__closure;return{opacity:interpolate(textFade.get(),[fadeStartProgress.get(),1],[0,1],Extrapolation.CLAMP),transform:[{translateX:textX.get()},{translateY:textY.get()}]};})",
};
let obj4 = { borderRadius: DOCK_TILE_RADIUS, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_POSITIVE };
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockStatusDisplay.tsx");

export default noop.memo(function VoicePanelDockStatusDisplay() {
  const channelId = first1.useContext(stateFromStores(obj6[22])).channelId;
  obj6 = channelId;
  const tmp3 = closure_10(channelId);
  const tmp = closure_17();
  const tmp4 = closure_9(channelId);
  const callTransferStatus = obj6(obj6[20]).useCallTransferStatus(channelId);
  const obj2 = obj6(obj6[20]);
  items = [ChannelStore];
  const items1 = [channelId];
  stateFromStores = obj6(obj6[23]).useStateFromStores(
    items,
    () => {
      const channel = ChannelStore.getChannel(obj6);
      let isDMResult;
      if (channel != null) {
        isDMResult = channel.isDM();
      }
      let recipientId = null;
      if (true === isDMResult) {
        recipientId = channel.getRecipientId();
      }
      return recipientId;
    },
    items1,
  );
  const obj3 = obj6(obj6[23]);
  const items2 = [onExited];
  const items3 = [channelId, stateFromStores];
  const stateFromStores1 = obj6(obj6[23]).useStateFromStores(
    items2,
    () => {
      let tmp2 = null != stateFromStores;
      if (tmp2) {
        const call = CallStore.getCall(obj6);
        let hasItem;
        if (call != null) {
          const ringing = call.ringing;
          hasItem = ringing.includes(tmp);
        }
        tmp2 = true === hasItem;
      }
      return tmp2;
    },
    items3,
  );
  const obj4 = obj6(obj6[23]);
  const items4 = [VoiceStateStore];
  const items5 = [channelId, stateFromStores];
  const stateFromStores2 = obj6(obj6[23]).useStateFromStores(
    items4,
    () => {
      let isInChannelResult = null != stateFromStores;
      if (isInChannelResult) {
        isInChannelResult = VoiceStateStore.isInChannel(obj6, tmp);
      }
      return isInChannelResult;
    },
    items5,
  );
  let str = "transfer";
  if (null == callTransferStatus) {
    let str2;
    if (tmp3 != null) {
      str2 = tmp3.kind;
    }
    if (str2 == null) {
      str2 = "channel";
    }
    str = str2;
  }
  obj6 = { kind: str, userId: null, transfer: null, streaming: null, dm: null };
  let tmp10 = null;
  if (null == callTransferStatus) {
    let userId;
    if (tmp3 != null) {
      userId = tmp3.userId;
    }
    if (userId == null) {
      userId = stateFromStores;
    }
    tmp10 = userId;
  }
  obj6.userId = tmp10;
  obj6.transfer = callTransferStatus;
  obj6.streaming = tmp4;
  let tmp12 = null;
  if (null != stateFromStores) {
    let tmp13 = stateFromStores1;
    if (stateFromStores1) {
      tmp13 = !stateFromStores2;
    }
    const obj7 = { ringing: tmp13, alone: null };
    let tmp14 = !stateFromStores1;
    if (!stateFromStores1) {
      tmp14 = !stateFromStores2;
    }
    obj7.alone = tmp14;
    tmp12 = obj7;
  }
  obj6.dm = tmp12;
  const tmp15 = first(
    first1.useState(() => ({ status: obj6, enter: null })),
    2,
  );
  first = tmp15[0];
  const obj5 = obj6(obj6[23]);
  [arr7, tmp19] = first(
    first1.useState(() => {
      if ("channel" === obj6.kind) {
        items = [];
      } else {
        if (null != obj6.transfer) {
          let str2 = "held";
          if (obj6.transfer.moment) {
            str2 = obj6.transfer.text;
          }
          const _HermesInternal = HermesInternal;
          let str = "transfer:" + str2;
        } else {
          str = obj6.userId;
          if (str == null) {
            str = "channel";
          }
        }
        items = [str];
      }
      return items;
    }),
    2,
  );
  const tmp20 = first(
    first1.useState(() => new Map()),
    2,
  );
  first1 = tmp20[0];
  closure_5 = tmp22;
  onExited = obj.useCallback((arg0) => {
    closure_0 = arg0;
    closure_5((arg0) => {
      const map = new Map(arg0);
      map.delete(closure_0);
      return map;
    });
  }, []);
  const status = first.status;
  let tmp24 = status.kind === obj6.kind && status.userId === obj6.userId;
  if (tmp24) {
    const transfer = status.transfer;
    let text;
    if (transfer != null) {
      text = transfer.text;
    }
    const transfer2 = obj6.transfer;
    let text1;
    if (transfer2 != null) {
      text1 = transfer2.text;
    }
    tmp24 = text === text1;
  }
  if (tmp24) {
    const transfer3 = status.transfer;
    let moment;
    if (transfer3 != null) {
      moment = transfer3.moment;
    }
    const transfer4 = obj6.transfer;
    let moment1;
    if (transfer4 != null) {
      moment1 = transfer4.moment;
    }
    tmp24 = moment === moment1;
  }
  if (tmp24) {
    const transfer5 = status.transfer;
    let glyph;
    if (transfer5 != null) {
      glyph = transfer5.glyph;
    }
    const transfer6 = obj6.transfer;
    let glyph1;
    if (transfer6 != null) {
      glyph1 = transfer6.glyph;
    }
    tmp24 = glyph === glyph1;
  }
  if (tmp24) {
    tmp24 = status.streaming === obj6.streaming;
  }
  if (tmp24) {
    const dm = status.dm;
    let ringing;
    if (dm != null) {
      ringing = dm.ringing;
    }
    const dm2 = obj6.dm;
    let ringing1;
    if (dm2 != null) {
      ringing1 = dm2.ringing;
    }
    tmp24 = ringing === ringing1;
  }
  if (tmp24) {
    const dm3 = status.dm;
    let alone;
    if (dm3 != null) {
      alone = dm3.alone;
    }
    const dm4 = obj6.dm;
    let alone1;
    if (dm4 != null) {
      alone1 = dm4.alone;
    }
    tmp24 = alone === alone1;
  }
  if (!tmp24) {
    const status2 = first.status;
    if (null != status2.transfer) {
      let str4 = "held";
      if (status2.transfer.moment) {
        str4 = status2.transfer.text;
      }
      let _HermesInternal = HermesInternal;
      let str3 = "transfer:" + str4;
    } else {
      str3 = status2.userId;
      if (str3 == null) {
        str3 = "channel";
      }
    }
    if (null != obj6.transfer) {
      let str7 = "held";
      if (obj6.transfer.moment) {
        str7 = obj6.transfer.text;
      }
      const _HermesInternal2 = HermesInternal;
      let str6 = "transfer:" + str7;
    } else {
      str6 = obj6.userId;
      if (str6 == null) {
        str6 = "channel";
      }
    }
    if (str3 === str6) {
      const obj8 = {};
      const merged = Object.assign(first);
      obj8.status = obj6;
      tmp17(obj8);
    } else {
      let kind = first.status;
      if ("channel" === obj6.kind) {
        const obj9 = { recent: [], down: false };
        let obj12 = obj9;
      } else {
        if ("joined" !== obj6.kind) {
          if ("self-joined" !== obj6.kind) {
            const transfer8 = obj6.transfer;
            let moment2;
            if (transfer8 != null) {
              moment2 = transfer8.moment;
            }
            if (true !== moment2) {
              if ("channel" === kind.kind) {
                if (null != obj6.transfer) {
                  let str13 = "held";
                  if (obj6.transfer.moment) {
                    str13 = obj6.transfer.text;
                  }
                  const _HermesInternal4 = HermesInternal;
                  let str12 = "transfer:" + str13;
                } else {
                  str12 = obj6.userId;
                  if (str12 == null) {
                    str12 = "channel";
                  }
                }
                const index = arr7.indexOf(str12);
                if (-1 === index) {
                  if ("left" === obj6.kind) {
                    const obj10 = { recent: arr7, down: null };
                    kind = kind.kind;
                    obj10.down = "channel" === kind;
                    let obj11 = obj10;
                  } else {
                    const items6 = [];
                    if (null != obj6.transfer) {
                      let str17 = "held";
                      if (obj6.transfer.moment) {
                        str17 = obj6.transfer.text;
                      }
                      const _HermesInternal5 = HermesInternal;
                      let str16 = "transfer:" + str17;
                    } else {
                      str16 = obj6.userId;
                      if (str16 == null) {
                        str16 = "channel";
                      }
                    }
                    obj11 = { recent: null, down: true };
                    items6[HermesBuiltin.arraySpread(arr7, 0)] = str16;
                    obj11.recent = items6;
                    const arraySpreadResult = HermesBuiltin.arraySpread(arr7, 0);
                  }
                } else {
                  obj12 = { recent: arr7, down: index > -1 };
                }
              } else {
                if (null != kind.transfer) {
                  let str10 = "held";
                  if (kind.transfer.moment) {
                    str10 = kind.transfer.text;
                  }
                  const _HermesInternal3 = HermesInternal;
                  let str9 = "transfer:" + str10;
                } else {
                  str9 = kind.userId;
                  if (str9 == null) {
                    str9 = "channel";
                  }
                }
                const index1 = arr7.indexOf(str9);
              }
            }
          }
        }
        const items7 = [];
        if (null != obj6.transfer) {
          let str20 = "held";
          if (obj6.transfer.moment) {
            str20 = obj6.transfer.text;
          }
          const _HermesInternal6 = HermesInternal;
          let str19 = "transfer:" + str20;
        } else {
          str19 = obj6.userId;
          if (str19 == null) {
            str19 = "channel";
          }
        }
        const obj13 = { recent: null, down: true };
        items7[
          HermesBuiltin.arraySpread(
            arr7.filter((item) => {
              if (null != obj6.transfer) {
                let str2 = "held";
                if (obj6.transfer.moment) {
                  str2 = obj6.transfer.text;
                }
                const _HermesInternal = HermesInternal;
                let str = "transfer:" + str2;
              } else {
                str = obj6.userId;
                if (str == null) {
                  str = "channel";
                }
              }
              return item !== str;
            }),
            0,
          )
        ] = str19;
        obj13.recent = items7;
        obj12 = obj13;
        const arraySpreadResult2 = HermesBuiltin.arraySpread(
          arr7.filter((item) => {
            if (null != obj6.transfer) {
              let str2 = "held";
              if (obj6.transfer.moment) {
                str2 = obj6.transfer.text;
              }
              const _HermesInternal = HermesInternal;
              let str = "transfer:" + str2;
            } else {
              str = obj6.userId;
              if (str == null) {
                str = "channel";
              }
            }
            return item !== str;
          }),
          0,
        );
      }
      const status3 = first.status;
      let num3 = -12;
      if (obj12.down) {
        num3 = 12;
      }
      if ("joined" !== obj6.kind) {
        if ("self-joined" !== obj6.kind) {
          const transfer9 = obj6.transfer;
          let moment3;
          if (transfer9 != null) {
            moment3 = transfer9.moment;
          }
          if (true !== moment3) {
            if ("left" === status3.kind) {
              let obj14 = { enter: null, exit: null };
              const obj15 = {};
              const merged1 = Object.assign(point);
              obj15.y = num3;
              obj15.delayMs = 400;
              obj14.enter = obj15;
              const obj16 = {};
              const merged2 = Object.assign(point);
              obj16.x = -24;
              obj16.textLagMs = 100;
              obj16.spring = { mass: 0.5, damping: 16, stiffness: 200 };
              obj14.exit = obj16;
            } else {
              const transfer7 = status3.transfer;
              let moment4;
              if (transfer7 != null) {
                moment4 = transfer7.moment;
              }
            }
            const obj17 = { enter: null, exit: null };
            const obj18 = {};
            const merged3 = Object.assign(point);
            obj18.y = num3;
            obj18.textLagMs = 40;
            obj18.fadeStartProgress = 0;
            obj18.fadeMs = 89.99999999999999;
            obj18.fadeDelayMs = 110.00000000000001;
            obj17.enter = obj18;
            const obj19 = {};
            const merged4 = Object.assign(point);
            obj19.y = -num3;
            obj19.textLagMs = 40;
            obj19.fadeStartProgress = 0;
            obj19.fadeMs = 90;
            const Easing = tmp5(tmp2[12]).Easing;
            obj19.fadeEasing = Easing.out(tmp5(tmp2[12]).Easing.quad);
            obj17.exit = obj19;
            obj14 = obj17;
          }
          ({ enter, exit } = obj14);
          tmp19(obj12.recent);
          const _Map = Map;
          let map = new Map(first1);
          const status4 = first.status;
          if (null != status4.transfer) {
            let str26 = "held";
            if (status4.transfer.moment) {
              str26 = status4.transfer.text;
            }
            const _HermesInternal7 = HermesInternal;
            let str25 = "transfer:" + str26;
          } else {
            str25 = status4.userId;
            if (str25 == null) {
              str25 = "channel";
            }
          }
          tmp22(map.set(str25, exit));
          const obj20 = { status: obj6, enter };
          tmp17(obj20);
        }
      }
      const obj21 = {};
      const merged5 = Object.assign(point);
      obj21.x = -24;
      let num13 = 100;
      if ("self-joined" === obj6.kind) {
        num13 = 275;
      }
      const obj22 = { enter: null, exit: null };
      obj21.delayMs = num13;
      obj21.faceLagMs = 80;
      obj21.fadeStartProgress = 0.3333333333333333;
      obj21.spring = spring;
      obj22.enter = obj21;
      const obj23 = {};
      const merged6 = Object.assign(point);
      obj23.y = -num3;
      obj22.exit = obj23;
      obj14 = obj22;
    }
  }
  const items8 = [first];
  const items9 = [first1, onExited];
  const memo = obj.useMemo(() => {
    items = [first];
    return items;
  }, items8);
  const obj24 = { style: tmp.display, children: null };
  const callback1 = obj.useCallback((arg0, status, state, cleanUp) => {
    const obj = { status: status.status, enter: status.enter, exit: null, state: null, cleanUp: null, onExited: null };
    value = first1.get(arg0);
    if (value == null) {
      value = point;
    }
    obj.exit = value;
    obj.state = state;
    obj.cleanUp = cleanUp;
    obj.onExited = onExited;
    return closure_2_11(StatusLayer, obj, arg0);
  }, items9);
  obj24.children = closure_11(obj6(obj6[18]).TransitionGroup, {
    items: memo,
    renderItem: callback1,
    getItemKey: getStatusItemKey,
  });
  return closure_11(closure_5, obj24);
});
