// discord_app/modules/waterwheels/interest/native/InterestGamePicker.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1657 from "../../../../../_runtime/metro/01657__.js";
import _modDef2711 from "../../Waterwheels.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import timingPresets from "../../../../design/animation/reanimated/timing/timingPresets.tsx";
import GameAutocompleteUtils from "../../../games/autocomplete/GameAutocompleteUtils.tsx";
import useKeyboardIsOpenDefault from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import useStableCallbackDefault from "../../../../hooks/useStableCallback.tsx";
import useMeasuredLayoutDefault from "../../../screen/native/useMeasuredLayout.tsx";
import useGame2 from "../../../games/hooks/useGame.tsx";
import useGameRecordsDefault from "../../../games/hooks/useGameRecords.tsx";
import InterestTileEdgeDefault from "InterestTileEdge.tsx";
import GameCoverDefault from "../../native/GameCover.tsx";
import InterestPickerPerformance from "InterestPickerPerformance.tsx";
import useInterestGameSearchDefault from "useInterestGameSearch.tsx";
import useInterestRowVisibilityDefault from "useInterestRowVisibility.tsx";
import InterestReviewGamesSheetDefault from "InterestReviewGamesSheet.tsx";
import InterestSearchShadowDefault from "InterestSearchShadow.tsx";
import InterestGameTrayDefault from "InterestGameTray.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GameStore from "../../../games/GameStore.tsx";

const require = globalThis.__r;
const _modDef1657 = _mod1657;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
get_ActivityIndicator = fn(17);
({
  Keyboard: hasOwnProperty,
  PixelRatio: closure_6,
  Pressable: metroImportDefault,
  View: closure_8,
} = get_ActivityIndicator);
const InterestGamePickerConstants = fn(18270);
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
const createStyles = fn(5154);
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
    selectedGlow: null,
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
  obj.selectedGlow = {
    shadowColor: nativeDefault.colors.BACKGROUND_BRAND,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 33,
    shadowOpacity: 0.2,
    elevation: 8,
  };
  const obj10 = {
    shadowColor: nativeDefault.colors.BACKGROUND_BRAND,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 33,
    shadowOpacity: 0.2,
    elevation: 8,
  };
  obj.tile = {
    flex: 1,
    overflow: "hidden",
    borderRadius,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  const obj11 = {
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
  const obj12 = {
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
  const obj13 = {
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
  const obj14 = {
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
  const obj15 = {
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
  const obj16 = { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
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
  const sharedValue = require("../../../../../_runtime/metro/01657__.js").useSharedValue(0);
  let obj = require("../../../../../_runtime/metro/01657__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01657__.js").useSharedValue(1);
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
      const obj = _mod1657;
      const withTimingResult = timing_timing.withTiming(1.02, timingPresets.timingFast);
      const result = sharedValue1.set(
        obj.withSequence(withTimingResult, timing_timing.withTiming(1, timingPresets.timingFast)),
      );
    }
    ref.current = current;
  }, items1);
  let obj2 = require("../../../../../_runtime/metro/01657__.js");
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
  const animatedStyle = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestGamePickerTsx1);
  let obj3 = require("../../../../../_runtime/metro/01657__.js");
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
  const animatedStyle1 = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestGamePickerTsx2);
  const tmpResult = require("../../../../../_runtime/metro/01657__.js");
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
  const animatedStyle2 = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestGamePickerTsx3);
  if (unavailable) {
    const intl = tmp(1112).intl;
    const obj5 = { count: max, max };
    formatToPlainStringResult = intl.formatToPlainString(_modDef2711.v9v0uY, obj5);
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
  const items8 = [styles.tileWrapper, ,];
  let selectedGlow = selected;
  if (selected) {
    selectedGlow = styles.selectedGlow;
  }
  items8[1] = selectedGlow;
  const size = { width, height: sharedValue.roundToNearestPixel(width / closure_21) };
  items8[2] = size;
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
    closure_25(_modDef1657.View, obj8),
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
  obj4.children = closure_26(_modDef1657.View, obj6);
  return closure_25(sharedValue1, obj4);
});
let closure_34 = {
  code: "(function InterestGamePickerTsx4(){let[reduceMotion,trayProgress,footerHeight,FAN_OVERHANG,tokens]=this.__closure;return{opacity:reduceMotion?trayProgress.get():1,transform:[{translateY:reduceMotion?0:(1-trayProgress.get())*(footerHeight>0?footerHeight+FAN_OVERHANG:tokens.space.PX_128)}]};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePicker.tsx");

export default function InterestGamePicker(catalog) {
  catalog = catalog.catalog;
  _require = catalog;
  ({ performanceContext: c1, title, minSelection } = catalog);
  ({ onRowSeen, subtitle } = catalog);
  if (minSelection === undefined) {
    minSelection = c17;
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
  c17 = undefined;
  first3 = undefined;
  closure_20 = undefined;
  c21 = undefined;
  c22 = undefined;
  let callback;
  let stateFromStores;
  let roundToNearestPixelResult1;
  c34 = undefined;
  closure_35 = undefined;
  let bound;
  let results;
  let error;
  let onSelect;
  closure_41 = undefined;
  closure_42 = undefined;
  closure_43 = undefined;
  closure_44 = undefined;
  let memo;
  let stateFromStores2;
  let memo2;
  let memo4;
  let memo3;
  let memo5;
  let stateFromStores1;
  closure_53 = undefined;
  closure_54 = undefined;
  let memo6;
  let memo7;
  closure_57 = undefined;
  length = undefined;
  let sum1;
  let first4;
  c61 = undefined;
  closure_62 = undefined;
  let scrollY;
  let onScrollTo;
  let sharedValue;
  let result1;
  closure_69 = undefined;
  closure_70 = undefined;
  closure_71 = undefined;
  let onRemove;
  let onNext;
  const performanceTracker = _slicedToArray(
    noop.useState(() => {
      const random = Math.random();
      const interestPickerPerformance = new InterestPickerPerformance.InterestPickerPerformance(
        (arg0) => {
          const obj2 = {};
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          obj2.sample_rate = c0(18292).COVER_LOAD_SAMPLE_RATE;
          return c1(1257).track(ref2.WATERWHEELS_INTEREST_COVER_LOADED, obj2);
        },
        (arg0) => {
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          return c1(1257).track(ref2.WATERWHEELS_INTEREST_PICKER_READY, {});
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
  let tmp9 = callback(roundToNearestPixelResult, Math.max(nativeDefault.space.PX_64, tmp8[0]));
  const gridRow = tmp9;
  const bottom = useSafeAreaInsetsDefault().bottom;
  [first1, closure_13] = noop.useState(0);
  [first2, closure_15] = noop.useState(() => {
    set = new Set(c4);
    return Array.from(new Set(c4)).slice(0, closure_2_16);
  });
  let obj3 = require("useToken");
  let tmp = _slicedToArray;
  [str, c16] = noop.useState("");
  let tmp13 = _slicedToArray(noop.useState(""), 2);
  [tmp15, c17] = noop.useState(false);
  ref = noop.useRef(false);
  [first3, closure_20] = noop.useState(false);
  const tmp14 = _slicedToArray(noop.useState(false), 2);
  [tmp19, c21] = noop.useState(false);
  const tmp18 = _slicedToArray(noop.useState(false), 2);
  [tmp21, c22] = noop.useState(0);
  const ref1 = noop.useRef(null);
  noop.useRef(null);
  const ref2 = noop.useRef(false);
  const ref3 = noop.useRef(false);
  noop.useRef(false);
  const tmp24 = useKeyboardIsOpenDefault();
  const tmp20 = _slicedToArray(noop.useState(0), 2);
  const appEntryKey = require("AppEntryKeyContext").useAppEntryKey();
  callback = noop.useCallback(() => {
    closure_26.current = false;
    closure_27.current = false;
    _undefined9(false);
    const current = ref1.current;
    if (current != null) {
      current.blur();
    }
    closure_20(false);
  }, []);
  let items1 = [callback];
  const callback1 = noop.useCallback(() => {
    if (!ref4.current) {
      if (ref2.current) {
        closure_26.current = true;
      } else {
        callback();
      }
    }
  }, items1);
  const items2 = [callback];
  const callback2 = noop.useCallback(() => {
    closure_25.current = false;
    if (ref3.current) {
      callback();
    }
  }, items2);
  const items3 = [appEntryKey, callback1];
  const effect1 = noop.useEffect(() => {
    const keyboardIsOpen = _undefined(_undefined3[23]).getKeyboardIsOpen({ appEntryKey });
    const obj = _undefined(_undefined3[23]);
    const obj2 = { appEntryKey };
    return _undefined(_undefined3[23]).subscribeToKeyboardIsOpen(
      (arg0) => {
        let tmp = closure_0;
        if (closure_0) {
          tmp = !arg0;
        }
        closure_0 = arg0;
        if (tmp) {
          callback1();
        }
      },
      { appEntryKey },
    );
  }, items3);
  let size = useMeasuredLayoutDefault();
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
  let obj4 = require("AppEntryKeyContext");
  const items4 = [c9];
  stateFromStores = require("initialize").useStateFromStores(items4, () => _undefined6.useReducedMotion);
  let result = (num - 2 * ref - closure_15 * (first2 - 1)) / first2;
  const rounded = Math.floor(result * obj2.get());
  roundToNearestPixelResult1 = obj2.roundToNearestPixel(rounded / obj2.get());
  const sum = closure_15 + ((result - roundToNearestPixelResult1) * first2) / (first2 - 1);
  c34 = sum;
  let num3 = 4;
  if (roundToNearestPixelResult1 > 0) {
    const _Math = Math;
    const _Math2 = Math;
    num3 = Math.max(4, Math.ceil(num2 / (roundToNearestPixelResult1 / c21 + tmp31)) + 1);
  }
  closure_35 = obj.useRef(false);
  if (Number.isFinite(minSelection)) {
    let num4 = 0;
    if (!flag) {
      num4 = c17;
    }
    bound = Math.min(Math.max(minSelection, num4), c16);
  } else {
    bound = c17;
  }
  const tmp40 = useInterestGameSearchDefault(str);
  results = tmp40.results;
  error = tmp40.error;
  onSelect = tmp40.onSelect;
  const items5 = [results];
  ({ isLoading, retry } = tmp40);
  memo = obj.useMemo(() => {
    items = results;
    if (results == null) {
      items = [];
    }
    const found = items.filter(GameAutocompleteUtils.isGameAutocompleteResultAllowedInGameWidgets);
    return found.map((id) => id.id);
  }, items5);
  const tmp42 = str.trim().length > 0;
  closure_41 = tmp42;
  let tmp43 = first3;
  if (first3) {
    tmp43 = !tmp42;
  }
  closure_42 = tmp43;
  const items6 = [memo, catalog, first2];
  const memo1 = obj.useMemo(() => {
    items = [...first2];
    return Array.from(new Set(items));
  }, items6);
  const tmp45 = useGameRecordsDefault(memo1);
  closure_43 = tmp45;
  closure_44 = tmp42;
  let tmp46 = catalog;
  if (tmp42) {
    tmp46 = memo;
  }
  memo = tmp46;
  tmp31 = closure_15;
  const tmp32 = first2;
  const tmp4Result = require("initialize");
  const items7 = [closure_10];
  const items8 = [tmp46];
  stateFromStores1 = require("initialize").useStateFromStores(
    items7,
    () => memo.some((item) => null == game.getGame(item) && !game.hasNoData(item) && !game.didFetchingFail(item)),
    items8,
  );
  const tmp4Result7 = require("initialize");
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
      tmp2 = !ref6.current;
    }
    if (tmp2) {
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_ERROR);
    }
    ref6.current = stateFromStores2;
  }, items11);
  const items12 = [tmp45];
  memo2 = obj.useMemo(
    () =>
      new Map(
        closure_43.map((id) => {
          items = [id.id, id];
          return items;
        }),
      ),
    items12,
  );
  const items13 = [catalog, memo2];
  memo3 = obj.useMemo(() => {
    closure_0 = memo2;
    return _undefined.flatMap((item) => {
      value = closure_0.get(item);
      if (null != value) {
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
  }, items13);
  const items14 = [memo, memo2];
  memo4 = obj.useMemo(() => {
    closure_0 = memo2;
    return memo.flatMap((item) => {
      value = closure_0.get(item);
      if (null != value) {
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
  }, items14);
  if (tmp42) {
    memo3 = memo4;
  }
  const items15 = [memo3];
  memo5 = obj.useMemo(
    () =>
      Array.from({ length: Math.ceil(memo3.length / gesture) }, (arg0, arg1) =>
        memo3.slice(arg1 * first2, (arg1 + 1) * first2),
      ),
    items15,
  );
  let tmp51 = tmp42;
  if (tmp42) {
    tmp51 = isLoading;
  }
  if (!tmp51) {
    tmp51 = stateFromStores1;
  }
  stateFromStores1 = tmp51;
  let tmp97Result3 = tmp42;
  if (tmp42) {
    tmp97Result3 = !tmp51;
  }
  if (tmp97Result3) {
    tmp97Result3 = null == error;
  }
  if (tmp97Result3) {
    tmp97Result3 = 0 === memo3.length;
  }
  closure_53 = tmp53;
  let tmp55 = tmp54;
  if (!tmp42) {
    tmp55 = !tmp51;
  }
  closure_54 = tmp55;
  let tmp56 = tmp55;
  if (tmp55) {
    tmp56 = 0 === memo3.length;
  }
  let tmp57 = tmp42;
  if (tmp42) {
    tmp57 = !tmp51;
  }
  if (tmp57) {
    tmp57 = null != error;
  }
  const items16 = [memo2, first2];
  memo6 = obj.useMemo(() => {
    closure_0 = memo2;
    return first2.flatMap((item) => {
      value = closure_0.get(item);
      if (null != value) {
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
  }, items16);
  const items17 = [memo6];
  memo7 = obj.useMemo(() => memo6.map((id) => id.id), items17);
  let tmp58 = memo7.length >= bound;
  if (tmp58) {
    let tmp59 = !flag;
    if (flag) {
      tmp59 = memo7.length === first2.length;
    }
    tmp58 = tmp59;
  }
  closure_57 = tmp58;
  length = memo7.length;
  let num5 = 0;
  if (length > 0) {
    num5 = 64;
  }
  sum1 = first1 + num5;
  const items18 = [
    tmp55,
    roundToNearestPixelResult1,
    memo5,
    performanceTracker,
    first1,
    sum1,
    initialSelection.length > 0 || flag,
  ];
  const effect3 = obj.useEffect(() => {
    let tmp = closure_54;
    if (closure_54) {
      tmp = roundToNearestPixelResult1 > 0;
    }
    if (tmp) {
      let tmp4 = !closure_53;
      if (closure_53) {
        tmp4 = first1 > 0;
      }
      tmp = tmp4;
    }
    if (tmp) {
      let num3 = 0;
      const mapped = memo5.map((arr) => arr.map((id) => id.id));
      if (closure_53) {
        num3 = sum1;
      }
      first.setGames(mapped, num3);
    }
  }, items18);
  const tmpResult = tmp(noop.useState(memo6), 2);
  first4 = tmpResult[0];
  let tmp63 = memo6.length > 0;
  if (tmp63) {
    tmp63 = memo6.length !== first4.length || memo6.some((item, index) => item !== first4[index]);
    const tmp64 = memo6.length !== first4.length || memo6.some((item, index) => item !== first4[index]);
  }
  if (tmp63) {
    tmpResult[1](memo6);
  }
  let tmp66 = first4;
  if (flag) {
    tmp66 = first4;
    if (0 === length) {
      tmp66 = memo6;
    }
  }
  let tmp67 = (length > 0 || flag) && !tmp24;
  if (tmp67) {
    let tmp68 = !first3;
    if (first3) {
      tmp68 = tmp19;
    }
    tmp67 = tmp68;
  }
  c61 = tmp67;
  let tmp70 = !tmp43;
  const tmp4Result8 = require("initialize");
  if (!tmp43) {
    tmp70 = tmp54;
  }
  if (tmp70) {
    tmp70 = !tmp51;
  }
  let num6 = 0;
  if (tmp67) {
    let tmp71 = null;
    if (first1 > 0) {
      tmp71 = sum1;
    }
    num6 = tmp71;
  }
  const tmp6ResultResult = useInterestRowVisibilityDefault(onRowSeen, tmp70, num6);
  closure_62 = tmp6ResultResult;
  const tmp6Result = useInterestRowVisibilityDefault;
  const interestScrollHeader = require("InterestScrollHeader").useInterestScrollHeader(tmp6ResultResult.onScroll);
  scrollY = interestScrollHeader.scrollY;
  onScrollTo = tmp6ResultResult.onScrollTo;
  const items19 = [onScrollTo, scrollY, tmp43];
  const layoutEffect = obj.useLayoutEffect(() => {
    let tmp = closure_42;
    if (closure_42) {
      tmp = scrollY.get() > 0;
    }
    if (tmp) {
      tmp = null != ref2.current;
    }
    if (tmp) {
      const current = ref2.current;
      current.scrollTo({ y: 0, animated: false });
      const result = scrollY.set(0);
      onScrollTo(0);
    }
  }, items19);
  const tmp4Result9 = require("InterestScrollHeader");
  sharedValue = require("../../../../../_runtime/metro/01657__.js").useSharedValue(0);
  const tmp4Result10 = require("../../../../../_runtime/metro/01657__.js");
  const items20 = [c34, stateFromStores, sharedValue, first1, 64, nativeDefault];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp76, tmp77, tmp78, tmp79, tmp80, tmp81] = items20;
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
        diff = 1 - closure_1.get();
        if (closure_2 > 0) {
          tmp7 = closure_3;
          PX_128 = tmp5 + closure_3;
        } else {
          tmp6 = closure_4;
          PX_128 = closure_4.space.PX_128;
        }
        result = diff * PX_128;
      }
      return;
    }
  }
  const items21 = [tmp77, tmp78, tmp79, tmp80, tmp81];
  InterestGamePickerTsx4.__closure = items21;
  InterestGamePickerTsx4.__workletHash = 15140325438961;
  InterestGamePickerTsx4.__initData = tmp76;
  const items22 = [sharedValue, tmp67, stateFromStores, flag];
  const animatedStyle = require("../../../../../_runtime/metro/01657__.js").useAnimatedStyle(InterestGamePickerTsx4);
  const effect4 = obj.useEffect(() => {
    if (stateFromStores) {
      let obj = { duration: 100 };
    } else if (flag) {
      const obj2 = { duration: c61 ? closure_2_22 : set };
    } else {
      obj = c61 ? closure_2_11 : application_id;
    }
    let num = 0;
    if (c61) {
      num = 1;
    }
    let str = "respect-motion-settings";
    if (stateFromStores) {
      str = "animate-always";
    }
    const result = sharedValue.set(timing_timing.withTiming(num, obj, str));
  }, items22);
  noop.useRef(length);
  const items23 = [length];
  const effect5 = obj.useEffect(() => {
    if (ref7.current !== length) {
      ref7.current = length;
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const intl = util.intl;
      const obj = { count: length, max };
      AccessibilityAnnouncer.announce(intl.formatToPlainString(_modDef2711.v9v0uY, obj));
    }
  }, items23);
  const tmp4Result11 = require("../../../../../_runtime/metro/01657__.js");
  result1 = require("GameAutocompleteUtils").normalizeGameAutocompleteQuery(str);
  noop.useRef(null);
  const items24 = [result1, tmp51, error, results, memo4.length, onSearch];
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
        tmp2 = ref8.current === result1;
      }
      if (!tmp2) {
        ref8.current = result1;
        if (onSearch != null) {
          tmp7(result1.length, memo4.length);
        }
      }
    } else {
      ref8.current = null;
    }
  }, items24);
  closure_69 = obj.useRef(first2);
  const items25 = [onGameToggle, tmp43, memo3];
  closure_70 = obj.useCallback((arg0) => {
    closure_0 = arg0;
    if (!closure_35.current) {
      const current = closure_69.current;
      const hasItem = current.includes(arg0);
      if (hasItem) {
        if (hasItem) {
          let found = current.filter((item) => item !== closure_0);
        } else {
          found = [];
          found[HermesBuiltin.arraySpread(current, 0)] = arg0;
        }
        closure_69.current = found;
        closure_15(found);
        let num3 = -1;
        if (!closure_42) {
          num3 = memo3.findIndex((id) => id.id === closure_0);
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
  }, items25);
  const tmp87 = useStableCallbackDefault((arg0) => {
    if (!closure_35.current) {
      if (!closure_42) {
        callback();
        hasOwnProperty.dismiss();
      }
      const current = closure_69.current;
      if (current.length >= max) {
        if (!current.includes(arg0)) {
          const _Date = Date;
          const timestamp = Date.now();
          ref5.current = timestamp;
          const intl = util.intl;
          const obj = { count: max, max };
          const formatToPlainStringResult = intl.formatToPlainString(_modDef2711.v9v0uY, obj);
          const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
          const obj4 = { text: formatToPlainStringResult };
          ToastActionCreatorsDefault.open("INTEREST_GAME_PICKER_LIMIT", obj4);
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(formatToPlainStringResult);
        }
      }
      if (closure_44) {
        onSelect(arg0);
      }
      const hasItem = current.includes(arg0);
      const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
      result1 = HapticUtils.triggerHapticFeedback(hasItem ? HapticFeedbackTypes.SELECTION : HapticFeedbackTypes.RIGID);
      closure_70(arg0);
    }
  });
  closure_71 = tmp87;
  const items26 = [tmp58, onContinue, memo7];
  const callback3 = obj.useCallback(() => {
    const current = closure_35.current;
    let tmp2 = !current;
    if (!current) {
      tmp2 = closure_57;
    }
    if (tmp2) {
      closure_35.current = true;
      _undefined3(memo7);
    }
  }, items26);
  onRemove = tmp6(7247)((arg0) => {
    const current = closure_69.current;
    if (current.includes(arg0)) {
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
      closure_70(arg0);
    }
  });
  const tmp4Result12 = require("GameAutocompleteUtils");
  const tmp90 = useStableCallbackDefault(() => {
    const current = closure_69.current;
    closure_0 = memo2;
    const flatMapResult = current.flatMap((item) => {
      value = closure_0.get(item);
      if (null != value) {
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
    let current2 = closure_35.current;
    if (!current2) {
      current2 = flatMapResult.length < bound;
    }
    if (!current2) {
      let tmp4 = flag;
      if (flag) {
        tmp4 = flatMapResult.length !== closure_69.current.length;
      }
      current2 = tmp4;
    }
    if (!current2) {
      closure_35.current = true;
      if (ref.current) {
        tmp5.current = false;
        ActionSheetActionCreatorsDefault.hideActionSheet(c28);
      }
      _undefined3(flatMapResult.map((id) => id.id));
    }
  });
  onNext = tmp90;
  const tmp89 = useStableCallbackDefault((arg0) => {
    onRemove(arg0);
    if (tmp2) {
      _undefined8(false);
    }
    tmp2 = 1 === memo6.length && memo6[0].id === arg0;
  });
  const tmp91 = useStableCallbackDefault(() => {
    let tmp = closure_69.current.length > 0;
    if (tmp) {
      tmp = !closure_35.current;
    }
    if (tmp) {
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
      _undefined8(true);
    }
  });
  const effect7 = obj.useEffect(
    () => () => {
      if (ref.current) {
        c1(dependencyMap[36]).hideActionSheet(appEntryKey);
        const obj = c1(dependencyMap[36]);
      }
    },
    [],
  );
  const items27 = [onSkip, memo7];
  const items28 = [callback];
  const callback4 = obj.useCallback(() => {
    if (!closure_35.current) {
      tmp.current = true;
      _undefined4(memo7);
    }
  }, items27);
  const items29 = [catalog];
  const callback5 = obj.useCallback(() => {
    callback();
    hasOwnProperty.dismiss();
  }, items28);
  let callback6 = obj.useCallback(() => {
    const useGame = useGame2.useGame;
    items = [
      ...c0.map((item) => {
        items = [item, true];
        return items;
      }),
    ];
    useGame.refetchMany.apply(items);
  }, items29);
  let obj5 = { style: tmp9.screen, children: null };
  const obj6 = {
    ref,
    onLayout,
    style: tmp9.body,
    pointerEvents: null,
    accessibilityElementsHidden: null,
    importantForAccessibility: null,
    children: null,
  };
  let str2 = "auto";
  let str3 = "auto";
  if (tmp99Result4) {
    str3 = "none";
  }
  obj6.pointerEvents = str3;
  obj6.accessibilityElementsHidden = tmp99Result4;
  let str4 = str2;
  if (tmp99Result4) {
    str4 = "no-hide-descendants";
  }
  obj6.importantForAccessibility = str4;
  const obj7 = { style: tmp9.header, children: null };
  const items30 = [ref2(performanceTracker, { style: tmp9.navLeading }), ,];
  const obj8 = { style: tmp9.navLeading };
  const tmp92 = useStableCallbackDefault(() => {
    let current = 0 === closure_69.current.length;
    if (!current) {
      current = closure_35.current;
    }
    if (!current) {
      current = ref.current;
    }
    if (!current) {
      ref.current = true;
      const obj2 = { key, content: null };
      const obj3 = {
        initialGames: memo6,
        minSelection: bound,
        hasUnresolvedSelection: null,
        onRemove: null,
        onNext: null,
        onDismiss: null,
      };
      let tmp11 = flag;
      const obj = ActionSheetActionCreators;
      if (true) {
        tmp11 = memo6.length !== first2.length;
      }
      obj3.hasUnresolvedSelection = tmp11;
      obj3.onRemove = onRemove;
      obj3.onNext = onNext;
      obj3.onDismiss = function onDismiss() {
        ref.current = false;
      };
      obj2.content = closure_2_25(InterestReviewGamesSheetDefault, obj3);
      obj.showActionSheet(obj2);
    }
  });
  items30[1] = ref2(performanceTracker, {
    style: tmp9.navTitle,
    collapsable: false,
    children: ref2(require("InterestScrollHeader").InterestCompactTitle, { title, scrollY, collapseOffset: tmp21 }),
  });
  const obj10 = {
    style: tmp9.navActions,
    onLayout(nativeEvent) {
      return closure_10(nativeEvent.nativeEvent.layout.width);
    },
    children: null,
  };
  let intl = tmp4(1112).intl;
  const t = tmp4(1112).t;
  const obj11 = { top: true, children: null };
  const obj9 = {
    style: tmp9.navTitle,
    collapsable: false,
    children: ref2(require("InterestScrollHeader").InterestCompactTitle, { title, scrollY, collapseOffset: tmp21 }),
  };
  obj10.children = ref2(require("HeaderShared").HeaderTextButton, {
    label: intl.string(flag ? t["ETE/oC"] : t["5Wxrcd"]),
    labelStyle: tmp9.skip,
    onPress: callback4,
  });
  items30[2] = ref2(performanceTracker, obj10);
  obj7.children = items30;
  obj11.children = ref3(performanceTracker, obj7);
  const items31 = [ref2(require("common/SafeAreaView").SafeAreaPaddingView, obj11)];
  const obj13 = {
    ref: ref2,
    stickyHeaderIndices: [1],
    onScroll: interestScrollHeader.onScroll,
    onLayout(nativeEvent) {
      closure_62.onViewportLayout(nativeEvent);
      first.setViewport(nativeEvent.nativeEvent.layout.height);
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
  const items32 = [tmp9.content];
  if (tmp24) {
    let num8 = 0;
    if (!tmp97Result3) {
      num8 = tmp6(575).space.PX_16;
    }
    let sum2 = num8;
  } else if (0 !== length) {
    let num7 = 0;
    if (!tmp97Result3) {
      num7 = tmp6(575).space.PX_32;
    }
    sum2 = sum1 + num7;
  } else {
    sum2 = bottom;
  }
  items32[1] = { paddingBottom: sum2 };
  obj13.contentContainerStyle = items32;
  obj13.onScrollBeginDrag = function onScrollBeginDrag() {
    closure_25.current = first3;
    if (closure_42) {
      closure_27.current = true;
      _undefined9(true);
      closure_26.current = false;
      hasOwnProperty.dismiss();
    }
  };
  obj13.onScrollEndDrag = callback2;
  obj13.onMomentumScrollEnd = callback2;
  let str5 = "on-drag";
  if (tmp43) {
    str5 = "none";
  }
  obj13.keyboardDismissMode = str5;
  const obj14 = {
    style: tmp9.intro,
    collapsable: false,
    onLayout(nativeEvent) {
      return _undefined10(nativeEvent.nativeEvent.layout.height);
    },
    children: null,
  };
  const items33 = [
    ref2(require("Text/Text").Heading, {
      variant: "heading-xl/semibold",
      color: "text-strong",
      style: tmp9.subtitle,
      children: title,
    }),
    ref2(require("Text/Text").Text, {
      style: tmp9.subtitle,
      variant: "body-sm/normal",
      color: "text-default",
      lineBreakStrategyIOS: "push-out",
      textBreakStrategy: "balanced",
      children: subtitle,
    }),
  ];
  obj14.children = items33;
  const items34 = [ref3(performanceTracker, obj14), ,];
  const obj17 = { children: null };
  const obj18 = { style: tmp9.search, children: null };
  const items35 = [ref2(InterestSearchShadowDefault, { scrollY, collapseOffset: tmp21 })];
  const obj19 = { style: tmp9.searchField, children: null };
  const obj20 = {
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
  const intl2 = tmp4(1112).intl;
  obj20.accessibilityLabel = intl2.string(_modDef2711["8Xenq+"]);
  obj20.onChange = function onChange(arg0) {
    closure_27.current = false;
    _undefined9(false);
    _undefined7(arg0);
  };
  obj20.onFocus = function onFocus() {
    closure_27.current = false;
    _undefined9(false);
    closure_20(true);
    closure_25.current = false;
    closure_26.current = false;
  };
  obj20.onBlur = callback1;
  obj20.onSubmitEditing = callback5;
  const intl3 = tmp4(1112).intl;
  obj20.placeholder = intl3.string(_modDef2711["8Xenq+"]);
  obj19.children = ref2(require("Search/SearchBar").SearchBar, obj20);
  items35[1] = ref2(performanceTracker, obj19);
  obj18.children = items35;
  obj17.children = ref3(performanceTracker, obj18);
  items34[1] = ref2(performanceTracker, obj17);
  const obj21 = {
    style: tmp9.content,
    onLayout(nativeEvent) {
      closure_62.onContentLayout(nativeEvent);
      first.setContentTop(nativeEvent.nativeEvent.layout.y);
    },
    children: null,
  };
  let tmp99Result = tmp43;
  if (tmp43) {
    const obj22 = { selection: first2, onGamePress: tmp87 };
    tmp99Result = tmp99(tmp6(18299), obj22);
  }
  const items36 = [tmp99Result, , , ,];
  let tmp97Result = !tmp43;
  if (!tmp43) {
    tmp97Result = tmp51;
  }
  if (tmp97Result) {
    const obj23 = {
      style: tmp9.grid,
      accessible: true,
      accessibilityLabel: null,
      accessibilityState: null,
      children: null,
    };
    const intl4 = tmp4(1112).intl;
    obj23.accessibilityLabel = intl4.string(tmp4(1112).t.ZTNur7);
    obj23.accessibilityState = { busy: true };
    let arr = roundToNearestPixelResult1 > 0;
    if (arr) {
      const _Array = Array;
      const obj24 = { length: num3 };
      arr = Array.from(obj24, (arg0, arg1) => {
        let obj = {
          style: null,
          children: Array.from({ length: gesture }, (arg0, arg1) => {
            const obj = { style: null, children: null };
            const size = { width, height: onGameToggle.roundToNearestPixel(width / c21) };
            obj.style = size;
            const obj2 = { style: null };
            items = [,];
            ({ screen: arr[0], tileWrapper: arr[1] } = gridRow);
            obj2.style = items;
            const items1 = [closure_25(c1(18286), obj2), closure_25(c1(18287), { radius })];
            obj.children = items1;
            return closure_26(first, obj, arg1);
          }),
        };
        items = [gridRow.gridRow, { columnGap }];
        obj.style = items;
        return closure_2_25(React5, obj, arg1);
      });
    }
    const items37 = [arr];
    const obj25 = {
      count: num3 * tmp32,
      tileWidth: roundToNearestPixelResult1,
      columnGap: sum,
      radius: roundToNearestPixelResult,
    };
    items37[1] = tmp99(tmp6(18288), obj25);
    obj23.children = items37;
    tmp97Result = tmp97(tmp98, obj23);
  }
  items36[1] = tmp97Result;
  if (tmp97Result3) {
    const obj26 = { style: tmp9.empty, children: null };
    const obj27 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: null };
    const intl5 = tmp4(1112).intl;
    obj27.children = intl5.string(tmp6(2711).w5cRz0);
    const items38 = [tmp99(tmp4(5672).Heading, obj27)];
    const obj28 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: null };
    const intl6 = tmp4(1112).intl;
    obj28.children = intl6.string(tmp6(2711).Khsqzs);
    items38[1] = tmp99(tmp4(5672).Text, obj28);
    obj26.children = items38;
    tmp97Result3 = tmp97(tmp98, obj26);
  }
  items36[2] = tmp97Result3;
  let tmp97Result4 = !tmp43;
  if (!tmp43) {
    if (!tmp56) {
      tmp56 = tmp57;
    }
    tmp97Result4 = tmp56;
  }
  if (tmp97Result4) {
    const obj29 = { style: tmp9.status, children: null };
    const obj30 = { variant: "body-md/semibold", color: "text-strong", style: tmp9.subtitle, children: null };
    if (!stateFromStores2) {
      if (!tmp57) {
        let V7UsE0 = tmp6(2711).V7UsE0;
      }
      obj30.children = tmp105(V7UsE0);
      const items39 = [tmp99(tmp4(5672).Heading, obj30), ,];
      const obj31 = { variant: "body-sm/normal", color: "text-muted", style: tmp9.subtitle, children: null };
      if (!stateFromStores2) {
        if (!tmp57) {
          let OYUipC = tmp6(2711).OYUipC;
        }
        obj31.children = tmp107(OYUipC);
        items39[1] = tmp99(tmp4(5672).Text, obj31);
        if (!stateFromStores2) {
          stateFromStores2 = tmp57;
        }
        if (stateFromStores2) {
          if (tmp57) {
            callback6 = retry;
          }
          const obj32 = { onPress: callback6, size: "sm", text: null, variant: "primary" };
          const intl7 = tmp4(1112).intl;
          obj32.text = intl7.string(tmp4(1112).t["5911Lb"]);
          stateFromStores2 = tmp99(tmp4(5686).Button, obj32);
        }
        items39[2] = stateFromStores2;
        obj29.children = items39;
        tmp97Result4 = tmp97(tmp98, obj29);
      }
      OYUipC = tmp6(2711)["+z/i45"];
    }
    V7UsE0 = tmp6(2711)["+np3yH"];
  }
  items36[3] = tmp97Result4;
  let tmp99Result3 = !tmp43;
  if (!tmp43) {
    tmp99Result3 = !tmp51;
  }
  if (tmp99Result3) {
    tmp99Result3 = !tmp57;
  }
  if (tmp99Result3) {
    tmp99Result3 = memo3.length > 0;
  }
  if (tmp99Result3) {
    tmp99Result3 = roundToNearestPixelResult1 > 0;
  }
  if (tmp99Result3) {
    const obj33 = {
      games: memo3,
      tileWidth: roundToNearestPixelResult1,
      columnGap: sum,
      radius: roundToNearestPixelResult,
      gridStyle: tmp9.grid,
      onRevealedChange: null,
      children: null,
    };
    let setGridRevealed;
    if (!tmp42) {
      setGridRevealed = tmp6ResultResult.setGridRevealed;
    }
    obj33.onRevealedChange = setGridRevealed;
    const tmp6Result2 = tmp6(18285);
    obj33.children =
      roundToNearestPixelResult1 > 0 &&
      memo5.map((arr, index) => {
        closure_0 = index;
        const obj = {
          style: null,
          onLayout(nativeEvent) {
            closure_62.onRowLayout(closure_0 + 1, nativeEvent);
            if (!closure_41) {
              first.setRow(closure_0, nativeEvent.nativeEvent.layout);
            }
          },
          children: arr.map((game, index) => {
            const hasItem = first2.includes(game.id);
            let tmp2 = !hasItem;
            if (!hasItem) {
              tmp2 = memo7.length >= closure_3_16;
            }
            return closure_3_25(
              closure_33,
              {
                game,
                performanceTracker,
                gridPosition: closure_0 * gesture + index,
                width: roundToNearestPixelResult1,
                selected: hasItem,
                unavailable: tmp2,
                reduceMotion: stateFromStores,
                styles,
                radius,
                onPress,
              },
              game.id,
            );
          }),
        };
        items = [styles.gridRow, { columnGap }];
        obj.style = items;
        return ref2(first, obj, index);
      });
    let str6 = "browse";
    if (tmp42) {
      str6 = "search";
    }
    tmp99Result3 = tmp99(tmp6Result2, obj33, str6);
    const tmp112 =
      roundToNearestPixelResult1 > 0 &&
      memo5.map((arr, index) => {
        closure_0 = index;
        const obj = {
          style: null,
          onLayout(nativeEvent) {
            closure_62.onRowLayout(closure_0 + 1, nativeEvent);
            if (!closure_41) {
              first.setRow(closure_0, nativeEvent.nativeEvent.layout);
            }
          },
          children: arr.map((game, index) => {
            const hasItem = first2.includes(game.id);
            let tmp2 = !hasItem;
            if (!hasItem) {
              tmp2 = memo7.length >= closure_3_16;
            }
            return closure_3_25(
              closure_33,
              {
                game,
                performanceTracker,
                gridPosition: closure_0 * gesture + index,
                width: roundToNearestPixelResult1,
                selected: hasItem,
                unavailable: tmp2,
                reduceMotion: stateFromStores,
                styles,
                radius,
                onPress,
              },
              game.id,
            );
          }),
        };
        items = [styles.gridRow, { columnGap }];
        obj.style = items;
        return ref2(first, obj, index);
      });
  }
  items36[4] = tmp99Result3;
  obj21.children = items36;
  items34[2] = ref3(performanceTracker, obj21);
  obj13.children = items34;
  items31[1] = ref3(_modDef1657.ScrollView, obj13);
  obj6.children = items31;
  const items40 = [ref3(performanceTracker, obj6), ,];
  let tmp113 = !tmp67;
  if (tmp67) {
    tmp113 = tmp99Result4;
  }
  const obj34 = {
    accessibilityElementsHidden: tmp113,
    importantForAccessibility: null,
    pointerEvents: null,
    style: null,
    children: null,
  };
  if (!tmp67) {
    str2 = "no-hide-descendants";
  }
  obj34.importantForAccessibility = str2;
  let str7 = "none";
  if (tmp67) {
    str7 = "none";
    if (!tmp99Result4) {
      str7 = "box-none";
    }
  }
  obj34.pointerEvents = str7;
  const items41 = [tmp9.footerPosition, animatedStyle];
  obj34.style = items41;
  const obj35 = { pointerEvents: "box-none", style: tmp9.footer, children: null };
  const obj36 = {
    onLayout(nativeEvent) {
      return closure_13(nativeEvent.nativeEvent.layout.height);
    },
    style: null,
    children: null,
  };
  const items42 = [tmp9.footerContent];
  const obj12 = { label: intl.string(flag ? t["ETE/oC"] : t["5Wxrcd"]), labelStyle: tmp9.skip, onPress: callback4 };
  const obj15 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp9.subtitle, children: title };
  const obj16 = {
    style: tmp9.subtitle,
    variant: "body-sm/normal",
    color: "text-default",
    lineBreakStrategyIOS: "push-out",
    textBreakStrategy: "balanced",
    children: subtitle,
  };
  items42[1] = { paddingBottom: Math.max(bottom, nativeDefault.space.PX_16) };
  obj36.style = items42;
  const obj38 = { style: tmp9.footerActions, children: null };
  const obj39 = { style: tmp9.nextButton, children: null };
  const obj40 = { text: null, disabled: null, onPress: null, size: "lg", variant: "primary" };
  const intl8 = tmp4(1112).intl;
  obj40.text = intl8.string(require("util").t.PDTjLN);
  obj40.disabled = !tmp58;
  obj40.onPress = callback3;
  obj39.children = ref2(require("components/Button/Button").Button, obj40);
  obj38.children = ref2(performanceTracker, obj39);
  obj36.children = ref2(performanceTracker, obj38);
  const items43 = [ref2(performanceTracker, obj36)];
  const obj41 = { pointerEvents: "box-none", style: null, children: null };
  const items44 = [tmp9.fan];
  const obj37 = { paddingBottom: Math.max(bottom, nativeDefault.space.PX_16) };
  items44[1] = { bottom: Math.max(bottom, nativeDefault.space.PX_16) };
  obj41.style = items44;
  obj41.children = ref2(InterestGameTrayDefault, {
    games: tmp66,
    reduceMotion: stateFromStores,
    firstRun: !flag,
    onOpenSheet: tmp92,
    onOpenDeck: tmp91,
  });
  items43[1] = ref2(performanceTracker, obj41);
  obj35.children = items43;
  obj34.children = ref3(performanceTracker, obj35);
  items40[1] = ref2(_modDef1657.View, obj34);
  if (tmp99Result4) {
    const obj44 = {
      games: memo6,
      safeAreaBottom: bottom,
      canContinue: tmp58,
      reduceMotion: stateFromStores,
      onRemove: tmp89,
      onDismiss() {
        return _undefined8(false);
      },
      onNext: tmp90,
    };
    tmp99Result4 = tmp99(tmp6(18620), obj44);
  }
  items40[2] = tmp99Result4;
  obj5.children = items40;
  return ref3(performanceTracker, obj5);
}
