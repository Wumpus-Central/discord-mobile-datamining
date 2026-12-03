// discord_app/modules/waterwheels/interest/native/InterestGameTray.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1657 from "../../../../../_runtime/metro/01657__.js";
import _mod1710 from "../../../../../_runtime/metro/01710__.js";
import _modDef2711 from "../../Waterwheels.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import LegacyBaseButton from "../../../../../_runtime/06926_LegacyBaseButton.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1657 = _mod1657;

require = fn;
function TrayCover(game) {
  game = game.game;
  _require = game;
  ({ index, count, reduceMotion } = game);
  importDefault = reduceMotion;
  ({ firstRun, onExit } = game);
  dependencyMap = onExit;
  _slicedToArray = undefined;
  let sum1;
  let sum2;
  let first;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  closure_11 = undefined;
  const tmp = closure_17();
  let num = 56;
  if (count > 3) {
    num = 156;
    if (count <= 5) {
      num = 93;
    }
  }
  const bound = Math.min(num, Math.max(0, game.width - 66 - 2 * PX_8));
  if (count <= 1) {
    _slicedToArray = 0;
    const _Math = Math;
    sum = PX_8 + Math.min(nativeDefault.space.PX_16, bound);
    PX_12 = nativeDefault.space.PX_12;
    sum2 = PX_12;
    sum1 = sum;
    let num6 = 0;
    let tmp9 = importDefault;
  } else {
    const _Math2 = Math;
    let result = Math.max(0, index) / (count - 1);
    let num5 = 6;
    if (count > 3) {
      num5 = 7 + ((count - 5) / 5) * 3;
    }
    const diff = 2 * result - 1;
    num6 = diff * num5;
    _slicedToArray = num6;
    sum1 = PX_8 + bound * result;
    sum2 = nativeDefault.space.PX_12 + (1 - diff * diff) * -nativeDefault.space.PX_4;
    tmp9 = importDefault;
  }
  if (firstRun) {
    firstRun = 1 === count;
  }
  first = _slicedToArray(sum1.useState(firstRun), 1)[0];
  sharedValue = require("../../../../../_runtime/metro/01657__.js").useSharedValue(sum1);
  let obj = sum1;
  let obj2 = require("../../../../../_runtime/metro/01657__.js");
  let num7 = 0;
  if (!reduceMotion) {
    num7 = 0;
    if (!first) {
      num7 = PX_12;
    }
  }
  sharedValue1 = require("../../../../../_runtime/metro/01657__.js").useSharedValue(sum2 + num7);
  let obj3 = require("../../../../../_runtime/metro/01657__.js");
  sharedValue2 = require("../../../../../_runtime/metro/01657__.js").useSharedValue(num6);
  const tmp14Result = require("../../../../../_runtime/metro/01657__.js");
  if (reduceMotion) {
    let num8 = 1;
  } else {
    num8 = 0;
  }
  sharedValue3 = require("../../../../../_runtime/metro/01657__.js").useSharedValue(num8);
  closure_11 = tmp19;
  items = [
    num6,
    first,
    index < 0,
    game.id,
    onExit,
    sharedValue3,
    reduceMotion,
    sharedValue2,
    sum1,
    sum2,
    sharedValue,
    sharedValue1,
  ];
  const effect = obj.useEffect(() => {
    if (closure_11) {
      if (!c1) {
        if (first) {
          tmp26(withTimingResult);
          if (closure_11) {
            let num2 = 120;
            if (tmp27) {
              num2 = 0;
            }
            const id = setTimeout(() => _undefined3(id.id), num2);
            return () => clearTimeout(closure_0);
          }
        }
        let num = 1;
        if (closure_11) {
          num = 0;
        }
        withTimingResult = _undefined(_undefined3[10]).withTiming(num, { duration: 120 });
        const obj4 = _undefined(_undefined3[10]);
      }
      const _Number = Number;
      withTimingResult = Number(!closure_11);
    } else {
      if (c1) {
        let withSpringResult = sum1;
      } else {
        withSpringResult = _undefined(_undefined3[8]).withSpring(sum1, _undefined(_undefined3[9]).springStandard);
        const obj = _undefined(_undefined3[8]);
      }
      const result = sharedValue.set(withSpringResult);
      if (c1) {
        let withSpringResult1 = sum2;
      } else {
        withSpringResult1 = _undefined(_undefined3[8]).withSpring(sum2, _undefined(_undefined3[9]).springStandard);
        const obj2 = _undefined(_undefined3[8]);
      }
      const result1 = sharedValue1.set(withSpringResult1);
      if (c1) {
        let withTimingResult1 = c3;
      } else {
        withTimingResult1 = _undefined(_undefined3[10]).withTiming(c3, { duration: 120 });
        const obj3 = _undefined(_undefined3[10]);
      }
      const result2 = sharedValue2.set(withTimingResult1);
    }
  }, items);
  const tmp14Result3 = require("../../../../../_runtime/metro/01657__.js");
  const items1 = [closure_18, sharedValue3, sharedValue, sharedValue1, sharedValue2];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp21, tmp22, tmp23, tmp24, tmp25] = items1;
  class InterestGameTrayTsx1 {
    constructor() {
      obj = { opacity: closure_0.get(), transform: null };
      obj1 = { translateX: closure_1.get() };
      items = [, ,];
      items[0] = obj1;
      obj5 = { translateY: closure_2.get() };
      items[1] = obj5;
      obj6 = { rotateZ: "" + closure_3.get() + "deg" };
      items[2] = obj6;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp22, tmp23, tmp24, tmp25];
  InterestGameTrayTsx1.__closure = items2;
  InterestGameTrayTsx1.__workletHash = 3577041238824;
  InterestGameTrayTsx1.__initData = tmp21;
  const animatedStyle = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestGameTrayTsx1);
  let obj4 = {
    style: null,
    pointerEvents: null,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const items3 = [tmp.item, { width: 66, height: 86, zIndex: count - index }, animatedStyle];
  obj4.style = items3;
  let str = "auto";
  if (index < 0) {
    str = "none";
  }
  obj4.pointerEvents = str;
  const tmp14Result4 = require("../../../../../_runtime/metro/01657__.js");
  obj4.children = closure_12(sum2, {
    style: tmp.art,
    children: closure_12(tmp9(18289), { game, width: 66, imageWidth: 66, compact: true }),
  });
  return closure_12(tmp9(1657).View, obj4);
}
const View = fn(17).View;
const InterestGamePickerConstants = fn(18270);
({
  MAX_SELECTIONS: closure_6,
  TRAY_ENTER_MS: metroImportDefault,
  TRAY_HELPER_ENTER: closure_8,
  TRAY_HELPER_ENTER_DELAY_MS: closure_9,
  TRAY_HELPER_ENTER_SCALE: closure_10,
  TRAY_HELPER_EXIT_MS: closure_11,
} = InterestGamePickerConstants);
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
let sum = 86 + nativeDefault.space.PX_24;
const PX_8 = nativeDefault.space.PX_8;
let PX_12 = nativeDefault.space.PX_12;
const createStyles = fn(5154);
let obj2 = {
  tray: { flex: 1, minWidth: 66 + 2 * PX_8 },
  viewportContainer: { flex: 1 },
  editViewportContainer: { overflow: "hidden" },
  viewport: { flex: 1, overflow: "hidden" },
  editViewport: { position: "absolute", bottom: 0, left: 0, right: 0, height: sum },
  item: null,
  art: null,
  helper: null,
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj2.item = { position: "absolute" };
obj2.art = {
  flex: 1,
  overflow: "hidden",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
let obj3 = { flex: 1, minWidth: 66 + 2 * PX_8 };
let obj4 = { position: "absolute" };
let obj5 = {
  flex: 1,
  overflow: "hidden",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj2.helper = {
  position: "absolute",
  alignSelf: "center",
  bottom: 0,
  maxWidth: "100%",
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
};
let closure_17 = createStyles.createStyles(obj2);
let closure_18 = {
  code: '(function InterestGameTrayTsx1(){let[opacity,x,y,rotation]=this.__closure;return{opacity:opacity.get(),transform:[{translateX:x.get()},{translateY:y.get()},{rotateZ:rotation.get()+"deg"}]};})',
};
let closure_20 = {
  code: "(function InterestGameTrayTsx2(event,success){let[scheduleOnRN,onOpenDeck]=this.__closure;if(success&&(event.translationY<-30||event.velocityY<-500)){scheduleOnRN(onOpenDeck);}})",
};
let closure_21 = {
  code: "(function InterestGameTrayTsx3(_event,success){let[scheduleOnRN,onOpenSheet]=this.__closure;if(success){scheduleOnRN(onOpenSheet);}})",
};
let closure_22 = {
  code: "(function InterestGameTrayTsx4(){let[trayHeight]=this.__closure;return{height:trayHeight.get()};})",
};
let closure_23 = {
  code: "(function InterestGameTrayTsx5(finished){let[helperEntrance]=this.__closure;if(finished){helperEntrance.set(0);}})",
};
let closure_24 = {
  code: "(function InterestGameTrayTsx6(){let[helperOpacity,helperEntrance,tokens,TRAY_HELPER_ENTER_SCALE]=this.__closure;return{opacity:helperOpacity.get(),transform:[{translateY:(1-helperEntrance.get())*tokens.space.PX_4},{scale:TRAY_HELPER_ENTER_SCALE+(1-TRAY_HELPER_ENTER_SCALE)*helperEntrance.get()}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTray.tsx");

export default function InterestGameTray(games) {
  games = games.games;
  _require = games;
  const reduceMotion = games.reduceMotion;
  importDefault = reduceMotion;
  const firstRun = games.firstRun;
  dependencyMap = firstRun;
  const onOpenSheet = games.onOpenSheet;
  _slicedToArray = onOpenSheet;
  const onOpenDeck = games.onOpenDeck;
  width = undefined;
  max = undefined;
  let sharedValue2;
  closure_11 = undefined;
  c12 = undefined;
  let onExit;
  let tmp = closure_17();
  [width, max] = onOpenDeck.useState(0);
  closure_7 = tmp5;
  const sharedValue = require("../../../../../_runtime/metro/01657__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01657__.js");
  const tmp2 = _slicedToArray;
  const sharedValue1 = require("../../../../../_runtime/metro/01657__.js").useSharedValue(0);
  let obj3 = require("../../../../../_runtime/metro/01657__.js");
  if (firstRun) {
    let num = closure_14;
  } else {
    num = 0;
  }
  sharedValue2 = require("../../../../../_runtime/metro/01657__.js").useSharedValue(num);
  closure_11 = tmp11;
  const intl = tmp6(1112).intl;
  const stringResult = intl.string(_modDef2711.OiGO6k);
  const intl2 = tmp6(1112).intl;
  let obj5 = { games: null };
  const listFormat = new Intl.ListFormat(tmp6(1112).intl.currentLocale, { type: "conjunction" });
  items = [...games];
  const reversed = items.reverse();
  obj5.games = listFormat.format(reversed.map((name) => name.name));
  const obj4 = require("../../../../../_runtime/metro/01657__.js");
  const intl3 = tmp6(1112).intl;
  const formatToPlainStringResult = intl2.formatToPlainString(_modDef2711["V/fzLc"], obj5);
  const obj6 = { count: games.length, max };
  let items1 = [games.length > 0, onOpenDeck, onOpenSheet];
  let items2 = [firstRun, games.length > 0, reduceMotion, sharedValue2];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = Gesture.Pan().enabled(closure_11);
    const activeOffsetYResult = Gesture.Pan().enabled(closure_11).activeOffsetY(-10);
    items = [closure_20, _mod1710.scheduleOnRN, onOpenDeck];
    c0 = undefined;
    c1 = undefined;
    [tmp4, tmp5, tmp6] = items;
    class InterestGameTrayTsx2 {
      constructor(arg0, arg1) {
        tmp = arg1;
        if (arg1) {
          tmp2 = arg0;
          num = -30;
          tmp3 = arg0.translationY < -30;
          if (!tmp3) {
            num2 = -500;
            tmp3 = arg0.velocityY < -500;
          }
          tmp = tmp3;
        }
        if (tmp) {
          tmp4 = closure_0;
          tmp5 = closure_1;
          tmp6 = closure_0(closure_1);
        }
        return;
      }
    }
    const items1 = [tmp5, tmp6];
    InterestGameTrayTsx2.__closure = items1;
    InterestGameTrayTsx2.__workletHash = 449051662697;
    InterestGameTrayTsx2.__initData = tmp4;
    const failOffsetXResult = Gesture.Pan().enabled(closure_11).activeOffsetY(-10).failOffsetX([-15, 15]);
    const Gesture2 = LegacyBaseButton.Gesture;
    const onEndResult = Gesture.Pan()
      .enabled(closure_11)
      .activeOffsetY(-10)
      .failOffsetX([-15, 15])
      .onEnd(InterestGameTrayTsx2);
    const TapResult = Gesture2.Tap();
    const enabledResult1 = Gesture2.Tap().enabled(closure_11);
    const items2 = [closure_21, _mod1710.scheduleOnRN, c3];
    c0 = undefined;
    c1 = undefined;
    [tmp8, tmp9, tmp10] = items2;
    class InterestGameTrayTsx3 {
      constructor(arg0, arg1) {
        if (arg1) {
          tmp = closure_0;
          tmp2 = closure_1;
          tmp3 = closure_0(closure_1);
        }
        return;
      }
    }
    const items3 = [tmp9, tmp10];
    InterestGameTrayTsx3.__closure = items3;
    InterestGameTrayTsx3.__workletHash = 8735727669052;
    InterestGameTrayTsx3.__initData = tmp8;
    const maxDistanceResult = Gesture2.Tap().enabled(closure_11).maxDistance(10);
    const Gesture3 = LegacyBaseButton.Gesture;
    return Gesture3.Exclusive(
      onEndResult,
      Gesture2.Tap().enabled(closure_11).maxDistance(10).onEnd(InterestGameTrayTsx3),
    );
  }, items1);
  const effect = obj.useEffect(() => {
    if (c2) {
      let num = sum;
    } else {
      num = 0;
    }
    let withTimingResult = num;
    if (!c1) {
      let num2 = 120;
      if (closure_11) {
        num2 = metroImportDefault;
      }
      const obj2 = { duration: num2 };
      withTimingResult = timing_timing.withTiming(num, obj2);
    }
    const result = sharedValue2.set(withTimingResult);
  }, items2);
  const formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2711.v9v0uY, { count: games.length, max });
  let items3 = [closure_22, sharedValue2];
  _require = undefined;
  [tmp19, tmp20] = items3;
  class InterestGameTrayTsx4 {
    constructor() {
      obj = { height: closure_0.get() };
      return obj;
    }
  }
  const items4 = [tmp20];
  InterestGameTrayTsx4.__closure = items4;
  InterestGameTrayTsx4.__workletHash = 7295165934033;
  InterestGameTrayTsx4.__initData = tmp19;
  const items5 = [sharedValue1, sharedValue, reduceMotion, games.length >= 7];
  const animatedStyle = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestGameTrayTsx4);
  const effect1 = obj.useEffect(() => {
    _mod1657.cancelAnimation(sharedValue);
    _mod1657.cancelAnimation(sharedValue1);
    if (c1) {
      const _Number = Number;
      let result = sharedValue.set(Number(closure_7));
      const _Number2 = Number;
      const result1 = sharedValue1.set(Number(closure_7));
    } else if (closure_7) {
      const result2 = set(0);
      const result3 = sharedValue1.set(0);
      const tmpResult = _mod1657;
      const result4 = sharedValue.set(tmpResult.withDelay(React6, timing_timing.withTiming(1, React5)));
      const tmpResult5 = timing_timing;
      const tmpResult6 = _mod1657;
      const result5 = sharedValue1.set(tmpResult6.withDelay(React6, timing_timing.withTiming(1, React5)));
      const tmpResult7 = timing_timing;
    } else {
      const tmpResult8 = timing_timing;
      const obj5 = { duration };
      items = [closure_23, sharedValue1];
      c0 = undefined;
      [tmp9, tmp10] = items;
      class InterestGameTrayTsx5 {
        constructor(arg0) {
          if (arg0) {
            tmp = closure_0;
            num = 0;
            result = closure_0.set(0);
          }
          return;
        }
      }
      const items1 = [tmp10];
      InterestGameTrayTsx5.__closure = items1;
      InterestGameTrayTsx5.__workletHash = 9783758395669;
      InterestGameTrayTsx5.__initData = tmp9;
      const result6 = set(tmpResult8.withTiming(0, obj5, "respect-motion-settings", InterestGameTrayTsx5));
    }
  }, items5);
  const tmp6Result = require("../../../../../_runtime/metro/01657__.js");
  const items6 = [closure_24, sharedValue, sharedValue1, nativeDefault, sharedValue2];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27] = items6;
  class InterestGameTrayTsx6 {
    constructor() {
      obj = { opacity: closure_0.get(), transform: null };
      obj1 = { translateY: (1 - closure_1.get()) * closure_2.space.PX_4 };
      items = [,];
      items[0] = obj1;
      obj4 = { scale: null };
      diff = 1 - closure_3;
      obj4.scale = closure_3 + diff * closure_1.get();
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items7 = [tmp24, tmp25, tmp26, tmp27];
  InterestGameTrayTsx6.__closure = items7;
  InterestGameTrayTsx6.__workletHash = 12627776754807;
  InterestGameTrayTsx6.__initData = tmp23;
  const animatedStyle1 = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestGameTrayTsx6);
  const tmp6Result2 = require("../../../../../_runtime/metro/01657__.js");
  [tmp30, tmp31] = tmp2(onOpenDeck.useState({ games, displayed: games }), 2);
  c12 = tmp31;
  if (tmp30.games !== games) {
    const obj7 = { games, displayed: null };
    let displayed = tmp30.displayed;
    const items8 = [];
    HermesBuiltin.arraySpread(
      games,
      HermesBuiltin.arraySpread(
        displayed.filter((item) => !_undefined.some((id) => id.id === item.id)),
        0,
      ),
    );
    obj7.displayed = items8;
    tmp31(obj7);
  }
  onExit = obj.useCallback((arg0) => {
    closure_0 = arg0;
    return _undefined3((games) => {
      games = games.games;
      let tmp = games;
      if (!games.some((id) => id.id === closure_1_0)) {
        const obj = {};
        const merged = Object.assign(games);
        const displayed = games.displayed;
        obj.displayed = displayed.filter((id) => id.id !== closure_1_0);
        tmp = obj;
      }
      return tmp;
    });
  }, []);
  const obj8 = { gesture: memo, children: null };
  const obj9 = {
    style: null,
    onLayout(nativeEvent) {
      return closure_6(nativeEvent.nativeEvent.layout.width);
    },
    accessible: games.length > 0,
    accessibilityRole: "button",
    accessibilityLabel: "" + stringResult + ". " + formatToPlainStringResult + ". " + formatToPlainStringResult1,
    accessibilityActions: null,
    onAccessibilityAction: null,
    children: null,
  };
  const items9 = [tmp.tray, animatedStyle];
  obj9.style = items9;
  const items10 = [{ name: "activate", label: stringResult }];
  const obj10 = { name: "expand", label: null };
  const intl4 = tmp6(1112).intl;
  obj10.label = intl4.string(require("util").t.dcl9MQ);
  items10[1] = obj10;
  obj9.accessibilityActions = items10;
  obj9.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
    nativeEvent = nativeEvent.nativeEvent;
    if ("activate" === nativeEvent.actionName) {
      _undefined2();
    } else if ("expand" === nativeEvent.actionName) {
      onOpenDeck();
    }
  };
  const items11 = [tmp.viewportContainer];
  let editViewportContainer = !firstRun;
  if (!firstRun) {
    editViewportContainer = tmp.editViewportContainer;
  }
  const obj11 = { style: items11, pointerEvents: null, children: null };
  items11[1] = editViewportContainer;
  let str = "none";
  let str2 = "none";
  if (games.length > 0) {
    str2 = "auto";
  }
  obj11.pointerEvents = str2;
  const items12 = [tmp.viewport];
  let editViewport = !firstRun;
  if (!firstRun) {
    editViewport = tmp.editViewport;
  }
  const obj12 = {
    style: items12,
    pointerEvents: null,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  items12[1] = editViewport;
  if (games.length > 0) {
    str = "auto";
  }
  obj12.pointerEvents = str;
  let mapped = width > 0;
  if (mapped) {
    const displayed1 = tmp30.displayed;
    mapped = displayed1.map((game) => {
      const findIndexResult = _undefined.findIndex((id) => id.id === game.id);
      const obj = { game, index: null, count: null, width: null, reduceMotion: null, firstRun: null, onExit: null };
      let num = -1;
      if (findIndexResult >= 0) {
        num = _undefined.length - 1 - findIndexResult;
      }
      obj.index = num;
      obj.count = _undefined.length;
      obj.width = width;
      obj.reduceMotion = reduceMotion;
      obj.firstRun = firstRun;
      obj.onExit = onExit;
      return application_id(TrayCover, obj, game.id);
    });
  }
  obj12.children = mapped;
  obj11.children = c12(width, obj12);
  const items13 = [c12(width, obj11)];
  const obj13 = {
    pointerEvents: "none",
    style: null,
    accessibilityElementsHidden: games.length < 7,
    importantForAccessibility: null,
    children: null,
  };
  const items14 = [tmp.helper, animatedStyle1];
  obj13.style = items14;
  let str3 = "no-hide-descendants";
  if (games.length >= 7) {
    str3 = "auto";
  }
  obj13.importantForAccessibility = str3;
  const obj14 = { variant: "body-xs/medium", color: "text-default", accessibilityLabel: null, children: null };
  const intl5 = tmp6(1112).intl;
  obj14.accessibilityLabel = intl5.formatToPlainString(_modDef2711.v9v0uY, { count: games.length, max });
  const intl6 = tmp6(1112).intl;
  obj14.children = intl6.format(_modDef2711["8g6QdR"], { count: games.length, max });
  obj13.children = c12(require("Text/Text").Text, obj14);
  items13[1] = c12(_modDef1657.View, obj13);
  obj9.children = items13;
  obj8.children = onExit(_modDef1657.View, obj9);
  return c12(require("LegacyBaseButton").GestureDetector, obj8);
}
