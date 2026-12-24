// discord_app/modules/waterwheels/interest/native/InterestGamePicker.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import _modDef2773 from "../../Waterwheels.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import useBackPressHandlerDefault from "../../../routing/native/useBackPressHandler.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import GameAutocompleteUtils from "../../../games/autocomplete/GameAutocompleteUtils.tsx";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import useGame2 from "../../../games/hooks/useGame.tsx";
import useGameRecordsDefault from "../../../games/hooks/useGameRecords.tsx";
import InterestPickerPerformance from "InterestPickerPerformance.tsx";
import useInterestGameSearchDefault from "useInterestGameSearch.tsx";
import InterestReviewGamesSheetDefault from "InterestReviewGamesSheet.tsx";
import InterestGameTileDefault from "InterestGameTile.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import GameStore from "../../../games/GameStore.tsx";

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
const useKeyboardIsOpenDefault = useKeyboardIsOpen;

require = fn;
get_ActivityIndicator = fn(17);
({ Keyboard: hasOwnProperty, PixelRatio: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const InterestGamePickerConstants = fn(15752);
({
  FIRST_RUN_TRAY_ENTER: closure_10,
  FIRST_RUN_TRAY_EXIT: closure_11,
  FOOTER_BORDER_WIDTH: closure_12,
  GRID_GAP: map1,
  MAX_GRID_TILE_WIDTH: closure_14,
  MIN_GRID_COLUMNS: closure_15,
  MAX_SELECTIONS: closure_16,
  MIN_SELECTIONS: closure_17,
  SCREEN_HORIZONTAL_PADDING: closure_18,
  INTEREST_GAME_TRAY_HEIGHT: closure_19,
  TILE_ASPECT_RATIO: closure_20,
} = InterestGamePickerConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_22, jsxs: closure_23 } = jsxProd);
let c24 = "waterwheels-interest-review-games";
const createStyles = fn(5398);
let closure_25 = createStyles.createStyles((borderRadius, minWidth) => {
  const obj = {
    screen: { flex: 1 },
    body: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    header: null,
    skip: null,
    cancel: null,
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
    status: null,
    footerPosition: null,
    footer: null,
    footerContent: null,
    fade: null,
    fan: null,
    centeredFan: null,
    footerActions: null,
    nextButton: null,
  };
  const obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.header = {
    height: nativeDefault.space.PX_64,
    paddingHorizontal: right,
    paddingVertical: nativeDefault.space.PX_4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const obj3 = {
    height: nativeDefault.space.PX_64,
    paddingHorizontal: right,
    paddingVertical: nativeDefault.space.PX_4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  };
  obj.skip = { color: nativeDefault.colors.TEXT_BRAND };
  const obj4 = { color: nativeDefault.colors.TEXT_BRAND };
  obj.cancel = { color: nativeDefault.colors.TEXT_MUTED };
  obj.content = { flexGrow: 1 };
  const obj5 = { color: nativeDefault.colors.TEXT_MUTED };
  obj.empty = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: right,
    gap: nativeDefault.space.PX_4,
  };
  const obj6 = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: right,
    gap: nativeDefault.space.PX_4,
  };
  obj.intro = {
    flexShrink: 0,
    alignItems: "center",
    gap: nativeDefault.space.PX_4,
    paddingHorizontal: right,
    paddingTop: nativeDefault.space.PX_12,
    paddingBottom: nativeDefault.space.PX_16,
  };
  obj.subtitle = { textAlign: "center" };
  const obj7 = {
    flexShrink: 0,
    alignItems: "center",
    gap: nativeDefault.space.PX_4,
    paddingHorizontal: right,
    paddingTop: nativeDefault.space.PX_12,
    paddingBottom: nativeDefault.space.PX_16,
  };
  obj.search = { flexShrink: 0, paddingHorizontal: right, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 };
  const obj8 = { flexShrink: 0, paddingHorizontal: right, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 };
  obj.searchField = {
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
    borderRadius: nativeDefault.radii.md,
  };
  obj.navLeading = { minWidth, flexShrink: 0, alignItems: "flex-start" };
  obj.navTitle = { flex: 1, alignSelf: "stretch", justifyContent: "center", minWidth: 0 };
  obj.navActions = { minWidth, flexShrink: 0, alignItems: "flex-end" };
  obj.grid = { gap, paddingHorizontal: right, paddingTop: 0 };
  obj.gridRow = { flexDirection: "row" };
  obj.tileWrapper = { borderRadius };
  const obj10 = { gap, paddingHorizontal: right, paddingTop: 0 };
  const obj11 = { borderRadius };
  const obj9 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md };
  obj.status = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: right,
  };
  obj.footerPosition = { position: "absolute", bottom: 0, left: 0, right: 0 };
  obj.footer = { paddingTop: 64 };
  const obj12 = {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: right,
  };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_TOP_HIGH);
  obj.footerContent = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    borderTopWidth,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingHorizontal: right,
    paddingTop: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.fade = { position: "absolute", bottom: 0, left: 0, right: 0 };
  obj.fan = { position: "absolute", left: right, width: "50%", maxWidth: 200 };
  obj.centeredFan = { position: "absolute", left: right, right };
  const obj13 = {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    borderTopWidth,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingHorizontal: right,
    paddingTop: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.footerActions = { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
  const obj14 = { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
  obj.nextButton = { minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 };
  return obj;
});
let closure_26 = {
  code: "(function InterestGamePickerTsx1(generation){let[catalogScrollGeneration,scrollTo,scrollRef,scrollY]=this.__closure;catalogScrollGeneration.set(generation);scrollTo(scrollRef,0,0,false);scrollY.set(0);})",
};
let closure_27 = {
  code: "(function InterestGamePickerTsx2(){let[reduceMotion,allowEmptySelection,trayProgress,footerHeight,footerInset,tokens]=this.__closure;return{opacity:reduceMotion||allowEmptySelection?trayProgress.get():1,transform:[{translateY:reduceMotion||allowEmptySelection?0:(1-trayProgress.get())*(footerHeight>0?footerInset:tokens.space.PX_128)}]};})",
};
let closure_28 = {
  code: "(function InterestGamePickerTsx3(){let[trayProgress]=this.__closure;return{opacity:trayProgress.get()};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePicker.tsx");

export default function InterestGamePicker(catalog) {
  catalog = catalog.catalog;
  _require = catalog;
  ({ performanceContext: c1, onRowSeen, title, minSelection } = catalog);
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
  c5 = flag;
  const onGameToggle = catalog.onGameToggle;
  const onSearch = catalog.onSearch;
  c10 = undefined;
  first1 = undefined;
  closure_14 = undefined;
  first2 = undefined;
  closure_16 = undefined;
  c17 = undefined;
  first3 = undefined;
  closure_21 = undefined;
  c23 = undefined;
  let animatedRef;
  let stateFromStores;
  let bound;
  let roundToNearestPixelResult1;
  c37 = undefined;
  closure_38 = undefined;
  let results;
  let error;
  let onSelect;
  closure_43 = undefined;
  closure_44 = undefined;
  closure_45 = undefined;
  let memo;
  let stateFromStores2;
  let memo2;
  let memo4;
  let memo3;
  let memo5;
  let stateFromStores1;
  closure_54 = undefined;
  let stateFromStoresArray;
  let memo6;
  let memo7;
  closure_58 = undefined;
  closure_59 = undefined;
  let sum1;
  let first4;
  closure_62 = undefined;
  closure_63 = undefined;
  let scrollY;
  let sharedValue1;
  let result2;
  closure_69 = undefined;
  closure_70 = undefined;
  closure_71 = undefined;
  let onRemove;
  const performanceTracker = _slicedToArray(
    noop.useState(() => {
      const random = Math.random();
      const interestPickerPerformance = new InterestPickerPerformance.InterestPickerPerformance(
        (arg0) => {
          const obj2 = {};
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          obj2.sample_rate = c0(15753).COVER_LOAD_SAMPLE_RATE;
          return c1(1259).track(constants.WATERWHEELS_INTEREST_COVER_LOADED, obj2);
        },
        (arg0) => {
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          return c1(1259).track(constants.WATERWHEELS_INTEREST_PICKER_READY, {});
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
      _undefined(_undefined3[11]).PICKER_READY_TIMEOUT_MS,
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
  let obj3 = require("useToken");
  let tmp = _slicedToArray;
  [tmp9, c10] = noop.useState(0);
  const tmp10 = _slicedToArray(noop.useState(0), 2);
  closure_11 = tmp10[1];
  const tmp11 = animatedRef(roundToNearestPixelResult, Math.max(nativeDefault.space.PX_64, tmp9, tmp10[0]));
  closure_12 = tmp11;
  const bottom = useSafeAreaInsetsDefault().bottom;
  [first1, closure_14] = noop.useState(0);
  [first2, closure_16] = noop.useState(() => {
    set = new Set(c4);
    return Array.from(new Set(c4)).slice(0, max);
  });
  const tmp8 = _slicedToArray(noop.useState(0), 2);
  [arr3, c17] = noop.useState("");
  ref = noop.useRef(arr3);
  const ref2 = noop.useRef(false);
  [first3, closure_21] = noop.useState(false);
  const ref3 = noop.useRef(false);
  const tmp16 = _slicedToArray(noop.useState(""), 2);
  [tmp20, c23] = noop.useState(0);
  const ref1 = noop.useRef(null);
  const tmp19 = _slicedToArray(noop.useState(0), 2);
  animatedRef = require("../../../../../_runtime/metro/01662__.js").useAnimatedRef();
  noop.useRef(0);
  let obj4 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const ref5 = noop.useRef(false);
  noop.useRef(false);
  const tmp24 = useKeyboardIsOpenDefault();
  let obj5 = require("../../../../../_runtime/metro/01662__.js");
  const appEntryKey = require("AppEntryKeyContext").useAppEntryKey();
  const callback = noop.useCallback(() => {
    closure_29.current = false;
    closure_22.current = false;
    const current = ref1.current;
    if (current != null) {
      current.blur();
    }
    closure_21(false);
  }, []);
  let items1 = [callback];
  const callback1 = noop.useCallback(() => {
    if (ref5.current) {
      closure_29.current = true;
    } else {
      callback();
    }
  }, items1);
  const items2 = [callback];
  const callback2 = noop.useCallback(() => {
    closure_28.current = false;
    if (ref6.current) {
      callback();
    }
  }, items2);
  const items3 = [appEntryKey, callback1];
  const effect1 = noop.useEffect(() => {
    const keyboardIsOpen = _undefined(_undefined3[16]).getKeyboardIsOpen({ appEntryKey });
    const obj = _undefined(_undefined3[16]);
    const obj2 = { appEntryKey };
    return _undefined(_undefined3[16]).subscribeToKeyboardIsOpen(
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
  const obj6 = require("AppEntryKeyContext");
  const tmp30 = useBackPressHandlerDefault;
  let isAndroidResult = require("PlatformUtils").isAndroid();
  if (isAndroidResult) {
    let tmp32 = first3;
    if (!first3) {
      tmp32 = arr3.length > 0;
    }
    isAndroidResult = tmp32;
  }
  tmp30(() => {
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
      let flag = tmp4;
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
  let size = tmp6(9068)();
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
  const obj7 = require("PlatformUtils");
  const items4 = [performanceTracker];
  stateFromStores = require("initialize").useStateFromStores(items4, () => first.useReducedMotion);
  let result1 = ref;
  let diff = num - 2 * ref;
  bound = Math.max(first2, Math.floor((diff + first1) / (closure_14 + first1)));
  let result = (diff - first1 * (bound - 1)) / bound;
  const bound1 = Math.min(result, closure_14);
  const rounded = Math.floor(bound1 * obj2.get());
  roundToNearestPixelResult1 = obj2.roundToNearestPixel(rounded / obj2.get());
  const sum = first1 + ((bound1 - roundToNearestPixelResult1) * bound) / (bound - 1);
  c37 = sum;
  if (bound1 < result) {
    result1 = (num - roundToNearestPixelResult1 * bound - sum * (bound - 1)) / 2;
  }
  let num3 = 4;
  if (roundToNearestPixelResult1 > 0) {
    const _Math = Math;
    const _Math2 = Math;
    num3 = Math.max(4, Math.ceil(num2 / (roundToNearestPixelResult1 / first3 + tmp37)) + 1);
  }
  closure_38 = obj.useRef(false);
  if (Number.isFinite(minSelection)) {
    let num4 = 0;
    if (!flag) {
      num4 = c17;
    }
    let bound2 = Math.min(Math.max(minSelection, num4), closure_16);
  } else {
    bound2 = c17;
  }
  const tmp47 = useInterestGameSearchDefault(arr3);
  results = tmp47.results;
  error = tmp47.error;
  onSelect = tmp47.onSelect;
  const items5 = [results];
  ({ isLoading, retry } = tmp47);
  memo = obj.useMemo(() => {
    items = results;
    if (results == null) {
      items = [];
    }
    const found = items.filter(GameAutocompleteUtils.isGameAutocompleteResultAllowedInGameWidgets);
    return found.map((id) => id.id);
  }, items5);
  const tmp49 = arr3.trim().length > 0;
  closure_43 = tmp49;
  const items6 = [memo, catalog, first2];
  const memo1 = obj.useMemo(() => {
    items = [...first2];
    return Array.from(new Set(items));
  }, items6);
  const tmp51 = useGameRecordsDefault(memo1);
  closure_44 = tmp51;
  closure_45 = tmp49;
  let tmp52 = catalog;
  if (tmp49) {
    tmp52 = memo;
  }
  memo = tmp52;
  tmp37 = first1;
  const tmp4Result = require("initialize");
  const items7 = [c9];
  const items8 = [tmp52];
  stateFromStores1 = require("initialize").useStateFromStores(
    items7,
    () => memo.some((item) => null == game.getGame(item) && !game.hasNoData(item) && !game.didFetchingFail(item)),
    items8,
  );
  const tmp4Result9 = require("initialize");
  const tmp53 = c9;
  const items9 = [c9];
  const items10 = [catalog];
  stateFromStores2 = require("initialize").useStateFromStores(
    items9,
    () => _undefined.some((item) => closure_1_9.didFetchingFail(item)),
    items10,
  );
  noop.useRef(stateFromStores2);
  const items11 = [stateFromStores2];
  const effect2 = obj.useEffect(() => {
    let tmp2 = stateFromStores2;
    if (stateFromStores2) {
      tmp2 = !ref8.current;
    }
    if (tmp2) {
      const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_ERROR);
    }
    ref8.current = stateFromStores2;
  }, items11);
  const items12 = [tmp51];
  memo2 = obj.useMemo(
    () =>
      new Map(
        closure_44.map((id) => {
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
      if (obj.isInterestPickerGameAvailable(value)) {
        items = [value];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }, items13);
  const items14 = [memo, memo2];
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
  if (tmp49) {
    memo3 = memo4;
  }
  const items15 = [bound, memo3];
  memo5 = obj.useMemo(
    () =>
      Array.from({ length: Math.ceil(memo3.length / bound) }, (arg0, arg1) =>
        memo3.slice(arg1 * bound, (arg1 + 1) * bound),
      ),
    items15,
  );
  let tmp58 = tmp49;
  if (tmp49) {
    tmp58 = isLoading;
  }
  if (!tmp58) {
    tmp58 = stateFromStores1;
  }
  stateFromStores1 = tmp58;
  let tmp113Result3 = tmp49;
  if (tmp49) {
    tmp113Result3 = !tmp58;
  }
  if (tmp113Result3) {
    tmp113Result3 = null == error;
  }
  if (tmp113Result3) {
    tmp113Result3 = 0 === memo3.length;
  }
  let tmp60 = !tmp49;
  let tmp61 = tmp60;
  if (!tmp49) {
    tmp61 = !tmp58;
  }
  closure_54 = tmp61;
  let tmp113Result4 = tmp61;
  if (tmp61) {
    tmp113Result4 = 0 === memo3.length;
  }
  let tmp63 = tmp49;
  if (tmp49) {
    tmp63 = !tmp58;
  }
  if (tmp63) {
    tmp63 = null != error;
  }
  if (!stateFromStores2) {
    if (!tmp63) {
      let OYUipC = tmp6(2773).OYUipC;
    }
    const items16 = [tmp53];
    const items17 = [flag, first2];
    stateFromStoresArray = tmp4(504).useStateFromStoresArray(
      items16,
      () => {
        if (c5) {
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
    closure_58 = tmp65;
    const tmp66 = flag ? stateFromStoresArray.length : memo7.length;
    closure_59 = tmp66;
    sum1 = first1 + 64;
    const _Math3 = Math;
    const bound3 = Math.max(bottom, tmp6(575).space.PX_16);
    const tmpResult = tmp(obj.useState(memo6), 2);
    first4 = tmpResult[0];
    let tmp70 = memo6.length > 0;
    if (tmp70) {
      tmp70 = memo6.length !== first4.length || memo6.some((item, index) => item !== first4[index]);
      const tmp71 = memo6.length !== first4.length || memo6.some((item, index) => item !== first4[index]);
    }
    if (tmp70) {
      tmpResult[1](memo6);
    }
    closure_62 = tmp73;
    const items20 = [
      tmp61,
      roundToNearestPixelResult1,
      memo5,
      performanceTracker,
      first1,
      sum1,
      memo6.length > 0 && !tmp24 && !first3,
    ];
    const effect3 = obj.useEffect(() => {
      let tmp = closure_54;
      if (closure_54) {
        tmp = roundToNearestPixelResult1 > 0;
      }
      if (tmp) {
        let tmp4 = !closure_62;
        if (closure_62) {
          tmp4 = first1 > 0;
        }
        tmp = tmp4;
      }
      if (tmp) {
        let num3 = 0;
        const mapped = memo5.map((arr) => arr.map((id) => id.id));
        if (closure_62) {
          num3 = sum1;
        }
        first.setGames(mapped, num3);
      }
    }, items20);
    if (!first3) {
      first3 = tmp24;
    }
    let tmp75 = null;
    if (!first3) {
      let num6 = 0;
      if (tmp73) {
        let tmp76 = null;
        if (first1 > 0) {
          tmp76 = sum1;
        }
        num6 = tmp76;
      }
      tmp75 = num6;
    }
    const tmp4Result11 = tmp4(504);
    if (!tmp49) {
      tmp60 = !tmp58;
    }
    const tmp6ResultResult = tmp6(15761)(onRowSeen, tmp60, tmp75, bound);
    closure_63 = tmp6ResultResult;
    const tmp6Result = tmp6(15761);
    const tmp83 = tmp6(7510)((arg0, arg1, arg2) => {
      let tmp = closure_43;
      if (!closure_43) {
        tmp = ref.current.trim().length > 0;
      }
      if (!tmp) {
        tmp = arg2 !== ref4.current;
      }
      if (!tmp) {
        closure_63.onScroll(arg0, arg1);
      }
    });
    const interestScrollHeader = tmp4(15762).useInterestScrollHeader(tmp83, sharedValue);
    scrollY = interestScrollHeader.scrollY;
    if (tmp24) {
      let num8 = 0;
      if (!tmp113Result3) {
        num8 = tmp6(575).space.PX_16;
      }
      let sum2 = num8;
    } else {
      sum2 = bottom;
      if (tmp73) {
        let num7 = 0;
        if (!tmp113Result3) {
          num7 = tmp6(575).space.PX_32;
        }
        sum2 = sum1 + num7;
      }
    }
    const tmp4Result12 = tmp4(15762);
    sharedValue1 = tmp4(1662).useSharedValue(0);
    const tmp4Result13 = tmp4(1662);
    const items21 = [sharedValue, stateFromStores, flag, sharedValue1, first1, sum1, tmp6(575)];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    noop = undefined;
    c5 = undefined;
    [tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95] = items21;
    class InterestGamePickerTsx2 {
      constructor() {
        tmp = closure_0;
        if (closure_0) {
          tmp3 = closure_2;
          num = closure_2.get();
        } else {
          tmp2 = closure_1;
          num = 1;
        }
        obj = { opacity: num, transform: null };
        num2 = 0;
        if (!tmp) {
          tmp4 = closure_1;
          num2 = 0;
          if (!closure_1) {
            tmp5 = closure_2;
            num3 = 1;
            tmp7 = closure_3;
            diff = 1 - closure_2.get();
            if (closure_3 > 0) {
              PX_128 = closure_4;
            } else {
              tmp8 = closure_5;
              PX_128 = closure_5.space.PX_128;
            }
            result = diff * PX_128;
          }
        }
        items = [];
        items[0] = { translateY: num2 };
        obj.transform = items;
        return obj;
      }
    }
    const items22 = [tmp90, tmp91, tmp92, tmp93, tmp94, tmp95];
    InterestGamePickerTsx2.__closure = items22;
    InterestGamePickerTsx2.__workletHash = 9249123634342;
    InterestGamePickerTsx2.__initData = tmp89;
    const animatedStyle = tmp4(1662).useAnimatedStyle(InterestGamePickerTsx2);
    const tmp4Result14 = tmp4(1662);
    const items23 = [ref5, sharedValue1];
    _require = undefined;
    [tmp99, tmp100] = items23;
    class InterestGamePickerTsx3 {
      constructor() {
        obj = { opacity: closure_0.get() };
        return obj;
      }
    }
    const items24 = [tmp100];
    InterestGamePickerTsx3.__closure = items24;
    InterestGamePickerTsx3.__workletHash = 9597945551336;
    InterestGamePickerTsx3.__initData = tmp99;
    const items25 = [sharedValue1, memo6.length > 0 && !tmp24 && !first3, stateFromStores, flag];
    const animatedStyle1 = tmp4(1662).useAnimatedStyle(InterestGamePickerTsx3);
    const effect4 = obj.useEffect(() => {
      if (stateFromStores) {
        let obj = { duration: 100 };
      } else if (c5) {
        obj = { duration: 160 };
      } else {
        obj = closure_62 ? refs : closure_2_11;
      }
      let num = 0;
      if (closure_62) {
        num = 1;
      }
      let str = "respect-motion-settings";
      if (stateFromStores) {
        str = "animate-always";
      }
      const result = sharedValue1.set(timing_timing.withTiming(num, obj, str));
    }, items25);
    obj.useRef(tmp66);
    const items26 = [tmp66];
    const effect5 = obj.useEffect(() => {
      if (ref9.current !== count) {
        ref9.current = count;
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        const intl = util.intl;
        const obj = { count, max };
        AccessibilityAnnouncer.announce(intl.formatToPlainString(_modDef2773.v9v0uY, obj));
      }
    }, items26);
    const tmp4Result15 = tmp4(1662);
    result2 = tmp4(6999).normalizeGameAutocompleteQuery(arr3);
    obj.useRef(null);
    const items27 = [result2, tmp58, error, results, memo4.length, onSearch];
    const effect6 = obj.useEffect(() => {
      if (null != result2) {
        let tmp3 = stateFromStores1;
        if (!stateFromStores1) {
          tmp3 = null != error;
        }
        if (!tmp3) {
          tmp3 = null == results;
        }
        if (!tmp3) {
          tmp3 = ref10.current === result2;
        }
        if (!tmp3) {
          ref10.current = result2;
          if (onSearch != null) {
            const obj = { query: result2, resultCount: memo4.length };
            tmp8(obj);
          }
        }
      } else {
        ref10.current = null;
      }
    }, items27);
    closure_69 = obj.useRef(stateFromStoresArray);
    const items28 = [stateFromStoresArray];
    const layoutEffect = obj.useLayoutEffect(() => {
      closure_69.current = stateFromStoresArray;
    }, items28);
    const items29 = [onGameToggle, memo3];
    closure_70 = obj.useCallback((arg0) => {
      closure_0 = arg0;
      if (!closure_38.current) {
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
          closure_16(found);
          const findIndexResult = memo3.findIndex((id) => id.id === closure_0);
          if (onGameToggle != null) {
            let tmp13 = null;
            if (-1 !== findIndexResult) {
              tmp13 = findIndexResult;
            }
            tmp11(arg0, tmp13, tmp3);
          }
        }
      }
    }, items29);
    closure_71 = tmp6(7510)((arg0) => {
      if (!closure_38.current) {
        callback();
        hasOwnProperty.dismiss();
        const current = closure_69.current;
        if (current.length >= max) {
          if (!current.includes(arg0)) {
            const _Date = Date;
            const timestamp = Date.now();
            ref7.current = timestamp;
            const intl = util.intl;
            const obj = { count: max, max };
            const formatToPlainStringResult = intl.formatToPlainString(_modDef2773.v9v0uY, obj);
            const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
            const obj4 = { text: formatToPlainStringResult };
            ToastActionCreatorsDefault.open("INTEREST_GAME_PICKER_LIMIT", obj4);
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            AccessibilityAnnouncer.announce(formatToPlainStringResult);
          }
        }
        if (closure_45) {
          onSelect(arg0);
        }
        const hasItem = current.includes(arg0);
        const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
        const result1 = HapticUtils.triggerHapticFeedback(
          hasItem ? HapticFeedbackTypes.SELECTION : HapticFeedbackTypes.RIGID,
        );
        closure_70(arg0);
      }
    });
    const items30 = [flag, memo7.length >= bound2, onContinue, stateFromStoresArray, memo7];
    const callback3 = obj.useCallback(() => {
      const current = closure_38.current;
      let tmp2 = !current;
      if (!current) {
        tmp2 = closure_58;
      }
      if (tmp2) {
        closure_38.current = true;
        _undefined3(c5 ? stateFromStoresArray : memo7);
      }
    }, items30);
    onRemove = tmp6(7510)((arg0) => {
      const current = closure_69.current;
      if (current.includes(arg0)) {
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
        closure_70(arg0);
        const current2 = closure_69.current;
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
          ActionSheetActionCreatorsDefault.hideActionSheet(c24);
        }
      }
    });
    const tmp4Result16 = tmp4(6999);
    const effect7 = obj.useEffect(
      () => () => {
        if (ref.current) {
          c1(dependencyMap[34]).hideActionSheet(ref1);
          const obj = c1(dependencyMap[34]);
        }
      },
      [],
    );
    const items31 = [onSkip, memo7];
    const callback4 = obj.useCallback(() => {
      if (!closure_38.current) {
        tmp.current = true;
        _undefined4(memo7);
      }
    }, items31);
    const items32 = [callback];
    const items33 = [catalog];
    const callback5 = obj.useCallback(() => {
      callback();
      hasOwnProperty.dismiss();
    }, items32);
    let callback6 = obj.useCallback(() => {
      const useGame = useGame2.useGame;
      items = [
        ...c0.map((item) => {
          items = [item, true];
          return items;
        }),
      ];
      useGame.refetchMany.apply(items);
    }, items33);
    const obj8 = { style: tmp11.screen, children: null };
    const obj9 = { ref, onLayout, style: tmp11.body, children: null };
    const obj10 = { style: tmp11.header, children: null };
    const obj11 = {
      style: tmp11.navLeading,
      onLayout(nativeEvent) {
        return closure_11(nativeEvent.nativeEvent.layout.width);
      },
      children: null,
    };
    let tmp115Result = flag;
    if (flag) {
      const obj12 = { label: null, labelStyle: null, onPress: null };
      let intl = tmp4(1114).intl;
      obj12.label = intl.string(tmp4(1114).t["ETE/oC"]);
      obj12.labelStyle = tmp11.cancel;
      obj12.onPress = callback4;
      tmp115Result = tmp115(tmp4(9285).HeaderTextButton, obj12);
    }
    obj11.children = tmp115Result;
    const items34 = [ref3(onSearch, obj11), ,];
    const obj13 = { style: tmp11.navTitle, collapsable: false, children: null };
    const obj14 = { title, scrollY, collapseOffset: tmp20 };
    obj13.children = ref3(tmp4(15762).InterestCompactTitle, obj14);
    items34[1] = ref3(onSearch, obj13);
    const obj15 = {
      style: tmp11.navActions,
      onLayout(nativeEvent) {
        return _undefined6(nativeEvent.nativeEvent.layout.width);
      },
      children: null,
    };
    if (flag) {
      const obj16 = { label: null, disabled: null, onPress: null };
      const intl3 = tmp4(1114).intl;
      obj16.label = intl3.string(tmp4(1114).t.i4jeWR);
      obj16.disabled = !tmp65;
      obj16.onPress = callback3;
      let obj17 = obj16;
    } else {
      obj17 = { label: null, labelStyle: null, onPress: null };
      const intl2 = tmp4(1114).intl;
      obj17.label = intl2.string(tmp4(1114).t["5Wxrcd"]);
      obj17.labelStyle = tmp11.skip;
      obj17.onPress = callback4;
    }
    const obj18 = { top: true, children: null };
    obj15.children = ref3(tmp4(9285).HeaderTextButton, obj17);
    items34[2] = ref3(onSearch, obj15);
    obj10.children = items34;
    obj18.children = c23(onSearch, obj10);
    const items35 = [ref3(tmp4(7790).SafeAreaPaddingView, obj18)];
    const obj19 = {
      ref: animatedRef,
      stickyHeaderIndices: [1],
      onScroll: interestScrollHeader.onScroll,
      onLayout(nativeEvent) {
        closure_63.onViewportLayout(nativeEvent);
        first.setViewport(nativeEvent.nativeEvent.layout.height);
      },
      scrollEventThrottle: 16,
      contentInsetAdjustmentBehavior: "never",
      style: tmp11.screen,
      contentContainerStyle: null,
      onScrollBeginDrag: null,
      onScrollEndDrag: null,
      onMomentumScrollEnd: null,
      keyboardDismissMode: "on-drag",
      keyboardShouldPersistTaps: "handled",
      automaticallyAdjustKeyboardInsets: false,
      children: null,
    };
    const items36 = [tmp11.content];
    const obj20 = { paddingBottom: sum2 };
    items36[1] = obj20;
    obj19.contentContainerStyle = items36;
    obj19.onScrollBeginDrag = function onScrollBeginDrag() {
      closure_28.current = first3;
    };
    obj19.onScrollEndDrag = callback2;
    obj19.onMomentumScrollEnd = callback2;
    const obj21 = {
      style: tmp11.intro,
      collapsable: false,
      onLayout(nativeEvent) {
        return _undefined8(nativeEvent.nativeEvent.layout.height);
      },
      children: null,
    };
    const obj22 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp11.subtitle, children: title };
    const items37 = [ref3(tmp4(5925).Heading, obj22)];
    const obj23 = {
      style: tmp11.subtitle,
      variant: "body-sm/normal",
      color: "text-default",
      lineBreakStrategyIOS: "push-out",
      textBreakStrategy: "balanced",
      children: catalog.subtitle,
    };
    items37[1] = ref3(tmp4(5925).Text, obj23);
    obj21.children = items37;
    const items38 = [c23(onSearch, obj21), ,];
    const obj24 = { children: null };
    const obj25 = { style: tmp11.search, children: null };
    const obj26 = { scrollY, collapseOffset: tmp20 };
    const items39 = [ref3(tmp6(15771), obj26)];
    const obj27 = { style: tmp11.searchField, children: null };
    const obj28 = {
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
    const intl4 = tmp4(1114).intl;
    obj28.accessibilityLabel = intl4.string(tmp6(2773)["8Xenq+"]);
    obj28.onChange = function handleSearchChange(current) {
      const trimmed = ref.current.trim();
      const trimmed1 = current.trim();
      ref.current = current;
      if (trimmed !== trimmed1) {
        if (0 === trimmed1.length) {
          ref4.current = ref4.current + 1;
          closure_63.resetScrollOffset();
        }
        items = [ref4, sharedValue, _mod1662.scrollTo, animatedRef, scrollY];
        c0 = undefined;
        c1 = undefined;
        c2 = undefined;
        c3 = undefined;
        [tmp12, tmp13, tmp14, tmp15, tmp16] = items;
        class InterestGamePickerTsx1 {
          constructor(arg0) {
            result = closure_0.set(current);
            tmp2 = closure_1(closure_2, 0, 0, false);
            result1 = closure_3.set(0);
            return;
          }
        }
        const items1 = [tmp13, tmp14, tmp15, tmp16];
        InterestGamePickerTsx1.__closure = items1;
        InterestGamePickerTsx1.__workletHash = 16713136699696;
        InterestGamePickerTsx1.__initData = tmp12;
        _mod1715.scheduleOnUI(InterestGamePickerTsx1, ref4.current);
      }
      _undefined7(current);
    };
    obj28.onFocus = function onFocus() {
      closure_22.current = true;
      closure_21(true);
      closure_28.current = false;
      closure_29.current = false;
    };
    obj28.onBlur = callback1;
    obj28.onSubmitEditing = callback5;
    const intl5 = tmp4(1114).intl;
    obj28.placeholder = intl5.string(tmp6(2773)["8Xenq+"]);
    obj27.children = ref3(tmp4(7586).SearchBar, obj28);
    items39[1] = ref3(onSearch, obj27);
    obj25.children = items39;
    obj24.children = c23(onSearch, obj25);
    items38[1] = ref3(onSearch, obj24);
    const obj29 = {
      style: tmp11.content,
      onLayout(nativeEvent) {
        if (!closure_43) {
          closure_63.onContentLayout(nativeEvent);
        }
        first.setContentTop(nativeEvent.nativeEvent.layout.y);
      },
      children: null,
    };
    let tmp113Result = tmp58;
    if (tmp58) {
      const obj30 = {
        style: null,
        accessible: true,
        accessibilityLabel: null,
        accessibilityState: null,
        children: null,
      };
      const items40 = [tmp11.grid];
      const obj31 = { paddingHorizontal: result1 };
      items40[1] = obj31;
      obj30.style = items40;
      const intl6 = tmp4(1114).intl;
      obj30.accessibilityLabel = intl6.string(tmp4(1114).t.ZTNur7);
      obj30.accessibilityState = { busy: true };
      let arr = roundToNearestPixelResult1 > 0;
      if (arr) {
        const _Array = Array;
        const obj32 = { length: num3 };
        arr = Array.from(obj32, (arg0, arg1) => {
          let obj = {
            style: null,
            children: Array.from({ length: bound }, (arg0, arg1) => {
              const obj = { style: null, children: null };
              const size = { width, height: onGameToggle.roundToNearestPixel(width / first3) };
              obj.style = size;
              const obj2 = { style: null };
              items = [,];
              ({ screen: arr[0], tileWrapper: arr[1] } = closure_1_12);
              obj2.style = items;
              const items1 = [closure_22(c1(15755), obj2), closure_22(c1(15772), { radius })];
              obj.children = items1;
              return c23(onSearch, obj, arg1);
            }),
          };
          items = [closure_12.gridRow, { columnGap }];
          obj.style = items;
          return experimental_accessibilityOrder(metroImportDefault, obj, arg1);
        });
      }
      const items41 = [arr];
      const obj33 = {
        count: num3 * bound,
        columns: bound,
        sidePadding: result1,
        tileWidth: roundToNearestPixelResult1,
        columnGap: sum,
        radius: roundToNearestPixelResult,
      };
      items41[1] = tmp115(tmp6(15773), obj33);
      obj30.children = items41;
      tmp113Result = tmp113(tmp114, obj30);
    }
    const items42 = [tmp113Result, , ,];
    if (tmp113Result3) {
      const obj34 = { style: tmp11.empty, children: null };
      const obj35 = { variant: "body-sm/semibold", color: "text-muted", style: tmp11.subtitle, children: null };
      const intl7 = tmp4(1114).intl;
      obj35.children = intl7.string(tmp6(2773).w5cRz0);
      const items43 = [tmp115(tmp4(5925).Heading, obj35)];
      const obj36 = { variant: "body-sm/semibold", color: "text-muted", style: tmp11.subtitle, children: null };
      const intl8 = tmp4(1114).intl;
      obj36.children = intl8.string(tmp6(2773).Khsqzs);
      items43[1] = tmp115(tmp4(5925).Text, obj36);
      obj34.children = items43;
      tmp113Result3 = tmp113(tmp114, obj34);
    }
    items42[1] = tmp113Result3;
    if (!tmp113Result4) {
      tmp113Result4 = tmp63;
    }
    if (tmp113Result4) {
      const obj37 = { style: tmp11.status, children: null };
      const obj38 = { variant: "body-md/semibold", color: "text-strong", style: tmp11.subtitle, children: null };
      if (!stateFromStores2) {
        if (!tmp63) {
          let V7UsE0 = tmp6(2773).V7UsE0;
        }
        obj38.children = tmp119(V7UsE0);
        const items44 = [tmp115(tmp4(5925).Heading, obj38), ,];
        let tmp121 = flag;
        if (flag) {
          let tmp122 = stateFromStores2;
          if (!stateFromStores2) {
            tmp122 = tmp63;
          }
          tmp121 = tmp122;
        }
        if (tmp121) {
          items44[1] = !tmp121;
          if (!stateFromStores2) {
            stateFromStores2 = tmp63;
          }
          if (stateFromStores2) {
            if (tmp63) {
              callback6 = retry;
            }
            const obj39 = { onPress: callback6, size: "sm", text: null, variant: "primary" };
            const intl10 = tmp4(1114).intl;
            obj39.text = intl10.string(tmp4(1114).t["5911Lb"]);
            stateFromStores2 = tmp115(tmp4(5939).Button, obj39);
          }
          items44[2] = stateFromStores2;
          obj37.children = items44;
          tmp113Result4 = tmp113(tmp114, obj37);
        } else {
          const obj40 = { variant: "body-sm/normal", color: "text-muted", style: tmp11.subtitle, children: null };
          const intl9 = tmp4(1114).intl;
          const string = intl9.string;
          if (flag) {
            let stringResult = string(tmp4(1114).t.ZUEGFn);
          } else {
            stringResult = string(OYUipC);
          }
          obj40.children = stringResult;
          tmp115(tmp4(5925).Text, obj40);
        }
      }
      V7UsE0 = tmp6(2773)["+np3yH"];
    }
    items42[2] = tmp113Result4;
    let tmp115Result6 = !tmp58;
    if (!tmp58) {
      tmp115Result6 = !tmp63;
    }
    if (tmp115Result6) {
      tmp115Result6 = memo3.length > 0;
    }
    if (tmp115Result6) {
      tmp115Result6 = roundToNearestPixelResult1 > 0;
    }
    if (tmp115Result6) {
      const obj41 = {
        games: memo3,
        columns: bound,
        sidePadding: result1,
        tileWidth: roundToNearestPixelResult1,
        columnGap: sum,
        radius: roundToNearestPixelResult,
        gridStyle: null,
        onRevealedChange: null,
        children: null,
      };
      const items45 = [tmp11.grid];
      const obj42 = { paddingHorizontal: result1 };
      items45[1] = obj42;
      obj41.gridStyle = items45;
      let setGridRevealed;
      if (!tmp49) {
        setGridRevealed = tmp6ResultResult.setGridRevealed;
      }
      obj41.onRevealedChange = setGridRevealed;
      const tmp6Result2 = tmp6(15774);
      obj41.children =
        roundToNearestPixelResult1 > 0 &&
        memo5.map((arr, index) => {
          closure_0 = index;
          let obj = {
            style: null,
            onLayout(nativeEvent) {
              closure_63.onRowLayout(closure_0 + 1, nativeEvent);
              if (!closure_43) {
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
                  gridPosition: closure_0 * bound + index,
                  width: roundToNearestPixelResult1,
                  selected: hasItem,
                  unavailable: tmp2,
                  reduceMotion: stateFromStores,
                  radius,
                  onPress,
                };
                return experimental_accessibilityOrder(InterestGameTileDefault, obj, id.id);
              } else {
                if (c5) {
                  let length = arr.length;
                } else {
                  length = memo7.length;
                }
                arr = max;
              }
            }),
          };
          items = [closure_12.gridRow, { columnGap }];
          obj.style = items;
          return ref3(onSearch, obj, "" + bound + "-" + index);
        });
      let str = "browse";
      if (tmp49) {
        str = "search";
      }
      tmp115Result6 = tmp115(tmp6Result2, obj41, str);
      const tmp128 =
        roundToNearestPixelResult1 > 0 &&
        memo5.map((arr, index) => {
          closure_0 = index;
          let obj = {
            style: null,
            onLayout(nativeEvent) {
              closure_63.onRowLayout(closure_0 + 1, nativeEvent);
              if (!closure_43) {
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
                  gridPosition: closure_0 * bound + index,
                  width: roundToNearestPixelResult1,
                  selected: hasItem,
                  unavailable: tmp2,
                  reduceMotion: stateFromStores,
                  radius,
                  onPress,
                };
                return experimental_accessibilityOrder(InterestGameTileDefault, obj, id.id);
              } else {
                if (c5) {
                  let length = arr.length;
                } else {
                  length = memo7.length;
                }
                arr = max;
              }
            }),
          };
          items = [closure_12.gridRow, { columnGap }];
          obj.style = items;
          return ref3(onSearch, obj, "" + bound + "-" + index);
        });
    }
    items42[3] = tmp115Result6;
    obj29.children = items42;
    let str2 = "search";
    if (!tmp49) {
      let str3 = "catalog";
      if (tmp58) {
        str3 = "loading";
      }
      str2 = str3;
    }
    items38[2] = c23(onSearch, obj29, str2);
    obj19.children = items38;
    items35[1] = c23(tmp6(1662).ScrollView, obj19);
    obj9.children = items35;
    const items46 = [c23(onSearch, obj9), ,];
    let tmp115Result7 = flag;
    if (flag) {
      const obj43 = { pointerEvents: "none", style: null, children: null };
      const items47 = [tmp11.fade, animatedStyle1];
      obj43.style = items47;
      obj43.children = tmp115(tmp6(15777), {});
      tmp115Result7 = tmp115(tmp6(1662).View, obj43);
    }
    items46[1] = tmp115Result7;
    const obj44 = {
      accessibilityElementsHidden: !(memo6.length > 0 && !tmp24 && !first3),
      importantForAccessibility: null,
      pointerEvents: null,
      style: null,
      children: null,
    };
    let str4 = "no-hide-descendants";
    if (memo6.length > 0 && !tmp24 && !first3) {
      str4 = "auto";
    }
    obj44.importantForAccessibility = str4;
    let str5 = "none";
    if (memo6.length > 0 && !tmp24 && !first3) {
      str5 = "box-none";
    }
    obj44.pointerEvents = str5;
    const items48 = [tmp11.footerPosition, animatedStyle];
    obj44.style = items48;
    const obj45 = { pointerEvents: "box-none", style: tmp11.footer, children: null };
    let str6 = "auto";
    if (flag) {
      str6 = "box-none";
    }
    const obj46 = {
      pointerEvents: str6,
      onLayout(nativeEvent) {
        return closure_14(nativeEvent.nativeEvent.layout.height);
      },
      style: null,
      children: null,
    };
    if (flag) {
      const obj47 = { height: ref2 - 64 + bound3 };
      let items49 = obj47;
    } else {
      items49 = [tmp11.footerContent];
      const obj48 = { paddingBottom: bound3 };
      items49[1] = obj48;
    }
    obj46.style = items49;
    let tmp115Result8 = !flag;
    if (!flag) {
      const obj49 = { style: tmp11.footerActions, children: null };
      const obj50 = { style: tmp11.nextButton, children: null };
      const obj51 = { text: null, disabled: null, onPress: null, size: "lg", variant: "primary" };
      const intl11 = tmp4(1114).intl;
      obj51.text = intl11.string(tmp4(1114).t.PDTjLN);
      obj51.disabled = !tmp65;
      obj51.onPress = callback3;
      obj50.children = tmp115(tmp4(5939).Button, obj51);
      obj49.children = tmp115(tmp114, obj50);
      tmp115Result8 = tmp115(tmp114, obj49);
    }
    obj46.children = tmp115Result8;
    const items50 = [ref3(onSearch, obj46)];
    const obj52 = { pointerEvents: "box-none", style: null, children: null };
    const items51 = [flag ? tmp11.centeredFan : tmp11.fan];
    const obj53 = { bottom: bound3 };
    items51[1] = obj53;
    obj52.style = items51;
    const obj54 = {
      games: first4,
      selectionEmpty: 0 === memo6.length,
      coverImageWidth: roundToNearestPixelResult1,
      selectionCount: tmp66,
      reduceMotion: stateFromStores,
      firstRun: !flag,
      centered: flag,
      onOpenSheet: tmp6(7510)(() => {
        let current = 0 === closure_69.current.length;
        if (!current) {
          current = closure_38.current;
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
          obj2.content = experimental_accessibilityOrder(InterestReviewGamesSheetDefault, obj3);
          ActionSheetActionCreators.showActionSheet(obj2);
        }
      }),
    };
    obj52.children = ref3(tmp6(15778), obj54);
    items50[1] = ref3(onSearch, obj52);
    obj45.children = items50;
    obj44.children = c23(onSearch, obj45);
    items46[2] = ref3(tmp6(1662).View, obj44);
    obj8.children = items46;
    return c23(onSearch, obj8);
  }
  OYUipC = tmp6(2773)["+z/i45"];
  const tmp4Result10 = require("initialize");
}
