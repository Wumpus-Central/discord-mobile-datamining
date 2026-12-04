// discord_app/modules/waterwheels/interest/native/InterestGamePicker.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1658 from "../../../../../_runtime/metro/01658__.js";
import _modDef2712 from "../../Waterwheels.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import useBackPressHandlerDefault from "../../../routing/native/useBackPressHandler.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import GameAutocompleteUtils from "../../../games/autocomplete/GameAutocompleteUtils.tsx";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import useGame2 from "../../../games/hooks/useGame.tsx";
import useGameRecordsDefault from "../../../games/hooks/useGameRecords.tsx";
import InterestPickerPerformance from "InterestPickerPerformance.tsx";
import InterestTileEdgeDefault from "InterestTileEdge.tsx";
import GameCoverDefault from "../../native/GameCover.tsx";
import useInterestGameSearchDefault from "useInterestGameSearch.tsx";
import InterestReviewGamesSheetDefault from "InterestReviewGamesSheet.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GameStore from "../../../games/GameStore.tsx";

const require = globalThis.__r;
const _modDef1658 = _mod1658;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
const useKeyboardIsOpenDefault = useKeyboardIsOpen;

require = fn;
get_ActivityIndicator = fn(17);
({
  Keyboard: hasOwnProperty,
  PixelRatio: closure_6,
  Pressable: metroImportDefault,
  View: closure_8,
} = get_ActivityIndicator);
const InterestGamePickerConstants = fn(18335);
({
  FIRST_RUN_TRAY_ENTER: closure_11,
  FIRST_RUN_TRAY_EXIT: closure_12,
  FOOTER_BORDER_WIDTH: map1,
  GRID_COLUMNS: closure_14,
  GRID_GAP: closure_15,
  MAX_SELECTIONS: closure_16,
  MIN_SELECTIONS: closure_17,
  SCREEN_HORIZONTAL_PADDING: closure_18,
  GRID_SELECTED_BORDER_WIDTH: closure_19,
  GRID_SELECTED_GAP_WIDTH: closure_20,
  TILE_ASPECT_RATIO: closure_21,
  TRAY_ENTER_MS: closure_22,
  TRAY_EXIT_MS: closure_23,
} = InterestGamePickerConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_25, jsxs: closure_26, Fragment: closure_27 } = jsxProd);
let c28 = "waterwheels-interest-review-games";
const createStyles = fn(5218);
let closure_29 = createStyles.createStyles((borderRadius, minWidth) => {
  const obj = {
    screen: { flex: 1 },
    body: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    header: null,
    skip: null,
    content: null,
    empty: null,
    intro: null,
    subtitle: null,
    search: null,
    searchField: null,
    navLeading: null,
    navTitle: null,
    navActions: null,
    grid: null,
    gridRow: null,
    tileWrapper: null,
    tile: null,
    selected: null,
    selectedInner: null,
    status: null,
    footerPosition: null,
    footer: null,
    footerContent: null,
    fan: null,
    footerActions: null,
    nextButton: null,
  };
  const obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.header = {
    height: nativeDefault.space.PX_64,
    paddingHorizontal: left,
    paddingVertical: nativeDefault.space.PX_4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const obj3 = {
    height: nativeDefault.space.PX_64,
    paddingHorizontal: left,
    paddingVertical: nativeDefault.space.PX_4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  };
  obj.skip = { color: nativeDefault.colors.TEXT_BRAND };
  obj.content = { flexGrow: 1 };
  const obj4 = { color: nativeDefault.colors.TEXT_BRAND };
  obj.empty = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: left,
    gap: nativeDefault.space.PX_4,
  };
  const obj5 = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: left,
    gap: nativeDefault.space.PX_4,
  };
  obj.intro = {
    flexShrink: 0,
    alignItems: "center",
    gap: nativeDefault.space.PX_4,
    paddingHorizontal: left,
    paddingTop: nativeDefault.space.PX_12,
    paddingBottom: nativeDefault.space.PX_16,
  };
  obj.subtitle = { textAlign: "center" };
  const obj6 = {
    flexShrink: 0,
    alignItems: "center",
    gap: nativeDefault.space.PX_4,
    paddingHorizontal: left,
    paddingTop: nativeDefault.space.PX_12,
    paddingBottom: nativeDefault.space.PX_16,
  };
  obj.search = { flexShrink: 0, paddingHorizontal: left, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 };
  const obj7 = { flexShrink: 0, paddingHorizontal: left, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 };
  obj.searchField = {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
    borderRadius: nativeDefault.radii.md,
  };
  obj.navLeading = { minWidth, flexShrink: 0 };
  obj.navTitle = { flex: 1, alignSelf: "stretch", justifyContent: "center", minWidth: 0 };
  obj.navActions = { minWidth, flexShrink: 0, alignItems: "flex-end" };
  obj.grid = { gap, paddingHorizontal: left, paddingTop: 0 };
  obj.gridRow = { flexDirection: "row" };
  obj.tileWrapper = { borderRadius };
  const obj8 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md };
  const obj9 = { gap, paddingHorizontal: left, paddingTop: 0 };
  obj.tile = {
    flex: 1,
    overflow: "hidden",
    borderRadius,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  const obj10 = {
    flex: 1,
    overflow: "hidden",
    borderRadius,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.selected = {
    position: "absolute",
    inset: 0,
    borderWidth: inset,
    borderRadius,
    borderColor: nativeDefault.colors.BACKGROUND_BRAND,
  };
  const obj11 = {
    position: "absolute",
    inset: 0,
    borderWidth: inset,
    borderRadius,
    borderColor: nativeDefault.colors.BACKGROUND_BRAND,
  };
  obj.selectedInner = {
    position: "absolute",
    inset,
    borderWidth,
    borderRadius: Math.max(0, borderRadius - inset),
    borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  const obj12 = {
    position: "absolute",
    inset,
    borderWidth,
    borderRadius: Math.max(0, borderRadius - inset),
    borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.status = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: left,
  };
  obj.footerPosition = { position: "absolute", bottom: 0, left: 0, right: 0 };
  obj.footer = { paddingTop: 64 };
  const obj13 = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: left,
  };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_TOP_HIGH);
  obj.footerContent = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    borderTopWidth,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingHorizontal: left,
    paddingTop: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.fan = { position: "absolute", left, width: "50%", maxWidth: 200 };
  const obj14 = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    borderTopWidth,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingHorizontal: left,
    paddingTop: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.footerActions = { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
  const obj15 = { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
  obj.nextButton = { minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 };
  return obj;
});
let closure_30 = {
  code: "(function InterestGamePickerTsx1(){let[selected,depth]=this.__closure;return{opacity:selected?0:1-Math.min(1,Math.max(0,depth.get())/0.2)};})",
};
let closure_31 = {
  code: "(function InterestGamePickerTsx2(){let[reduceMotion,TILE_PRESSED_SCALE,depth,selectionScale]=this.__closure;return{transform:[{scale:reduceMotion?1:(1-(1-TILE_PRESSED_SCALE)*depth.get())*selectionScale.get()}]};})",
};
let closure_32 = {
  code: "(function InterestGamePickerTsx3(){let[unavailable,reduceMotion,withTiming,timingFast]=this.__closure;const opacity=unavailable?0.4:1;return{opacity:reduceMotion?opacity:withTiming(opacity,timingFast)};})",
};
let closure_33 = noop.memo(function StaticInterestGameTile(game) {
  game = game.game;
  _require = game;
  ({ width, selected } = game);
  const unavailable = game.unavailable;
  dependencyMap = unavailable;
  const reduceMotion = game.reduceMotion;
  c3 = reduceMotion;
  ({ styles, onPress: noop } = game);
  ({ performanceTracker, gridPosition, radius } = game);
  const context = noop.useContext(require("InterestGridReveal").InterestGridReadyContext);
  items = [game.id, context];
  const callback = noop.useCallback(() => context(_undefined.id), items);
  const sharedValue = require("../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  let obj = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(1);
  const ref = noop.useRef(selected);
  const items1 = [reduceMotion, selected, sharedValue1];
  const effect = noop.useEffect(() => {
    current = !current;
    if (current) {
      current = ref.current;
    }
    if (!current) {
      current = c3;
    }
    if (!current) {
      const obj = _mod1658;
      const withTimingResult = timing_timing.withTiming(1.02, timingPresets.timingFast);
      const result = sharedValue1.set(
        obj.withSequence(withTimingResult, timing_timing.withTiming(1, timingPresets.timingFast)),
      );
    }
    ref.current = current;
  }, items1);
  let obj2 = require("../../../../../_runtime/metro/01658__.js");
  const items2 = [closure_30, selected, sharedValue];
  _require = undefined;
  importDefault = undefined;
  [tmp8, tmp9, tmp10] = items2;
  class InterestGamePickerTsx1 {
    constructor() {
      opacity = 0;
      if (!closure_0) {
        tmp = globalThis;
        _Math = Math;
        _Math2 = Math;
        tmp2 = closure_1;
        num2 = 0.2;
        num3 = 1;
        opacity = 1 - Math.min(1, Math.max(0, closure_1.get()) / 0.2);
      }
      return { opacity };
    }
  }
  const items3 = [tmp9, tmp10];
  InterestGamePickerTsx1.__closure = items3;
  InterestGamePickerTsx1.__workletHash = 14342270959027;
  InterestGamePickerTsx1.__initData = tmp8;
  const animatedStyle = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(InterestGamePickerTsx1);
  let obj3 = require("../../../../../_runtime/metro/01658__.js");
  const items4 = [closure_31, reduceMotion, 0.98, sharedValue, sharedValue1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp12, tmp13, tmp14, tmp15, tmp16] = items4;
  class InterestGamePickerTsx2 {
    constructor() {
      num = 1;
      if (!closure_0) {
        tmp = closure_1;
        tmp3 = closure_2;
        diff = 1 - closure_1;
        tmp5 = closure_3;
        result = diff * closure_2.get();
        num = (1 - result) * closure_3.get();
      }
      obj = { transform: null };
      items = [];
      items[0] = { scale: num };
      obj.transform = items;
      return obj;
    }
  }
  const items5 = [tmp13, tmp14, tmp15, tmp16];
  InterestGamePickerTsx2.__closure = items5;
  InterestGamePickerTsx2.__workletHash = 6196820908735;
  InterestGamePickerTsx2.__initData = tmp12;
  const animatedStyle1 = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(InterestGamePickerTsx2);
  const tmpResult = require("../../../../../_runtime/metro/01658__.js");
  const items6 = [
    closure_32,
    unavailable,
    reduceMotion,
    require("timing/timing").withTiming,
    require("timingPresets").timingFast,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22] = items6;
  class InterestGamePickerTsx3 {
    constructor() {
      num = 1;
      if (closure_0) {
        num = 0.4;
      }
      opacity = num;
      if (!closure_1) {
        tmp2 = closure_2;
        tmp3 = closure_3;
        opacity = closure_2(num, closure_3);
      }
      return { opacity };
    }
  }
  const items7 = [tmp19, tmp20, tmp21, tmp22];
  InterestGamePickerTsx3.__closure = items7;
  InterestGamePickerTsx3.__workletHash = 3898940419441;
  InterestGamePickerTsx3.__initData = tmp18;
  const obj4 = {
    accessibilityLabel: game.name,
    accessibilityRole: "button",
    accessibilityState: { disabled: unavailable, selected },
    accessibilityHint: null,
    onPress: null,
    onPressIn: null,
    onPressOut: null,
    style: null,
    children: null,
  };
  let formatToPlainStringResult;
  const animatedStyle2 = require("../../../../../_runtime/metro/01658__.js").useAnimatedStyle(InterestGamePickerTsx3);
  if (unavailable) {
    const intl = tmp(1113).intl;
    const obj5 = { count: max, max };
    formatToPlainStringResult = intl.formatToPlainString(_modDef2712.v9v0uY, obj5);
  }
  obj4.accessibilityHint = formatToPlainStringResult;
  obj4.onPress = function onPress() {
    return noop(_undefined.id);
  };
  obj4.onPressIn = function onPressIn() {
    if (!c2) {
      const result = sharedValue.set(timing_timing.withTiming(1, timingPresets.timingFast));
    }
  };
  obj4.onPressOut = function onPressOut() {
    return sharedValue.set(timing_timing.withTiming(0, timingPresets.timingFast));
  };
  const items8 = [styles.tileWrapper];
  const size = { width, height: sharedValue.roundToNearestPixel(width / closure_21) };
  items8[1] = size;
  obj4.style = items8;
  const obj6 = { style: null, children: null };
  const items9 = [styles.screen, animatedStyle1];
  obj6.style = items9;
  const obj7 = { style: styles.tile, children: null };
  const obj8 = {
    style: null,
    children: closure_25(GameCoverDefault, { game, width, performanceTracker, gridPosition, onReady: callback }),
  };
  const items10 = [styles.screen, animatedStyle2];
  obj8.style = items10;
  const items11 = [
    closure_25(_modDef1658.View, obj8),
    closure_25(InterestTileEdgeDefault, { radius, style: animatedStyle }),
  ];
  obj7.children = items11;
  const items12 = [closure_26(ref, obj7)];
  if (selected) {
    const obj9 = { children: null };
    const obj10 = { pointerEvents: "none", style: styles.selected };
    const items13 = [closure_25(tmp30, obj10)];
    const obj11 = { pointerEvents: "none", style: styles.selectedInner };
    items13[1] = closure_25(tmp30, obj11);
    obj9.children = items13;
    selected = closure_26(closure_27, obj9);
  }
  items12[1] = selected;
  obj6.children = items12;
  obj4.children = closure_26(_modDef1658.View, obj6);
  return closure_25(sharedValue1, obj4);
});
let closure_34 = {
  code: "(function InterestGamePickerTsx4(){let[reduceMotion,trayProgress,footerHeight,footerInset,tokens]=this.__closure;return{opacity:reduceMotion?trayProgress.get():1,transform:[{translateY:reduceMotion?0:(1-trayProgress.get())*(footerHeight>0?footerInset:tokens.space.PX_128)}]};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePicker.tsx");

export default function InterestGamePicker(catalog) {
  catalog = catalog.catalog;
  _require = catalog;
  ({ performanceContext: c1, title, minSelection } = catalog);
  ({ onRowSeen, subtitle } = catalog);
  if (minSelection === undefined) {
    minSelection = ref;
  }
  const onContinue = catalog.onContinue;
  dependencyMap = onContinue;
  const onSkip = catalog.onSkip;
  _slicedToArray = onSkip;
  let initialSelection = catalog.initialSelection;
  if (initialSelection === undefined) {
    initialSelection = [];
  }
  noop = initialSelection;
  let flag = catalog.allowEmptySelection;
  if (flag === undefined) {
    flag = false;
  }
  const onGameToggle = catalog.onGameToggle;
  const onSearch = catalog.onSearch;
  first1 = undefined;
  closure_13 = undefined;
  first2 = undefined;
  closure_15 = undefined;
  c16 = undefined;
  first3 = undefined;
  closure_20 = undefined;
  c22 = undefined;
  c23 = undefined;
  let ref6;
  let stateFromStores;
  let roundToNearestPixelResult1;
  c39 = undefined;
  closure_40 = undefined;
  let results;
  let error;
  let onSelect;
  closure_45 = undefined;
  closure_46 = undefined;
  closure_47 = undefined;
  closure_48 = undefined;
  let memo;
  let stateFromStores2;
  let memo2;
  let memo4;
  let arr19;
  let memo5;
  let stateFromStores1;
  closure_57 = undefined;
  let stateFromStoresArray;
  let memo6;
  let memo7;
  closure_61 = undefined;
  closure_62 = undefined;
  let sum1;
  let first4;
  c65 = undefined;
  let sum2;
  closure_67 = undefined;
  let scrollY;
  let sharedValue;
  let result1;
  closure_74 = undefined;
  closure_75 = undefined;
  closure_76 = undefined;
  let onRemove;
  function restoreTrendingScroll() {
    const current = ref4.current;
    if (closure_46) {
      if (null != current) {
        if (null != ref5.current) {
          if (null != key.current) {
            if (ref6.current > 0) {
              if (null != ref2.current) {
                const _Math = Math;
                const _Math2 = Math;
                const bound = Math.min(current, Math.max(0, tmp4.current + tmp3.current + sum2 - ref6.current));
                const current2 = tmp6.current;
                const obj = { y: bound, animated: false };
                current2.scrollTo(obj);
                const result = scrollY.set(bound);
                closure_67.onScroll(bound, ref6.current);
                if (bound === current) {
                  tmp.current = null;
                }
              }
            }
          }
        }
      }
    }
  }
  const performanceTracker = _slicedToArray(
    noop.useState(() => {
      const random = Math.random();
      const interestPickerPerformance = new InterestPickerPerformance.InterestPickerPerformance(
        (arg0) => {
          const obj2 = {};
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          obj2.sample_rate = c0(18349).COVER_LOAD_SAMPLE_RATE;
          return c1(1258).track(ref1.WATERWHEELS_INTEREST_COVER_LOADED, obj2);
        },
        (arg0) => {
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          return c1(1258).track(ref1.WATERWHEELS_INTEREST_PICKER_READY, {});
        },
        random < InterestPickerPerformance.COVER_LOAD_SAMPLE_RATE,
      );
      return interestPickerPerformance;
    }),
    1,
  )[0];
  items = [performanceTracker];
  const effect = noop.useEffect(() => {
    const timeout = setTimeout(
      () => performanceTracker.finish("timeout"),
      _undefined(_undefined3[19]).PICKER_READY_TIMEOUT_MS,
    );
    return () => {
      clearTimeout(closure_0);
      first.finish("abandoned");
    };
  }, items);
  const roundToNearestPixelResult = onGameToggle.roundToNearestPixel(
    require("useToken").useToken(nativeDefault.modules.mobile.INPUT_FIELD_RADIUS_LG),
  );
  c9 = roundToNearestPixelResult;
  const tmp8 = _slicedToArray(noop.useState(0), 2);
  closure_10 = tmp8[1];
  const tmp9 = ref6(roundToNearestPixelResult, Math.max(nativeDefault.space.PX_64, tmp8[0]));
  const gridRow = tmp9;
  const bottom = useSafeAreaInsetsDefault().bottom;
  [first1, closure_13] = noop.useState(0);
  [first2, closure_15] = noop.useState(() => {
    set = new Set(c4);
    return Array.from(new Set(c4)).slice(0, closure_2_16);
  });
  let obj3 = require("useToken");
  let tmp = _slicedToArray;
  [arr3, c16] = noop.useState("");
  ref = noop.useRef(arr3);
  noop.useRef(false);
  [first3, closure_20] = noop.useState(false);
  const ref3 = noop.useRef(false);
  const tmp14 = _slicedToArray(noop.useState(""), 2);
  [tmp18, c22] = noop.useState(false);
  const tmp17 = _slicedToArray(noop.useState(false), 2);
  [tmp20, c23] = noop.useState(0);
  const ref1 = noop.useRef(null);
  const ref2 = noop.useRef(null);
  const ref4 = noop.useRef(null);
  noop.useRef(null);
  noop.useRef(null);
  ref6 = noop.useRef(0);
  noop.useRef(false);
  noop.useRef(false);
  noop.useRef(false);
  const tmp23 = useKeyboardIsOpenDefault();
  const tmp19 = _slicedToArray(noop.useState(0), 2);
  const appEntryKey = require("AppEntryKeyContext").useAppEntryKey();
  const callback = noop.useCallback(() => {
    closure_26.current = null;
    closure_31.current = false;
    closure_32.current = false;
    _undefined8(false);
    closure_21.current = false;
    const current = ref1.current;
    if (current != null) {
      current.blur();
    }
    closure_20(false);
  }, []);
  let items1 = [callback];
  const callback1 = noop.useCallback(() => {
    if (!ref9.current) {
      if (ref7.current) {
        closure_31.current = true;
      } else {
        callback();
      }
    }
  }, items1);
  const items2 = [callback];
  const callback2 = noop.useCallback(() => {
    closure_30.current = false;
    if (ref8.current) {
      callback();
    }
  }, items2);
  const items3 = [appEntryKey, callback1];
  const effect1 = noop.useEffect(() => {
    const keyboardIsOpen = _undefined(_undefined3[23]).getKeyboardIsOpen({ appEntryKey });
    let obj = _undefined(_undefined3[23]);
    const obj2 = { appEntryKey };
    return _undefined(_undefined3[23]).subscribeToKeyboardIsOpen(
      (arg0) => {
        let current = closure_0;
        if (closure_0) {
          current = !arg0;
        }
        closure_0 = arg0;
        if (!current) {
          if (current) {
            current = ref2.current;
          }
          if (current) {
            closure_32.current = true;
            c22(true);
            closure_31.current = false;
          }
        } else {
          callback1();
        }
      },
      { appEntryKey },
    );
  }, items3);
  let obj4 = require("AppEntryKeyContext");
  const tmp29 = useBackPressHandlerDefault;
  let isAndroidResult = require("PlatformUtils").isAndroid();
  if (isAndroidResult) {
    let tmp31 = first3;
    if (!first3) {
      tmp31 = arr3.length > 0;
    }
    isAndroidResult = tmp31;
  }
  tmp29(() => {
    if (obj.getKeyboardIsOpen(obj2)) {
      hasOwnProperty.dismiss();
      return true;
    } else {
      let tmp4 = ref3.current || tmp2;
      if (!tmp4) {
        const current = ref1.current;
        let isFocusedResult;
        if (current != null) {
          isFocusedResult = current.isFocused();
        }
        tmp4 = isFocusedResult;
      }
      flag = tmp4;
      if (flag) {
        if (tmp2) {
          const current2 = ref1.current;
          if (current2 != null) {
            current2.setText("");
          }
        }
        callback();
        flag = true;
      }
      return flag;
    }
    obj = useKeyboardIsOpen;
    obj2 = { appEntryKey };
  }, isAndroidResult);
  let size = tmp6(8828)();
  const width = size.width;
  let num = 0;
  ({ ref, onLayout } = size);
  if (undefined !== width) {
    num = width;
  }
  const height = size.height;
  let num2 = 0;
  if (undefined !== height) {
    num2 = height;
  }
  noop.useRef(null);
  let obj5 = require("PlatformUtils");
  const items4 = [c9];
  stateFromStores = require("initialize").useStateFromStores(items4, () => _undefined6.useReducedMotion);
  let result = (num - 2 * ref2 - closure_15 * (first2 - 1)) / first2;
  const rounded = Math.floor(result * obj2.get());
  roundToNearestPixelResult1 = obj2.roundToNearestPixel(rounded / obj2.get());
  const sum = closure_15 + ((result - roundToNearestPixelResult1) * first2) / (first2 - 1);
  c39 = sum;
  let num3 = 4;
  if (roundToNearestPixelResult1 > 0) {
    let _Math = Math;
    let _Math2 = Math;
    num3 = Math.max(4, Math.ceil(num2 / (roundToNearestPixelResult1 / ref3 + tmp34)) + 1);
  }
  closure_40 = obj.useRef(false);
  if (Number.isFinite(minSelection)) {
    let num4 = 0;
    if (!flag) {
      num4 = ref;
    }
    let bound = Math.min(Math.max(minSelection, num4), c16);
  } else {
    bound = ref;
  }
  const tmp43 = useInterestGameSearchDefault(arr3);
  results = tmp43.results;
  error = tmp43.error;
  onSelect = tmp43.onSelect;
  const items5 = [results];
  ({ isLoading, retry } = tmp43);
  memo = obj.useMemo(() => {
    items = results;
    if (results == null) {
      items = [];
    }
    const found = items.filter(GameAutocompleteUtils.isGameAutocompleteResultAllowedInGameWidgets);
    return found.map((id) => id.id);
  }, items5);
  const tmp45 = arr3.trim().length > 0;
  closure_45 = tmp45;
  let tmp46 = first3;
  if (first3) {
    tmp46 = !tmp45;
  }
  closure_46 = tmp46;
  const items6 = [memo, catalog, first2];
  const memo1 = obj.useMemo(() => {
    items = [...first2];
    return Array.from(new Set(items));
  }, items6);
  const tmp48 = useGameRecordsDefault(memo1);
  closure_47 = tmp48;
  closure_48 = tmp45;
  let tmp49 = catalog;
  if (tmp45) {
    tmp49 = memo;
  }
  memo = tmp49;
  tmp34 = closure_15;
  const tmp35 = first2;
  const tmp4Result = require("initialize");
  const items7 = [closure_10];
  const items8 = [tmp49];
  stateFromStores1 = require("initialize").useStateFromStores(
    items7,
    () => memo.some((item) => null == game.getGame(item) && !game.hasNoData(item) && !game.didFetchingFail(item)),
    items8,
  );
  const tmp4Result8 = require("initialize");
  const tmp50 = closure_10;
  const items9 = [closure_10];
  const items10 = [catalog];
  stateFromStores2 = require("initialize").useStateFromStores(
    items9,
    () => _undefined.some((item) => closure_1_10.didFetchingFail(item)),
    items10,
  );
  noop.useRef(stateFromStores2);
  const items11 = [stateFromStores2];
  const effect2 = obj.useEffect(() => {
    let tmp2 = stateFromStores2;
    if (stateFromStores2) {
      tmp2 = !ref11.current;
    }
    if (tmp2) {
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_ERROR);
    }
    ref11.current = stateFromStores2;
  }, items11);
  const items12 = [tmp48];
  memo2 = obj.useMemo(
    () =>
      new Map(
        closure_47.map((id) => {
          items = [id.id, id];
          return items;
        }),
      ),
    items12,
  );
  const items13 = [catalog, memo2];
  const items14 = [memo, memo2];
  const memo3 = obj.useMemo(() => {
    closure_0 = memo2;
    return _undefined.flatMap((item) => {
      value = closure_0.get(item);
      if (obj.isInterestPickerGameAvailable(value)) {
        items = [value];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }, items13);
  memo4 = obj.useMemo(() => {
    closure_0 = memo2;
    return memo.flatMap((item) => {
      value = closure_0.get(item);
      if (obj.isInterestPickerGameAvailable(value)) {
        items = [value];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }, items14);
  arr19 = memo3;
  if (tmp45) {
    arr19 = memo4;
  }
  const items15 = [arr19];
  memo5 = obj.useMemo(
    () =>
      Array.from({ length: Math.ceil(arr19.length / gesture) }, (arg0, arg1) =>
        arr19.slice(arg1 * first2, (arg1 + 1) * first2),
      ),
    items15,
  );
  let tmp56 = tmp45;
  if (tmp45) {
    tmp56 = isLoading;
  }
  if (!tmp56) {
    tmp56 = stateFromStores1;
  }
  stateFromStores1 = tmp56;
  let tmp102Result3 = tmp45;
  if (tmp45) {
    tmp102Result3 = !tmp56;
  }
  if (tmp102Result3) {
    tmp102Result3 = null == error;
  }
  if (tmp102Result3) {
    tmp102Result3 = 0 === arr19.length;
  }
  let tmp59 = tmp58;
  if (!tmp45) {
    tmp59 = !tmp56;
  }
  closure_57 = tmp59;
  let tmp60 = tmp59;
  if (tmp59) {
    tmp60 = 0 === arr19.length;
  }
  let tmp61 = tmp45;
  if (tmp45) {
    tmp61 = !tmp56;
  }
  if (tmp61) {
    tmp61 = null != error;
  }
  if (!stateFromStores2) {
    if (!tmp61) {
      let OYUipC = tmp6(2712).OYUipC;
    }
    const items16 = [tmp50];
    const items17 = [flag, first2];
    stateFromStoresArray = tmp4(504).useStateFromStoresArray(
      items16,
      () => {
        if (flag) {
          let found = first2.filter((item) => {
            game = game.getGame(item);
            if (null != game) {
              let result = _undefined(_undefined3[10]).isInterestPickerGameAvailable(game);
              const obj2 = _undefined(_undefined3[10]);
            } else {
              result = !game.hasNoData(item);
            }
            return result;
          });
        } else {
          found = first2;
        }
        return found;
      },
      items17,
    );
    const items18 = [memo2, stateFromStoresArray];
    memo6 = obj.useMemo(() => {
      closure_0 = memo2;
      return stateFromStoresArray.flatMap((item) => {
        value = closure_0.get(item);
        if (obj.isInterestPickerGameAvailable(value)) {
          items = [value];
          let items1 = items;
        } else {
          items1 = [];
        }
        return items1;
      });
    }, items18);
    const items19 = [memo6];
    memo7 = obj.useMemo(() => memo6.map((id) => id.id), items19);
    closure_61 = tmp63;
    const tmp64 = flag ? stateFromStoresArray.length : memo7.length;
    closure_62 = tmp64;
    let num6 = 64;
    if (flag) {
      num6 = 64;
      if (0 === memo6.length) {
        num6 = 0;
      }
    }
    sum1 = first1 + num6;
    const tmpResult = tmp(obj.useState(memo6), 2);
    first4 = tmpResult[0];
    let tmp67 = memo6.length > 0;
    if (tmp67) {
      tmp67 = memo6.length !== first4.length || memo6.some((item, index) => item !== first4[index]);
      const tmp68 = memo6.length !== first4.length || memo6.some((item, index) => item !== first4[index]);
    }
    if (tmp67) {
      tmpResult[1](memo6);
    }
    let tmp70 = first4;
    if (flag) {
      tmp70 = first4;
      if (0 === memo6.length) {
        tmp70 = memo6;
      }
    }
    let tmp71 = (memo6.length > 0 || flag) && !tmp23;
    if (tmp71) {
      let tmp72 = !first3;
      if (first3) {
        tmp72 = tmp18;
      }
      tmp71 = tmp72;
    }
    c65 = tmp71;
    const items20 = [tmp59, roundToNearestPixelResult1, memo5, performanceTracker, first1, sum1, tmp71];
    const effect3 = obj.useEffect(() => {
      let tmp = closure_57;
      if (closure_57) {
        tmp = roundToNearestPixelResult1 > 0;
      }
      if (tmp) {
        let tmp4 = !c65;
        if (c65) {
          tmp4 = first1 > 0;
        }
        tmp = tmp4;
      }
      if (tmp) {
        let num3 = 0;
        const mapped = memo5.map((arr) => arr.map((id) => id.id));
        if (c65) {
          num3 = sum1;
        }
        first.setGames(mapped, num3);
      }
    }, items20);
    let tmp75 = !tmp46;
    const tmp4Result10 = tmp4(504);
    if (!tmp46) {
      tmp75 = tmp58;
    }
    if (tmp75) {
      tmp75 = !tmp56;
    }
    let num7 = 0;
    if (tmp71) {
      let tmp76 = null;
      if (first1 > 0) {
        tmp76 = sum1;
      }
      num7 = tmp76;
    }
    const tmp6ResultResult = tmp6(18359)(onRowSeen, tmp75, num7);
    closure_67 = tmp6ResultResult;
    const tmp6Result = tmp6(18359);
    const interestScrollHeader = tmp4(18360).useInterestScrollHeader(tmp6ResultResult.onScroll);
    scrollY = interestScrollHeader.scrollY;
    if (tmp23) {
      let num9 = 0;
      if (!tmp102Result3) {
        num9 = tmp6(575).space.PX_16;
      }
      sum2 = num9;
    } else {
      sum2 = bottom;
      if (tmp71) {
        let num8 = 0;
        if (!tmp102Result3) {
          num8 = tmp6(575).space.PX_32;
        }
        sum2 = sum1 + num8;
      }
    }
    const tmp4Result11 = tmp4(18360);
    sharedValue = tmp4(1658).useSharedValue(0);
    const tmp4Result12 = tmp4(1658);
    const items21 = [callback, stateFromStores, sharedValue, first1, sum1, tmp6(575)];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    noop = undefined;
    [tmp83, tmp84, tmp85, tmp86, tmp87, tmp88] = items21;
    class InterestGamePickerTsx4 {
      constructor() {
        num = 1;
        tmp = closure_0;
        if (closure_0) {
          tmp2 = closure_1;
          num = closure_1.get();
        }
        obj = { opacity: num, transform: null };
        if (tmp) {
          obj1 = { translateY: null };
          obj1.translateY = 0;
          items = [];
          items[0] = obj1;
          obj.transform = items;
          return obj;
        } else {
          tmp3 = closure_1;
          tmp5 = closure_2;
          diff = 1 - closure_1.get();
          if (closure_2 > 0) {
            PX_128 = closure_3;
          } else {
            tmp6 = closure_4;
            PX_128 = closure_4.space.PX_128;
          }
          result = diff * PX_128;
        }
        return;
      }
    }
    const items22 = [tmp84, tmp85, tmp86, tmp87, tmp88];
    InterestGamePickerTsx4.__closure = items22;
    InterestGamePickerTsx4.__workletHash = 8778050255616;
    InterestGamePickerTsx4.__initData = tmp83;
    const items23 = [sharedValue, tmp71, stateFromStores, flag];
    const animatedStyle = tmp4(1658).useAnimatedStyle(InterestGamePickerTsx4);
    const effect4 = obj.useEffect(() => {
      if (stateFromStores) {
        let obj = { duration: 100 };
      } else if (flag) {
        const obj2 = { duration: c65 ? experimental_accessibilityOrder : set };
      } else {
        obj = c65 ? closure_2_11 : application_id;
      }
      let num = 0;
      if (c65) {
        num = 1;
      }
      let str = "respect-motion-settings";
      if (stateFromStores) {
        str = "animate-always";
      }
      const result = sharedValue.set(timing_timing.withTiming(num, obj, str));
    }, items23);
    obj.useRef(tmp64);
    const items24 = [tmp64];
    const effect5 = obj.useEffect(() => {
      if (ref12.current !== count) {
        ref12.current = count;
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        const intl = util.intl;
        const obj = { count, max };
        AccessibilityAnnouncer.announce(intl.formatToPlainString(_modDef2712.v9v0uY, obj));
      }
    }, items24);
    const tmp4Result13 = tmp4(1658);
    result1 = tmp4(6801).normalizeGameAutocompleteQuery(arr3);
    obj.useRef(null);
    const items25 = [result1, tmp56, error, results, memo4.length, onSearch];
    const effect6 = obj.useEffect(() => {
      if (null != result1) {
        let tmp2 = stateFromStores1;
        if (!stateFromStores1) {
          tmp2 = null != error;
        }
        if (!tmp2) {
          tmp2 = null == results;
        }
        if (!tmp2) {
          tmp2 = ref13.current === result1;
        }
        if (!tmp2) {
          ref13.current = result1;
          if (onSearch != null) {
            tmp7(result1.length, memo4.length);
          }
        }
      } else {
        ref13.current = null;
      }
    }, items25);
    closure_74 = obj.useRef(stateFromStoresArray);
    const items26 = [stateFromStoresArray];
    const layoutEffect = obj.useLayoutEffect(() => {
      closure_74.current = stateFromStoresArray;
    }, items26);
    const items27 = [onGameToggle, tmp46, arr19];
    closure_75 = obj.useCallback((arg0) => {
      closure_0 = arg0;
      if (!closure_40.current) {
        const current = closure_74.current;
        const hasItem = current.includes(arg0);
        if (hasItem) {
          if (hasItem) {
            let found = current.filter((item) => item !== closure_0);
          } else {
            found = [];
            found[HermesBuiltin.arraySpread(current, 0)] = arg0;
          }
          closure_74.current = found;
          closure_15(found);
          let num3 = -1;
          if (!closure_46) {
            num3 = arr19.findIndex((id) => id.id === closure_0);
          }
          if (onGameToggle != null) {
            let tmp13 = null;
            if (-1 !== num3) {
              tmp13 = num3;
            }
            tmp11(arg0, tmp13, tmp3);
          }
        }
      }
    }, items27);
    const tmp95 = tmp6(7312)((arg0) => {
      if (!closure_40.current) {
        if (!closure_46) {
          callback();
          hasOwnProperty.dismiss();
        }
        const current = closure_74.current;
        if (current.length >= max) {
          if (!current.includes(arg0)) {
            const _Date = Date;
            const timestamp = Date.now();
            ref10.current = timestamp;
            const intl = util.intl;
            const obj = { count: max, max };
            const formatToPlainStringResult = intl.formatToPlainString(_modDef2712.v9v0uY, obj);
            const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
            const obj4 = { text: formatToPlainStringResult };
            ToastActionCreatorsDefault.open("INTEREST_GAME_PICKER_LIMIT", obj4);
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            AccessibilityAnnouncer.announce(formatToPlainStringResult);
          }
        }
        if (closure_48) {
          onSelect(arg0);
        }
        const hasItem = current.includes(arg0);
        const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
        result1 = HapticUtils.triggerHapticFeedback(
          hasItem ? HapticFeedbackTypes.SELECTION : HapticFeedbackTypes.RIGID,
        );
        closure_75(arg0);
      }
    });
    closure_76 = tmp95;
    const items28 = [flag, memo7.length >= bound, onContinue, stateFromStoresArray, memo7];
    const callback3 = obj.useCallback(() => {
      const current = closure_40.current;
      let tmp2 = !current;
      if (!current) {
        tmp2 = closure_61;
      }
      if (tmp2) {
        closure_40.current = true;
        _undefined3(true ? stateFromStoresArray : memo7);
      }
    }, items28);
    onRemove = tmp6(7312)((arg0) => {
      const current = closure_74.current;
      if (current.includes(arg0)) {
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
        closure_75(arg0);
        const current2 = closure_74.current;
        closure_0 = memo2;
        let current3 =
          0 ===
          current2.flatMap((item) => {
            value = closure_0.get(item);
            if (obj.isInterestPickerGameAvailable(value)) {
              items = [value];
              let items1 = items;
            } else {
              items1 = [];
            }
            return items1;
          }).length;
        if (current3) {
          current3 = ref2.current;
        }
        if (current3) {
          ref2.current = false;
          ActionSheetActionCreatorsDefault.hideActionSheet(c28);
        }
      }
    });
    const tmp4Result14 = tmp4(6801);
    const effect7 = obj.useEffect(
      () => () => {
        if (ref.current) {
          c1(dependencyMap[38]).hideActionSheet(closure_28);
          const obj = c1(dependencyMap[38]);
        }
      },
      [],
    );
    const items29 = [onSkip, memo7];
    const items30 = [callback];
    const callback4 = obj.useCallback(() => {
      if (!closure_40.current) {
        tmp.current = true;
        _undefined4(memo7);
      }
    }, items29);
    const items31 = [catalog];
    const callback5 = obj.useCallback(() => {
      callback();
      hasOwnProperty.dismiss();
    }, items30);
    let callback6 = obj.useCallback(() => {
      const useGame = useGame2.useGame;
      items = [
        ...c0.map((item) => {
          items = [item, true];
          return items;
        }),
      ];
      useGame.refetchMany.apply(items);
    }, items31);
    const obj6 = { style: tmp9.screen, children: null };
    const obj7 = { ref, onLayout, style: tmp9.body, children: null };
    const obj8 = { style: tmp9.header, children: null };
    const obj9 = { style: tmp9.navLeading };
    const items32 = [ref2(performanceTracker, obj9), ,];
    const obj10 = { style: tmp9.navTitle, collapsable: false, children: null };
    const obj11 = { title, scrollY, collapseOffset: tmp20 };
    obj10.children = ref2(tmp4(18360).InterestCompactTitle, obj11);
    items32[1] = ref2(performanceTracker, obj10);
    const obj12 = {
      style: tmp9.navActions,
      onLayout(nativeEvent) {
        return closure_10(nativeEvent.nativeEvent.layout.width);
      },
      children: null,
    };
    let intl = tmp4(1113).intl;
    const t = tmp4(1113).t;
    const obj13 = { top: true, children: null };
    const obj14 = { label: intl.string(flag ? t["ETE/oC"] : t["5Wxrcd"]), labelStyle: tmp9.skip, onPress: callback4 };
    obj12.children = ref2(tmp4(9039).HeaderTextButton, obj14);
    items32[2] = ref2(performanceTracker, obj12);
    obj8.children = items32;
    obj13.children = ref4(performanceTracker, obj8);
    const items33 = [ref2(tmp4(7592).SafeAreaPaddingView, obj13)];
    const obj15 = {
      ref: ref2,
      stickyHeaderIndices: [1],
      onScroll: interestScrollHeader.onScroll,
      onLayout(nativeEvent) {
        ref6.current = nativeEvent.nativeEvent.layout.height;
        closure_67.onViewportLayout(nativeEvent);
        first.setViewport(ref6.current);
        restoreTrendingScroll();
      },
      scrollEventThrottle: 16,
      contentInsetAdjustmentBehavior: "never",
      style: tmp9.screen,
      contentContainerStyle: null,
      onScrollBeginDrag: null,
      onScrollEndDrag: null,
      onMomentumScrollEnd: null,
      keyboardDismissMode: null,
      keyboardShouldPersistTaps: "handled",
      automaticallyAdjustKeyboardInsets: false,
      children: null,
    };
    const items34 = [tmp9.content];
    const obj16 = { paddingBottom: sum2 };
    items34[1] = obj16;
    obj15.contentContainerStyle = items34;
    obj15.onScrollBeginDrag = function onScrollBeginDrag() {
      closure_30.current = first3;
      if (closure_46) {
        closure_26.current = null;
        closure_32.current = true;
        _undefined8(true);
        closure_31.current = false;
        hasOwnProperty.dismiss();
      }
    };
    obj15.onScrollEndDrag = callback2;
    obj15.onMomentumScrollEnd = callback2;
    let str = "on-drag";
    if (tmp46) {
      str = "none";
    }
    obj15.keyboardDismissMode = str;
    const obj17 = {
      style: tmp9.intro,
      collapsable: false,
      onLayout(nativeEvent) {
        return _undefined9(nativeEvent.nativeEvent.layout.height);
      },
      children: null,
    };
    const obj18 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp9.subtitle, children: title };
    const items35 = [ref2(tmp4(5736).Heading, obj18)];
    const obj19 = {
      style: tmp9.subtitle,
      variant: "body-sm/normal",
      color: "text-default",
      lineBreakStrategyIOS: "push-out",
      textBreakStrategy: "balanced",
      children: subtitle,
    };
    items35[1] = ref2(tmp4(5736).Text, obj19);
    obj17.children = items35;
    const items36 = [ref4(performanceTracker, obj17), ,];
    const obj20 = { children: null };
    const obj21 = { style: tmp9.search, children: null };
    const obj22 = { scrollY, collapseOffset: tmp20 };
    const items37 = [ref2(tmp6(18362), obj22)];
    const obj23 = { style: tmp9.searchField, children: null };
    const obj24 = {
      ref: ref1,
      grow: false,
      spellCheck: false,
      autoComplete: "off",
      textContentType: "none",
      importantForAutofill: "no",
      accessibilityLabel: null,
      onChange: null,
      onFocus: null,
      onBlur: null,
      onSubmitEditing: null,
      placeholder: null,
    };
    const intl2 = tmp4(1113).intl;
    obj24.accessibilityLabel = intl2.string(tmp6(2712)["8Xenq+"]);
    obj24.onChange = function onChange(current) {
      if (closure_46) {
        if (current.trim().length > 0) {
          current = ref4.current;
          if (current == null) {
            current = scrollY.get();
          }
          ref4.current = current;
          closure_27.current = null;
        }
        closure_32.current = false;
        _undefined8(false);
        closure_17.current = current;
        _undefined7(current);
      }
      let tmp = first3;
      if (first3) {
        tmp = closure_45;
      }
      if (tmp) {
        tmp = 0 === current.trim().length;
      }
      if (tmp) {
        let num3 = ref4.current;
        if (num3 == null) {
          num3 = 0;
        }
        ref4.current = num3;
      }
    };
    obj24.onFocus = function onFocus() {
      let tmp = first3;
      if (!first3) {
        tmp = closure_45;
      }
      if (!tmp) {
        closure_26.current = 0;
        closure_27.current = null;
        const current = ref2.current;
        if (current != null) {
          current.scrollTo({ y: 0, animated: false });
        }
        const result = scrollY.set(0);
        closure_67.onScroll(0, ref6.current);
      }
      closure_32.current = false;
      _undefined8(false);
      closure_21.current = true;
      closure_20(true);
      closure_30.current = false;
      closure_31.current = false;
    };
    obj24.onBlur = callback1;
    obj24.onSubmitEditing = callback5;
    const intl3 = tmp4(1113).intl;
    obj24.placeholder = intl3.string(tmp6(2712)["8Xenq+"]);
    obj23.children = ref2(tmp4(7388).SearchBar, obj24);
    items37[1] = ref2(performanceTracker, obj23);
    obj21.children = items37;
    obj20.children = ref4(performanceTracker, obj21);
    items36[1] = ref2(performanceTracker, obj20);
    const obj25 = {
      style: tmp9.content,
      onLayout(nativeEvent) {
        key.current = nativeEvent.nativeEvent.layout.y;
        closure_67.onContentLayout(nativeEvent);
        first.setContentTop(key.current);
        restoreTrendingScroll();
      },
      children: null,
    };
    let tmp104Result = tmp46;
    if (tmp46) {
      const obj26 = {
        onLayout(nativeEvent) {
          closure_27.current = nativeEvent.nativeEvent.layout.height;
          restoreTrendingScroll();
        },
        children: null,
      };
      const obj27 = { selection: stateFromStoresArray, onGamePress: tmp95 };
      obj26.children = tmp104(tmp6(18363), obj27);
      tmp104Result = tmp104(tmp103, obj26);
    }
    const items38 = [tmp104Result, , , ,];
    let tmp102Result = !tmp46;
    if (!tmp46) {
      tmp102Result = tmp56;
    }
    if (tmp102Result) {
      const obj28 = {
        style: tmp9.grid,
        accessible: true,
        accessibilityLabel: null,
        accessibilityState: null,
        children: null,
      };
      const intl4 = tmp4(1113).intl;
      obj28.accessibilityLabel = intl4.string(tmp4(1113).t.ZTNur7);
      obj28.accessibilityState = { busy: true };
      let arr = roundToNearestPixelResult1 > 0;
      if (arr) {
        const _Array = Array;
        const obj29 = { length: num3 };
        arr = Array.from(obj29, (arg0, arg1) => {
          let obj = {
            style: null,
            children: Array.from({ length: gesture }, (arg0, arg1) => {
              const obj = { style: null, children: null };
              const size = { width, height: onGameToggle.roundToNearestPixel(width / closure_21) };
              obj.style = size;
              const obj2 = { style: null };
              items = [,];
              ({ screen: arr[0], tileWrapper: arr[1] } = gridRow);
              obj2.style = items;
              const items1 = [ref2(c1(18353), obj2), ref2(c1(18354), { radius })];
              obj.children = items1;
              return closure_26(first, obj, arg1);
            }),
          };
          items = [gridRow.gridRow, { columnGap }];
          obj.style = items;
          return closure_2_25(React5, obj, arg1);
        });
      }
      const items39 = [arr];
      const obj30 = {
        count: num3 * tmp35,
        tileWidth: roundToNearestPixelResult1,
        columnGap: sum,
        radius: roundToNearestPixelResult,
      };
      items39[1] = tmp104(tmp6(18355), obj30);
      obj28.children = items39;
      tmp102Result = tmp102(tmp103, obj28);
    }
    items38[1] = tmp102Result;
    if (tmp102Result3) {
      const obj31 = { style: tmp9.empty, children: null };
      const obj32 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: null };
      const intl5 = tmp4(1113).intl;
      obj32.children = intl5.string(tmp6(2712).w5cRz0);
      const items40 = [tmp104(tmp4(5736).Heading, obj32)];
      const obj33 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: null };
      const intl6 = tmp4(1113).intl;
      obj33.children = intl6.string(tmp6(2712).Khsqzs);
      items40[1] = tmp104(tmp4(5736).Text, obj33);
      obj31.children = items40;
      tmp102Result3 = tmp102(tmp103, obj31);
    }
    items38[2] = tmp102Result3;
    let tmp102Result4 = !tmp46;
    if (!tmp46) {
      if (!tmp60) {
        tmp60 = tmp61;
      }
      tmp102Result4 = tmp60;
    }
    if (tmp102Result4) {
      const obj34 = { style: tmp9.status, children: null };
      const obj35 = { variant: "body-md/semibold", color: "text-strong", style: tmp9.subtitle, children: null };
      if (!stateFromStores2) {
        if (!tmp61) {
          let V7UsE0 = tmp6(2712).V7UsE0;
        }
        obj35.children = tmp109(V7UsE0);
        const items41 = [tmp104(tmp4(5736).Heading, obj35), ,];
        let tmp111 = flag;
        if (flag) {
          let tmp112 = stateFromStores2;
          if (!stateFromStores2) {
            tmp112 = tmp61;
          }
          tmp111 = tmp112;
        }
        if (tmp111) {
          items41[1] = !tmp111;
          if (!stateFromStores2) {
            stateFromStores2 = tmp61;
          }
          if (stateFromStores2) {
            if (tmp61) {
              callback6 = retry;
            }
            const obj36 = { onPress: callback6, size: "sm", text: null, variant: "primary" };
            const intl8 = tmp4(1113).intl;
            obj36.text = intl8.string(tmp4(1113).t["5911Lb"]);
            stateFromStores2 = tmp104(tmp4(5750).Button, obj36);
          }
          items41[2] = stateFromStores2;
          obj34.children = items41;
          tmp102Result4 = tmp102(tmp103, obj34);
        } else {
          const obj37 = { variant: "body-sm/normal", color: "text-muted", style: tmp9.subtitle, children: null };
          const intl7 = tmp4(1113).intl;
          const string = intl7.string;
          if (flag) {
            let stringResult = string(tmp4(1113).t.ZUEGFn);
          } else {
            stringResult = string(OYUipC);
          }
          obj37.children = stringResult;
          tmp104(tmp4(5736).Text, obj37);
        }
      }
      V7UsE0 = tmp6(2712)["+np3yH"];
    }
    items38[3] = tmp102Result4;
    let tmp104Result4 = !tmp46;
    if (!tmp46) {
      tmp104Result4 = !tmp56;
    }
    if (tmp104Result4) {
      tmp104Result4 = !tmp61;
    }
    if (tmp104Result4) {
      tmp104Result4 = arr19.length > 0;
    }
    if (tmp104Result4) {
      tmp104Result4 = roundToNearestPixelResult1 > 0;
    }
    if (tmp104Result4) {
      const obj38 = {
        games: arr19,
        tileWidth: roundToNearestPixelResult1,
        columnGap: sum,
        radius: roundToNearestPixelResult,
        gridStyle: tmp9.grid,
        onRevealedChange: null,
        children: null,
      };
      let setGridRevealed;
      if (!tmp45) {
        setGridRevealed = tmp6ResultResult.setGridRevealed;
      }
      obj38.onRevealedChange = setGridRevealed;
      const tmp6Result2 = tmp6(18352);
      obj38.children =
        roundToNearestPixelResult1 > 0 &&
        memo5.map((arr, index) => {
          closure_0 = index;
          let obj = {
            style: null,
            onLayout(nativeEvent) {
              closure_67.onRowLayout(closure_0 + 1, nativeEvent);
              if (!closure_45) {
                first.setRow(closure_0, nativeEvent.nativeEvent.layout);
              }
            },
            children: arr.map((id, index) => {
              let arr = stateFromStoresArray;
              const hasItem = stateFromStoresArray.includes(id.id);
              if (hasItem) {
                const obj = {
                  game: id,
                  performanceTracker,
                  gridPosition: closure_0 * gesture + index,
                  width: roundToNearestPixelResult1,
                  selected: hasItem,
                  unavailable: tmp2,
                  reduceMotion: stateFromStores,
                  styles,
                  radius,
                  onPress,
                };
                return closure_3_25(closure_33, obj, id.id);
              } else {
                if (flag) {
                  length = arr.length;
                } else {
                  length = memo7.length;
                }
                arr = closure_3_16;
              }
            }),
          };
          items = [styles.gridRow, { columnGap }];
          obj.style = items;
          return ref2(first, obj, index);
        });
      let str2 = "browse";
      if (tmp45) {
        str2 = "search";
      }
      tmp104Result4 = tmp104(tmp6Result2, obj38, str2);
      const tmp118 =
        roundToNearestPixelResult1 > 0 &&
        memo5.map((arr, index) => {
          closure_0 = index;
          let obj = {
            style: null,
            onLayout(nativeEvent) {
              closure_67.onRowLayout(closure_0 + 1, nativeEvent);
              if (!closure_45) {
                first.setRow(closure_0, nativeEvent.nativeEvent.layout);
              }
            },
            children: arr.map((id, index) => {
              let arr = stateFromStoresArray;
              const hasItem = stateFromStoresArray.includes(id.id);
              if (hasItem) {
                const obj = {
                  game: id,
                  performanceTracker,
                  gridPosition: closure_0 * gesture + index,
                  width: roundToNearestPixelResult1,
                  selected: hasItem,
                  unavailable: tmp2,
                  reduceMotion: stateFromStores,
                  styles,
                  radius,
                  onPress,
                };
                return closure_3_25(closure_33, obj, id.id);
              } else {
                if (flag) {
                  length = arr.length;
                } else {
                  length = memo7.length;
                }
                arr = closure_3_16;
              }
            }),
          };
          items = [styles.gridRow, { columnGap }];
          obj.style = items;
          return ref2(first, obj, index);
        });
    }
    items38[4] = tmp104Result4;
    obj25.children = items38;
    items36[2] = ref4(performanceTracker, obj25);
    obj15.children = items36;
    items33[1] = ref4(tmp6(1658).ScrollView, obj15);
    obj7.children = items33;
    const items42 = [ref4(performanceTracker, obj7)];
    const obj39 = {
      accessibilityElementsHidden: !tmp71,
      importantForAccessibility: null,
      pointerEvents: null,
      style: null,
      children: null,
    };
    let str3 = "no-hide-descendants";
    if (tmp71) {
      str3 = "auto";
    }
    obj39.importantForAccessibility = str3;
    let str4 = "none";
    if (tmp71) {
      str4 = "box-none";
    }
    obj39.pointerEvents = str4;
    const items43 = [tmp9.footerPosition, animatedStyle];
    obj39.style = items43;
    const obj40 = { pointerEvents: "box-none", style: tmp9.footer, children: null };
    const obj41 = {
      onLayout(nativeEvent) {
        return closure_13(nativeEvent.nativeEvent.layout.height);
      },
      style: null,
      children: null,
    };
    const items44 = [tmp9.footerContent];
    const obj42 = { paddingBottom: null };
    const _Math3 = Math;
    obj42.paddingBottom = Math.max(bottom, tmp6(575).space.PX_16);
    items44[1] = obj42;
    obj41.style = items44;
    const obj43 = { style: tmp9.footerActions, children: null };
    const obj44 = { style: tmp9.nextButton, children: null };
    const intl9 = tmp4(1113).intl;
    const t2 = tmp4(1113).t;
    const obj45 = {
      text: intl9.string(flag ? t2.i4jeWR : t2.PDTjLN),
      disabled: memo7.length < bound,
      onPress: callback3,
      size: "lg",
      variant: "primary",
    };
    obj44.children = ref2(tmp4(5750).Button, obj45);
    obj43.children = ref2(performanceTracker, obj44);
    obj41.children = ref2(performanceTracker, obj43);
    const items45 = [ref2(performanceTracker, obj41)];
    const obj46 = { pointerEvents: "box-none", style: null, children: null };
    const items46 = [tmp9.fan];
    const obj47 = { bottom: null };
    const _Math4 = Math;
    obj47.bottom = Math.max(bottom, tmp6(575).space.PX_16);
    items46[1] = obj47;
    obj46.style = items46;
    const obj48 = {
      games: tmp70,
      selectionCount: tmp64,
      reduceMotion: stateFromStores,
      firstRun: !flag,
      onOpenSheet: tmp6(7312)(() => {
        let current = 0 === closure_74.current.length;
        if (!current) {
          current = closure_40.current;
        }
        if (!current) {
          current = ref2.current;
        }
        if (!current) {
          ref2.current = true;
          const obj2 = { key, content: null };
          const obj3 = {
            initialGames: memo6,
            onRemove,
            onDismiss() {
              ref2.current = false;
            },
          };
          obj2.content = closure_2_25(InterestReviewGamesSheetDefault, obj3);
          ActionSheetActionCreators.showActionSheet(obj2);
        }
      }),
    };
    obj46.children = ref2(tmp6(18683), obj48);
    items45[1] = ref2(performanceTracker, obj46);
    obj40.children = items45;
    obj39.children = ref4(performanceTracker, obj40);
    items42[1] = ref2(tmp6(1658).View, obj39);
    obj6.children = items42;
    return ref4(performanceTracker, obj6);
  }
  OYUipC = tmp6(2712)["+z/i45"];
}
