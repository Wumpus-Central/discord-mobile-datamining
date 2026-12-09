// discord_app/modules/waterwheels/interest/native/InterestGameTray.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../../_runtime/metro/01712__.js";
import _modDef2685 from "../../Waterwheels.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import LegacyBaseButton from "../../../../../_runtime/06984_LegacyBaseButton.js";
import GameCoverDefault from "../../native/GameCover.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1659 = _mod1659;

require = fn;
function playfulPileFrame(arg0, count, width) {
  let num = 1;
  if (count > 1) {
    num = 3;
    if (count > 3) {
      num = 10;
      if (count <= 5) {
        num = 5;
      }
    }
  }
  let num4 = 0;
  if (count > 1) {
    num4 = (arg0 / (count - 1)) * (arr.length - 1);
  }
  const tmp = obj[num][Math.floor(Math, num4)];
  let num5 = 0;
  if (count > 1) {
    num5 = (arg0 / (count - 1)) * 2 - 1;
  }
  const bound = Math.max(0, Math.min(1, (count - 5) / 5));
  if (count > 3) {
    const sum = 7 + 3 * bound;
  }
  if (10 !== count) {
    let num11 = 3;
    if (count > 3) {
      num11 = 4 - bound;
    }
    let num13 = -3;
    if (count > 3) {
      num13 = -2 - 4 * bound;
    }
    let num16 = 1;
    if (count > 5) {
      num16 = (93 + 62 * bound) / 156;
    }
    const _Math = Math;
    const point = {
      x:
        PX_8 +
        (tmp + (num4 % 1) * (arr[Math.ceil(Math, num4)] - tmp) - PX_8) *
          Math.min(num16, Math.max(0, width - 182) / 220),
      y: null,
      rotation: null,
    };
    let num22 = -9;
    if (1 !== count) {
      num22 = num13 - num11 * (1 - num5 * num5);
    }
    point.y = num22;
    let num23 = 0;
    if (1 !== count) {
      num23 = tmp4;
    }
    point.rotation = num23;
    return point;
  } else if (arg0 < 5) {
    let diff = 10 - 2 * arg0;
  } else {
    diff = -2 - 2 * (arg0 - 5);
  }
}
function trayPilePose(arg0, count, width, centered) {
  const tmp2 = playfulPileFrame(arg0, count, width);
  if (centered) {
    tmp2.x = width / 2 - 33 + 1.2 * (tmp2.x - playfulPileFrame((count - 1) / 2, count, width).x);
    tmp2.rotation = tmp2.rotation * 1.2;
  } else {
    tmp2.x = tmp2.x + (PX_12 + 0.05 * (tmp2.x - PX_8));
  }
  const result = (tmp2.rotation * Math.PI) / 180;
  obj = { centerX: null, halfWidth: null, halfHeight: null, y: null, rotation: null };
  const diff = tmp2.x - React6;
  const result1 = c17 * Math.cos(result);
  obj.centerX = diff + (result1 - metroImportDefault * Math.sin(result)) / 2;
  const result2 = c17 * Math.abs(Math.cos(result));
  obj.halfWidth = (result2 + metroImportDefault * Math.abs(Math.sin(result))) / 2;
  const result3 = c17 * Math.abs(Math.sin(result));
  obj.halfHeight = (result3 + metroImportDefault * Math.abs(Math.cos(result))) / 2;
  ({ y: obj.y, rotation: obj.rotation } = tmp2);
  return obj;
}
function TrayCover(game) {
  game = game.game;
  _require = game;
  ({ index, count } = game);
  importDefault = count;
  ({ coverImageWidth, pileCompression, reduceMotion } = game);
  dependencyMap = reduceMotion;
  ({ firstRun, onExit } = game);
  _slicedToArray = onExit;
  height = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  closure_13 = undefined;
  let num4;
  let ref;
  ({ width, trayWidth, pileTop, pileVerticalShift, centered } = game);
  const tmp = closure_21();
  const tmp2 = trayPilePose(Math.max(0, index), count, width, centered);
  let diff = pileCompression.anchor + (tmp2.centerX - pileCompression.anchor) * pileCompression.scale - 33;
  noop = diff;
  const rotation = tmp2.rotation;
  c5 = rotation;
  const sum = pileTop + tmp2.y + pileVerticalShift;
  c6 = sum;
  if (firstRun) {
    firstRun = 1 === count;
  }
  const first = _slicedToArray(noop.useState(firstRun), 1)[0];
  height = first;
  sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(diff);
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(sum);
  let obj3 = require("../../../../../_runtime/metro/01659__.js");
  sharedValue2 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(rotation);
  let obj4 = require("../../../../../_runtime/metro/01659__.js");
  if (reduceMotion) {
    let num2 = 0;
  } else {
    num2 = 30;
  }
  sharedValue3 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num2);
  let obj5 = require("../../../../../_runtime/metro/01659__.js");
  if (reduceMotion) {
    let num3 = 1;
  } else {
    num3 = 0;
  }
  sharedValue4 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num3);
  closure_13 = tmp13;
  num4 = 45;
  if (count <= 1) {
    num4 = 170;
  }
  ref = obj.useRef(true);
  items = [
    rotation,
    count,
    first,
    index < 0,
    game.id,
    sharedValue3,
    onExit,
    sharedValue4,
    reduceMotion,
    sharedValue2,
    num4,
    diff,
    sum,
    sharedValue,
    sharedValue1,
  ];
  const effect = obj.useEffect(() => {
    if (closure_13) {
      ref.current = true;
      let num6 = 0;
      if (!_undefined2) {
        num6 = _undefined(_undefined2[8]).withTiming(35, { duration: 160 });
        const obj8 = _undefined(_undefined2[8]);
      }
      const result = sharedValue3.set(num6);
      let num8 = 0;
      if (!_undefined2) {
        num8 = _undefined(_undefined2[8]).withTiming(0, { duration: 160 });
        const obj9 = _undefined(_undefined2[8]);
      }
      const result1 = sharedValue4.set(num8);
      let num9 = 180;
      if (_undefined2) {
        num9 = 0;
      }
      const id = setTimeout(() => closure_1_3(id.id), num9);
      return () => clearTimeout(closure_0);
    } else {
      if (_undefined2) {
        let withTimingResult = c4;
      } else {
        withTimingResult = _undefined(_undefined2[8]).withTiming(c4, { duration: 300 });
        obj = _undefined(_undefined2[8]);
      }
      const result2 = sharedValue.set(withTimingResult);
      if (_undefined2) {
        let withTimingResult1 = c6;
      } else {
        withTimingResult1 = _undefined(_undefined2[8]).withTiming(c6, { duration: 300 });
        const obj2 = _undefined(_undefined2[8]);
      }
      const result3 = sharedValue1.set(withTimingResult1);
      if (_undefined2) {
        let withDelayResult = c5;
      } else {
        const obj3 = _undefined(_undefined2[7]);
        withDelayResult = obj3.withDelay(num4, _undefined(_undefined2[8]).withTiming(c5, { duration: 300 }));
        const obj4 = _undefined(_undefined2[8]);
      }
      const result4 = sharedValue2.set(withDelayResult);
      if (!_undefined2) {
        if (!c7) {
          if (ref.current) {
            tmp24.current = false;
            const withTimingResult2 = _undefined(_undefined2[8]).withTiming(0, { duration: 260 });
            let withDelayResult1 = withTimingResult2;
            if (c1 > 1) {
              withDelayResult1 = _undefined(_undefined2[7]).withDelay(num4, withTimingResult2);
              const obj6 = _undefined(_undefined2[7]);
            }
            const result5 = sharedValue3.set(withDelayResult1);
            const obj5 = _undefined(_undefined2[8]);
            const result6 = sharedValue4.set(_undefined(_undefined2[8]).withTiming(1, { duration: 160 }));
            const obj7 = _undefined(_undefined2[8]);
          }
        }
      }
      const result7 = sharedValue3.set(0);
      const result8 = sharedValue4.set(1);
    }
  }, items);
  const tmp6Result = require("../../../../../_runtime/metro/01659__.js");
  const items1 = [closure_24, sharedValue2, , , , , , ,];
  let tmp15 = c17;
  items1[2] = c17;
  items1[3] = height;
  items1[4] = trayWidth;
  items1[5] = sharedValue4;
  items1[6] = sharedValue;
  items1[7] = sharedValue1;
  items1[8] = sharedValue3;
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  height = undefined;
  [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items1;
  class InterestGameTrayTsx1 {
    constructor() {
      result = (closure_0.get() * Math.PI) / 180;
      result1 = closure_1 * Math.abs(Math.cos(result));
      result2 = (result1 + closure_2 * Math.abs(Math.sin(result))) / 2;
      obj = { opacity: closure_4.get(), transform: null };
      obj1 = { translateX: null };
      result3 = closure_1 / 2;
      diff = closure_3 - result2;
      result4 = closure_1 / 2;
      obj1.translateX = Math.max(result2 - result3, Math.min(diff - result4, closure_5.get()));
      items = [, ,];
      items[0] = obj1;
      obj5 = { translateY: null };
      value = closure_6.get();
      obj5.translateY = value + closure_7.get();
      items[1] = obj5;
      obj6 = { rotateZ: "" + closure_0.get() + "deg" };
      items[2] = obj6;
      obj.transform = items;
      return obj;
    }
  }
  const items2 = [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25];
  InterestGameTrayTsx1.__closure = items2;
  InterestGameTrayTsx1.__workletHash = 992438485925;
  InterestGameTrayTsx1.__initData = tmp17;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(InterestGameTrayTsx1);
  let obj6 = {
    style: null,
    pointerEvents: null,
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const items3 = [tmp.item, { width: tmp15, height, zIndex: count - index }, animatedStyle];
  obj6.style = items3;
  let str = "auto";
  if (index < 0) {
    str = "none";
  }
  obj6.pointerEvents = str;
  let obj7 = { style: tmp.art, children: null };
  let obj8 = { game, width: tmp15, imageWidth: null, compact: true };
  const tmp29 = c5;
  const tmp6Result2 = require("../../../../../_runtime/metro/01659__.js");
  if (coverImageWidth > 0) {
    tmp15 = coverImageWidth;
  }
  obj8.imageWidth = tmp15;
  obj7.children = ref(GameCoverDefault, obj8);
  obj6.children = ref(tmp29, obj7);
  return ref(_modDef1659.View, obj6);
}
const View = fn(17).View;
const InterestGamePickerConstants = fn(18501);
({
  MAX_SELECTIONS: closure_6,
  INTEREST_GAME_TRAY_CARD_HEIGHT: metroImportDefault,
  INTEREST_GAME_TRAY_HEIGHT,
} = InterestGamePickerConstants);
({
  SCREEN_HORIZONTAL_PADDING: closure_9,
  TRAY_ENTER_MS: closure_10,
  TRAY_HELPER_ENTER: closure_11,
  TRAY_HELPER_ENTER_DELAY_MS: closure_12,
  TRAY_HELPER_ENTER_SCALE: map1,
  TRAY_HELPER_EXIT_MS: closure_14,
} = InterestGamePickerConstants);
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16 } = jsxProd);
let c17 = 66;
const PX_8 = nativeDefault.space.PX_8;
let obj = { 1: null, 3: [24], 5: null, 10: [8, 33, 64] };
obj[5] = [8, 35, 56, 76, 101];
obj[10] = [8, 30, 49, 65, 79, 92, 106, 123, 142, 164];
const PX_12 = nativeDefault.space.PX_12;
const createStyles = fn(5204);
let obj3 = {
  tray: { flex: 1, minWidth: 66 + 2 * PX_8 },
  viewportContainer: { flex: 1 },
  viewport: { flex: 1 },
  editViewportContainer: { marginBottom: -30 },
  editViewport: { position: "absolute", bottom: 30, left: 0, right: 0, height: INTEREST_GAME_TRAY_HEIGHT },
  item: null,
  art: null,
  helper: null,
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3.item = {
  position: "absolute",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
let obj4 = { flex: 1, minWidth: 66 + 2 * PX_8 };
let obj5 = {
  position: "absolute",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
obj3.art = {
  flex: 1,
  overflow: "hidden",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
let obj6 = {
  flex: 1,
  overflow: "hidden",
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3.helper = {
  position: "absolute",
  alignSelf: "center",
  bottom: 0,
  maxWidth: "100%",
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
};
let closure_21 = createStyles.createStyles(obj3);
let closure_24 = {
  code: '(function InterestGameTrayTsx1(){let[rotation,CARD_WIDTH,INTEREST_GAME_TRAY_CARD_HEIGHT,trayWidth,opacity,x,y,landing]=this.__closure;const angleRadians=rotation.get()*Math.PI/180;const halfWidth=(CARD_WIDTH*Math.abs(Math.cos(angleRadians))+INTEREST_GAME_TRAY_CARD_HEIGHT*Math.abs(Math.sin(angleRadians)))/2;const minX=halfWidth-CARD_WIDTH/2;const maxX=trayWidth-halfWidth-CARD_WIDTH/2;return{opacity:opacity.get(),transform:[{translateX:Math.max(minX,Math.min(maxX,x.get()))},{translateY:y.get()+landing.get()},{rotateZ:rotation.get()+"deg"}]};})',
};
let closure_26 = {
  code: "(function InterestGameTrayTsx2(_event,success){let[scheduleOnRN,onOpenSheet]=this.__closure;if(success){scheduleOnRN(onOpenSheet);}})",
};
let closure_27 = {
  code: "(function InterestGameTrayTsx3(){let[trayHeight]=this.__closure;return{height:trayHeight.get()};})",
};
let closure_28 = {
  code: "(function InterestGameTrayTsx4(){let[hasGames,trayHeight,INTEREST_GAME_TRAY_HEIGHT]=this.__closure;return{overflow:!hasGames&&trayHeight.get()<INTEREST_GAME_TRAY_HEIGHT?'hidden':'visible'};})",
};
let closure_29 = {
  code: "(function InterestGameTrayTsx5(finished){let[helperEntrance]=this.__closure;if(finished){helperEntrance.set(0);}})",
};
let closure_30 = {
  code: "(function InterestGameTrayTsx6(){let[helperOpacity,helperEntrance,tokens,TRAY_HELPER_ENTER_SCALE]=this.__closure;return{opacity:helperOpacity.get(),transform:[{translateY:(1-helperEntrance.get())*tokens.space.PX_4},{scale:TRAY_HELPER_ENTER_SCALE+(1-TRAY_HELPER_ENTER_SCALE)*helperEntrance.get()}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTray.tsx");

export default function InterestGameTray(games) {
  games = games.games;
  _require = games;
  ({ selectionEmpty, coverImageWidth: c1, selectionCount, reduceMotion } = games);
  dependencyMap = reduceMotion;
  const firstRun = games.firstRun;
  _slicedToArray = firstRun;
  let flag = games.centered;
  if (flag === undefined) {
    flag = false;
  }
  const onOpenSheet = games.onOpenSheet;
  max = undefined;
  closure_7 = undefined;
  c9 = undefined;
  let pileVerticalShift;
  let pileCompression;
  closure_12 = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  closure_16 = undefined;
  c17 = undefined;
  let onExit;
  let tmp = closure_21();
  [max, closure_7] = flag.useState(0);
  const width = useWindowDimensionsDefault({ ignoreKeyboard: true }).width;
  let num = 111;
  let sum = width + Math.max(useSafeAreaInsetsDefault().bottom, nativeDefault.space.PX_16);
  if (flag) {
    num = 113;
  }
  let diff = sum - num;
  c9 = diff;
  items = [games.length, width, flag, diff];
  pileVerticalShift = obj.useMemo(() => {
    let bound;
    let num = -Infinity;
    let num2 = Infinity;
    let num3 = 0;
    let num4 = -Infinity;
    let num5 = Infinity;
    if (0 < Math.max(1, _undefined.length)) {
      do {
        let tmp9 = trayPilePose(num3, length, width, flag);
        let sum = c9 + tmp9.y + metroImportDefault / 2;
        let _Math = Math;
        num2 = Math.min(num2, sum - tmp9.halfHeight);
        let _Math2 = Math;
        num = Math.max(num, sum + tmp9.halfHeight);
        num3 = num3 + 1;
        let _Math3 = Math;
        num4 = num;
        num5 = num2;
        bound = Math.max(1, length);
      } while (num3 < bound);
    }
    return Math.max(-num5, Math.min(0, INTEREST_GAME_TRAY_HEIGHT - num4));
  }, items);
  let items1 = [games.length, width, max, flag];
  pileCompression = obj.useMemo(
    () =>
      (function trayPileCompression(length, width, arg2, flag) {
        closure_0 = length;
        closure_1 = width;
        closure_2 = flag;
        const arr = Array.from({ length: Math.max(1, length) }, (arg0, arg1) =>
          closure_2_23(arg1, closure_0, closure_1, closure_2),
        );
        items = [...arr.map((halfWidth) => halfWidth.halfWidth)];
        const applyResult = Math.max.apply(items);
        if (flag) {
          const result = arg2 / 2;
        } else {
          const _Math = Math;
          const _Math2 = Math;
          const bound = Math.max(applyResult, Math.min(arg2 - applyResult, arr[0].centerX));
        }
        arr[Symbol.iterator]();
      })(_undefined.length, width, first, flag),
    items1,
  );
  let tmp10 = games.length > 0;
  if (tmp10) {
    tmp10 = selectionCount >= 7;
  }
  closure_12 = tmp10;
  sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj2 = require("../../../../../_runtime/metro/01659__.js");
  const tmp2 = _slicedToArray;
  sharedValue1 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  let obj3 = require("../../../../../_runtime/metro/01659__.js");
  if (firstRun) {
    let num3 = tmp7;
  } else {
    num3 = 0;
  }
  sharedValue2 = require("../../../../../_runtime/metro/01659__.js").useSharedValue(num3);
  closure_16 = tmp15;
  let str = "none";
  if (games.length > 0) {
    let str2 = "auto";
    if (flag) {
      str2 = "box-none";
    }
    str = str2;
  }
  const intl = tmp11(1113).intl;
  const stringResult = intl.string(_modDef2685.OiGO6k);
  const intl2 = tmp11(1113).intl;
  let obj5 = { games: null };
  const listFormat = new Intl.ListFormat(tmp11(1113).intl.currentLocale, { type: "conjunction" });
  const items2 = [...games];
  const reversed = items2.reverse();
  obj5.games = listFormat.format(reversed.map((name) => name.name));
  const obj4 = require("../../../../../_runtime/metro/01659__.js");
  const intl3 = tmp11(1113).intl;
  const formatToPlainStringResult = intl2.formatToPlainString(_modDef2685["V/fzLc"], obj5);
  const obj6 = { count: selectionCount, max };
  const items3 = [games.length > 0, onOpenSheet];
  const items4 = [firstRun, games.length > 0, reduceMotion, sharedValue2];
  const memo = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const TapResult = Gesture.Tap();
    const enabledResult = Gesture.Tap().enabled(closure_16);
    items = [closure_26, _mod1712.scheduleOnRN, onOpenSheet];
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
    return Gesture.Tap().enabled(closure_16).maxDistance(10).onEnd(InterestGameTrayTsx2);
  }, items3);
  const effect = obj.useEffect(() => {
    if (c3) {
      let num = INTEREST_GAME_TRAY_HEIGHT;
    } else {
      num = 0;
    }
    let withTimingResult = num;
    if (!c2) {
      let num2 = 180;
      if (closure_16) {
        num2 = refs;
      }
      const obj2 = { duration: num2 };
      withTimingResult = timing_timing.withTiming(num, obj2);
    }
    const result = sharedValue2.set(withTimingResult);
  }, items4);
  const formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2685.v9v0uY, { count: selectionCount, max });
  const items5 = [closure_27, sharedValue2];
  _require = undefined;
  [tmp22, tmp23] = items5;
  class InterestGameTrayTsx3 {
    constructor() {
      obj = { height: closure_0.get() };
      return obj;
    }
  }
  const items6 = [tmp23];
  InterestGameTrayTsx3.__closure = items6;
  InterestGameTrayTsx3.__workletHash = 11524508386358;
  InterestGameTrayTsx3.__initData = tmp22;
  const animatedStyle = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(InterestGameTrayTsx3);
  const tmp11Result = require("../../../../../_runtime/metro/01659__.js");
  const items7 = [closure_28, games.length > 0, sharedValue2, width];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp25, tmp26, tmp27, tmp28] = items7;
  class InterestGameTrayTsx4 {
    constructor() {
      overflow = "visible";
      if (!closure_0) {
        tmp = closure_1;
        tmp2 = closure_2;
        overflow = "visible";
        if (closure_1.get() < closure_2) {
          overflow = "hidden";
        }
      }
      return { overflow };
    }
  }
  const items8 = [tmp26, tmp27, tmp28];
  InterestGameTrayTsx4.__closure = items8;
  InterestGameTrayTsx4.__workletHash = 17026634623886;
  InterestGameTrayTsx4.__initData = tmp25;
  const items9 = [sharedValue1, sharedValue, reduceMotion, tmp10];
  const animatedStyle1 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(InterestGameTrayTsx4);
  const effect1 = obj.useEffect(() => {
    _mod1659.cancelAnimation(sharedValue);
    _mod1659.cancelAnimation(sharedValue1);
    if (c2) {
      const _Number = Number;
      let result = sharedValue.set(Number(closure_12));
      const _Number2 = Number;
      const result1 = sharedValue1.set(Number(closure_12));
    } else if (closure_12) {
      const result2 = set(0);
      const result3 = sharedValue1.set(0);
      const tmpResult = _mod1659;
      const result4 = sharedValue.set(tmpResult.withDelay(application_id, timing_timing.withTiming(1, closure_2_11)));
      const tmpResult5 = timing_timing;
      const tmpResult6 = _mod1659;
      const result5 = sharedValue1.set(tmpResult6.withDelay(application_id, timing_timing.withTiming(1, closure_2_11)));
      const tmpResult7 = timing_timing;
    } else {
      const tmpResult8 = timing_timing;
      const obj5 = { duration };
      items = [closure_29, sharedValue1];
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
  }, items9);
  const tmp11Result3 = require("../../../../../_runtime/metro/01659__.js");
  const items10 = [closure_30, sharedValue, sharedValue1, nativeDefault, sharedValue];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  [tmp31, tmp32, tmp33, tmp34, tmp35] = items10;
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
  const items11 = [tmp32, tmp33, tmp34, tmp35];
  InterestGameTrayTsx6.__closure = items11;
  InterestGameTrayTsx6.__workletHash = 12627776754807;
  InterestGameTrayTsx6.__initData = tmp31;
  const animatedStyle2 = require("../../../../../_runtime/metro/01659__.js").useAnimatedStyle(InterestGameTrayTsx6);
  const tmp11Result4 = require("../../../../../_runtime/metro/01659__.js");
  [tmp38, tmp39] = tmp2(flag.useState({ games, selectionEmpty, displayed: games }), 2);
  c17 = tmp39;
  if (tmp38.games !== games) {
    const obj7 = { games, selectionEmpty, displayed: null };
    let tmp41 = games;
    if (!tmp40) {
      let displayed = tmp38.displayed;
      const items12 = [];
      HermesBuiltin.arraySpread(
        games,
        HermesBuiltin.arraySpread(
          displayed.filter((item) => !_undefined.some((id) => id.id === item.id)),
          0,
        ),
      );
      tmp41 = items12;
    }
    obj7.displayed = tmp41;
    tmp39(obj7);
    tmp40 = tmp38.selectionEmpty && !selectionEmpty;
  }
  onExit = obj.useCallback((arg0) => {
    closure_0 = arg0;
    return _undefined2((games) => {
      games = games.games;
      let tmp = games;
      if (!games.some((id) => id.id === closure_1_0)) {
        obj = {};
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
    pointerEvents: null,
    onLayout: null,
    accessible: null,
    accessibilityRole: "button",
    accessibilityLabel: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    children: null,
  };
  const items13 = [tmp.tray, animatedStyle];
  obj9.style = items13;
  let str3 = "auto";
  if (flag) {
    str3 = "box-none";
  }
  obj9.pointerEvents = str3;
  obj9.onLayout = function onLayout(nativeEvent) {
    return closure_7(nativeEvent.nativeEvent.layout.width);
  };
  obj9.accessible = games.length > 0;
  obj9.accessibilityLabel = "" + stringResult + ". " + formatToPlainStringResult + ". " + formatToPlainStringResult1;
  const items14 = [{ name: "activate", label: stringResult }];
  obj9.accessibilityActions = items14;
  obj9.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
    if ("activate" === nativeEvent.nativeEvent.actionName) {
      onOpenSheet();
    }
  };
  const items15 = [tmp.viewportContainer, ,];
  let editViewportContainer = !firstRun;
  if (!firstRun) {
    editViewportContainer = tmp.editViewportContainer;
  }
  items15[1] = editViewportContainer;
  let tmp49 = !firstRun;
  if (!firstRun) {
    tmp49 = animatedStyle1;
  }
  const obj10 = { style: items15, pointerEvents: str, children: null };
  items15[2] = tmp49;
  const items16 = [tmp.viewport];
  let editViewport = !firstRun;
  if (!firstRun) {
    editViewport = tmp.editViewport;
  }
  const obj11 = {
    style: items16,
    pointerEvents: str,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  items16[1] = editViewport;
  let mapped = max > 0;
  if (mapped) {
    const displayed1 = tmp38.displayed;
    mapped = displayed1.map((game) => {
      const findIndexResult = _undefined.findIndex((id) => id.id === game.id);
      obj = {
        game,
        index: null,
        count: null,
        width: null,
        coverImageWidth: null,
        trayWidth: null,
        pileCompression: null,
        pileTop: null,
        pileVerticalShift: null,
        reduceMotion: null,
        firstRun: null,
        centered: null,
        onExit: null,
      };
      let num = -1;
      if (findIndexResult >= 0) {
        num = _undefined.length - 1 - findIndexResult;
      }
      obj.index = num;
      obj.count = _undefined.length;
      obj.width = width;
      obj.coverImageWidth = coverImageWidth;
      obj.trayWidth = trayWidth;
      obj.pileCompression = pileCompression;
      obj.pileTop = pileTop;
      obj.pileVerticalShift = pileVerticalShift;
      obj.reduceMotion = reduceMotion;
      obj.firstRun = firstRun;
      obj.centered = flag;
      obj.onExit = onExit;
      return colors(TrayCover, obj, game.id);
    });
  }
  obj11.children = mapped;
  obj10.children = sharedValue2(onOpenSheet, obj11);
  const items17 = [sharedValue2(_modDef1659.View, obj10)];
  const obj12 = {
    pointerEvents: "none",
    style: null,
    accessibilityElementsHidden: !tmp10,
    importantForAccessibility: null,
    children: null,
  };
  const items18 = [tmp.helper, animatedStyle2];
  obj12.style = items18;
  let str4 = "no-hide-descendants";
  if (tmp10) {
    str4 = "auto";
  }
  obj12.importantForAccessibility = str4;
  const obj13 = { variant: "body-xs/medium", color: "text-default", accessibilityLabel: null, children: null };
  const intl4 = tmp11(1113).intl;
  obj13.accessibilityLabel = intl4.formatToPlainString(_modDef2685.v9v0uY, { count: selectionCount, max });
  const intl5 = tmp11(1113).intl;
  obj13.children = intl5.format(_modDef2685["8g6QdR"], { count: selectionCount, max });
  obj12.children = sharedValue2(require("Text/Text").Text, obj13);
  items17[1] = sharedValue2(_modDef1659.View, obj12);
  obj9.children = items17;
  obj8.children = closure_16(_modDef1659.View, obj9);
  return sharedValue2(require("LegacyBaseButton").GestureDetector, obj8);
}
