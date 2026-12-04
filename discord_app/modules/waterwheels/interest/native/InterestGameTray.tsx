// discord_app/modules/waterwheels/interest/native/InterestGameTray.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _mod1658 from "../../../../../_runtime/metro/01658__.js";
import _mod1711 from "../../../../../_runtime/metro/01711__.js";
import _modDef2712 from "../../Waterwheels.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import LegacyBaseButton from "../../../../../_runtime/06991_LegacyBaseButton.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1658 = _mod1658;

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
  const tmp = closure_18();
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
    const sum = PX_8 + Math.min(nativeDefault.space.PX_16, bound);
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
  sharedValue = require("../../../../../_runtime/metro/01658__.js").useSharedValue(sum1);
  let obj = sum1;
  let obj2 = require("../../../../../_runtime/metro/01658__.js");
  let num7 = 0;
  if (!reduceMotion) {
    num7 = 0;
    if (!first) {
      num7 = PX_12;
    }
  }
  sharedValue1 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(sum2 + num7);
  let obj3 = require("../../../../../_runtime/metro/01658__.js");
  sharedValue2 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(num6);
  const tmp14Result = require("../../../../../_runtime/metro/01658__.js");
  if (reduceMotion) {
    let num8 = 1;
  } else {
    num8 = 0;
  }
  sharedValue3 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(num8);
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
  const tmp14Result3 = require("../../../../../_runtime/metro/01658__.js");
  const items1 = [closure_19, sharedValue3, sharedValue, sharedValue1, sharedValue2];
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
  const animatedStyle = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(InterestGameTrayTsx1);
  let obj4 = {
    style: null,
    pointerEvents: null,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const items3 = [tmp.item, ,];
  const size = { width: 66, height: sharedValue, zIndex: count - index };
  items3[1] = size;
  items3[2] = animatedStyle;
  obj4.style = items3;
  let str = "auto";
  if (index < 0) {
    str = "none";
  }
  obj4.pointerEvents = str;
  const tmp14Result4 = require("../../../../../_runtime/metro/01658__.js");
  obj4.children = closure_14(sum2, {
    style: tmp.art,
    children: closure_14(tmp9(18356), { game, width: 66, imageWidth: 66, compact: true }),
  });
  return closure_14(tmp9(1658).View, obj4);
}
const View = fn(17).View;
const InterestGamePickerConstants = fn(18335);
({
  MAX_SELECTIONS: closure_6,
  INTEREST_GAME_TRAY_CARD_HEIGHT: metroImportDefault,
  INTEREST_GAME_TRAY_HEIGHT,
} = InterestGamePickerConstants);
({
  TRAY_ENTER_MS: closure_9,
  TRAY_HELPER_ENTER: closure_10,
  TRAY_HELPER_ENTER_DELAY_MS: closure_11,
  TRAY_HELPER_ENTER_SCALE: closure_12,
  TRAY_HELPER_EXIT_MS: map1,
} = InterestGamePickerConstants);
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15 } = jsxProd);
const PX_8 = nativeDefault.space.PX_8;
let PX_12 = nativeDefault.space.PX_12;
const createStyles = fn(5218);
let obj2 = {
  tray: { flex: 1, minWidth: 66 + 2 * PX_8 },
  viewportContainer: { flex: 1 },
  viewport: { flex: 1 },
  editViewport: { position: "absolute", bottom: 0, left: 0, right: 0, height: INTEREST_GAME_TRAY_HEIGHT },
  item: null,
  art: null,
  helper: null,
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj2.item = {
  position: "absolute",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
let obj3 = { flex: 1, minWidth: 66 + 2 * PX_8 };
let obj4 = {
  position: "absolute",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
obj2.art = {
  flex: 1,
  overflow: "hidden",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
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
let closure_18 = createStyles.createStyles(obj2);
let closure_19 = {
  code: '(function InterestGameTrayTsx1(){let[opacity,x,y,rotation]=this.__closure;return{opacity:opacity.get(),transform:[{translateX:x.get()},{translateY:y.get()},{rotateZ:rotation.get()+"deg"}]};})',
};
let closure_21 = {
  code: "(function InterestGameTrayTsx2(_event,success){let[scheduleOnRN,onOpenSheet]=this.__closure;if(success){scheduleOnRN(onOpenSheet);}})",
};
let closure_22 = {
  code: "(function InterestGameTrayTsx3(){let[trayHeight]=this.__closure;return{height:trayHeight.get()};})",
};
let closure_23 = {
  code: "(function InterestGameTrayTsx4(){let[trayHeight,INTEREST_GAME_TRAY_HEIGHT]=this.__closure;return{overflow:trayHeight.get()<INTEREST_GAME_TRAY_HEIGHT?'hidden':'visible'};})",
};
let closure_24 = {
  code: "(function InterestGameTrayTsx5(finished){let[helperEntrance]=this.__closure;if(finished){helperEntrance.set(0);}})",
};
let closure_25 = {
  code: "(function InterestGameTrayTsx6(){let[helperOpacity,helperEntrance,tokens,TRAY_HELPER_ENTER_SCALE]=this.__closure;return{opacity:helperOpacity.get(),transform:[{translateY:(1-helperEntrance.get())*tokens.space.PX_4},{scale:TRAY_HELPER_ENTER_SCALE+(1-TRAY_HELPER_ENTER_SCALE)*helperEntrance.get()}]};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTray.tsx");

export default function InterestGameTray(games) {
  games = games.games;
  _require = games;
  ({ selectionCount, reduceMotion } = games);
  importDefault = reduceMotion;
  const firstRun = games.firstRun;
  dependencyMap = firstRun;
  const onOpenSheet = games.onOpenSheet;
  _slicedToArray = onOpenSheet;
  width = undefined;
  closure_5 = undefined;
  max = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  closure_10 = undefined;
  c11 = undefined;
  let onExit;
  let tmp = closure_18();
  [width, closure_5] = width.useState(0);
  let tmp5 = games.length > 0;
  if (tmp5) {
    tmp5 = selectionCount >= 7;
  }
  max = tmp5;
  sharedValue = require("../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01658__.js");
  const tmp2 = _slicedToArray;
  sharedValue1 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  let obj3 = require("../../../../../_runtime/metro/01658__.js");
  if (firstRun) {
    let num2 = sharedValue1;
  } else {
    num2 = 0;
  }
  sharedValue2 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(num2);
  closure_10 = tmp11;
  const intl = tmp6(1113).intl;
  const stringResult = intl.string(_modDef2712.OiGO6k);
  const intl2 = tmp6(1113).intl;
  let obj5 = { games: null };
  const listFormat = new Intl.ListFormat(tmp6(1113).intl.currentLocale, { type: "conjunction" });
  items = [...games];
  const reversed = items.reverse();
  obj5.games = listFormat.format(reversed.map((name) => name.name));
  const obj4 = require("../../../../../_runtime/metro/01658__.js");
  const intl3 = tmp6(1113).intl;
  const formatToPlainStringResult = intl2.formatToPlainString(_modDef2712["V/fzLc"], obj5);
  const obj6 = { count: selectionCount, max };
  let items1 = [games.length > 0, onOpenSheet];
  const items2 = [firstRun, games.length > 0, reduceMotion, sharedValue2];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const TapResult = Gesture.Tap();
    const enabledResult = Gesture.Tap().enabled(closure_10);
    items = [closure_21, _mod1711.scheduleOnRN, c3];
    c0 = undefined;
    c1 = undefined;
    [tmp, tmp2, tmp3] = items;
    class InterestGameTrayTsx2 {
      constructor(arg0, arg1) {
        if (arg1) {
          tmp = closure_0;
          tmp2 = closure_1;
          tmp3 = closure_0(closure_1);
        }
        return;
      }
    }
    const items1 = [tmp2, tmp3];
    InterestGameTrayTsx2.__closure = items1;
    InterestGameTrayTsx2.__workletHash = 13852766574109;
    InterestGameTrayTsx2.__initData = tmp;
    return Gesture.Tap().enabled(closure_10).maxDistance(10).onEnd(InterestGameTrayTsx2);
  }, items1);
  const effect = obj.useEffect(() => {
    if (c2) {
      let num = INTEREST_GAME_TRAY_HEIGHT;
    } else {
      num = 0;
    }
    let withTimingResult = num;
    if (!c1) {
      let num2 = 120;
      if (closure_10) {
        num2 = React6;
      }
      const obj2 = { duration: num2 };
      withTimingResult = timing_timing.withTiming(num, obj2);
    }
    const result = sharedValue2.set(withTimingResult);
  }, items2);
  const formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2712.v9v0uY, { count: selectionCount, max });
  const items3 = [closure_22, sharedValue2];
  _require = undefined;
  [tmp19, tmp20] = items3;
  class InterestGameTrayTsx3 {
    constructor() {
      obj = { height: closure_0.get() };
      return obj;
    }
  }
  const items4 = [tmp20];
  InterestGameTrayTsx3.__closure = items4;
  InterestGameTrayTsx3.__workletHash = 11524508386358;
  InterestGameTrayTsx3.__initData = tmp19;
  const animatedStyle = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(InterestGameTrayTsx3);
  const tmp6Result = require("../../../../../_runtime/metro/01658__.js");
  const items5 = [closure_23, sharedValue2, sharedValue1];
  _require = undefined;
  importDefault = undefined;
  [tmp22, tmp23, tmp24] = items5;
  class InterestGameTrayTsx4 {
    constructor() {
      overflow = "visible";
      if (closure_0.get() < closure_1) {
        overflow = "hidden";
      }
      return { overflow };
    }
  }
  const items6 = [tmp23, tmp24];
  InterestGameTrayTsx4.__closure = items6;
  InterestGameTrayTsx4.__workletHash = 10085260548803;
  InterestGameTrayTsx4.__initData = tmp22;
  const items7 = [sharedValue1, sharedValue, reduceMotion, tmp5];
  const animatedStyle1 = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(InterestGameTrayTsx4);
  const effect1 = obj.useEffect(() => {
    _mod1658.cancelAnimation(sharedValue);
    _mod1658.cancelAnimation(sharedValue1);
    if (c1) {
      const _Number = Number;
      let result = sharedValue.set(Number(closure_6));
      const _Number2 = Number;
      const result1 = sharedValue1.set(Number(closure_6));
    } else if (closure_6) {
      const result2 = set(0);
      const result3 = sharedValue1.set(0);
      const tmpResult = _mod1658;
      const result4 = sharedValue.set(tmpResult.withDelay(closure_2_11, timing_timing.withTiming(1, refs)));
      const tmpResult5 = timing_timing;
      const tmpResult6 = _mod1658;
      const result5 = sharedValue1.set(tmpResult6.withDelay(closure_2_11, timing_timing.withTiming(1, refs)));
      const tmpResult7 = timing_timing;
    } else {
      const tmpResult8 = timing_timing;
      const obj5 = { duration };
      items = [closure_24, sharedValue1];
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
  }, items7);
  const tmp6Result3 = require("../../../../../_runtime/metro/01658__.js");
  const items8 = [closure_25, sharedValue, sharedValue1, nativeDefault, onExit];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp27, tmp28, tmp29, tmp30, tmp31] = items8;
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
  const items9 = [tmp28, tmp29, tmp30, tmp31];
  InterestGameTrayTsx6.__closure = items9;
  InterestGameTrayTsx6.__workletHash = 12627776754807;
  InterestGameTrayTsx6.__initData = tmp27;
  const animatedStyle2 = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(InterestGameTrayTsx6);
  const tmp6Result4 = require("../../../../../_runtime/metro/01658__.js");
  [tmp34, tmp35] = tmp2(width.useState({ games, displayed: games }), 2);
  c11 = tmp35;
  if (tmp34.games !== games) {
    const obj7 = { games, displayed: null };
    let displayed = tmp34.displayed;
    const items10 = [];
    HermesBuiltin.arraySpread(
      games,
      HermesBuiltin.arraySpread(
        displayed.filter((item) => !_undefined.some((id) => id.id === item.id)),
        0,
      ),
    );
    obj7.displayed = items10;
    tmp35(obj7);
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
      return closure_5(nativeEvent.nativeEvent.layout.width);
    },
    accessible: games.length > 0,
    accessibilityRole: "button",
    accessibilityLabel: "" + stringResult + ". " + formatToPlainStringResult + ". " + formatToPlainStringResult1,
    accessibilityActions: null,
    onAccessibilityAction(nativeEvent) {
      if ("activate" === nativeEvent.nativeEvent.actionName) {
        _undefined2();
      }
    },
    children: null,
  };
  const items11 = [tmp.tray, animatedStyle];
  obj9.style = items11;
  const items12 = [{ name: "activate", label: stringResult }];
  obj9.accessibilityActions = items12;
  const items13 = [tmp.viewportContainer];
  let tmp43 = !firstRun;
  if (!firstRun) {
    tmp43 = animatedStyle1;
  }
  const obj10 = { style: items13, pointerEvents: null, children: null };
  items13[1] = tmp43;
  let str = "none";
  let str2 = "none";
  if (games.length > 0) {
    str2 = "auto";
  }
  obj10.pointerEvents = str2;
  const items14 = [tmp.viewport];
  let editViewport = !firstRun;
  if (!firstRun) {
    editViewport = tmp.editViewport;
  }
  const obj11 = {
    style: items14,
    pointerEvents: null,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  items14[1] = editViewport;
  if (games.length > 0) {
    str = "auto";
  }
  obj11.pointerEvents = str;
  let mapped = width > 0;
  if (mapped) {
    const displayed1 = tmp34.displayed;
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
      return gesture(TrayCover, obj, game.id);
    });
  }
  obj11.children = mapped;
  obj10.children = closure_14(closure_5, obj11);
  const items15 = [closure_14(_modDef1658.View, obj10)];
  const obj12 = {
    pointerEvents: "none",
    style: null,
    accessibilityElementsHidden: !tmp5,
    importantForAccessibility: null,
    children: null,
  };
  const items16 = [tmp.helper, animatedStyle2];
  obj12.style = items16;
  let str3 = "no-hide-descendants";
  if (tmp5) {
    str3 = "auto";
  }
  obj12.importantForAccessibility = str3;
  const obj13 = { variant: "body-xs/medium", color: "text-default", accessibilityLabel: null, children: null };
  const intl4 = tmp6(1113).intl;
  obj13.accessibilityLabel = intl4.formatToPlainString(_modDef2712.v9v0uY, { count: selectionCount, max });
  const intl5 = tmp6(1113).intl;
  obj13.children = intl5.format(_modDef2712["8g6QdR"], { count: selectionCount, max });
  obj12.children = closure_14(require("Text/Text").Text, obj13);
  items15[1] = closure_14(_modDef1658.View, obj12);
  obj9.children = items15;
  obj8.children = closure_15(_modDef1658.View, obj9);
  return closure_14(require("LegacyBaseButton").GestureDetector, obj8);
}
