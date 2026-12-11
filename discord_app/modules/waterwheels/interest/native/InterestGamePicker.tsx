// discord_app/modules/waterwheels/interest/native/InterestGamePicker.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../../_runtime/metro/01712__.js";
import _modDef2687 from "../../Waterwheels.messages.js";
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
const InterestGamePickerConstants = fn(18546);
({
  FIRST_RUN_TRAY_ENTER: closure_10,
  FIRST_RUN_TRAY_EXIT: closure_11,
  FOOTER_BORDER_WIDTH: closure_12,
  GRID_COLUMNS: map1,
  GRID_GAP: closure_14,
  MAX_SELECTIONS: closure_15,
  MIN_SELECTIONS: closure_16,
  SCREEN_HORIZONTAL_PADDING: closure_17,
  INTEREST_GAME_TRAY_HEIGHT: closure_18,
  TILE_ASPECT_RATIO: closure_19,
} = InterestGamePickerConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_21, jsxs: closure_22 } = jsxProd);
let c23 = "waterwheels-interest-review-games";
const createStyles = fn(5238);
let closure_24 = createStyles.createStyles((borderRadius, minWidth) => {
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
let closure_25 = {
  code: "(function InterestGamePickerTsx1(generation){let[catalogScrollGeneration,scrollTo,scrollRef,scrollY]=this.__closure;catalogScrollGeneration.set(generation);scrollTo(scrollRef,0,0,false);scrollY.set(0);})",
};
let closure_26 = {
  code: "(function InterestGamePickerTsx2(){let[reduceMotion,allowEmptySelection,trayProgress,footerHeight,footerInset,tokens]=this.__closure;return{opacity:reduceMotion||allowEmptySelection?trayProgress.get():1,transform:[{translateY:reduceMotion||allowEmptySelection?0:(1-trayProgress.get())*(footerHeight>0?footerInset:tokens.space.PX_128)}]};})",
};
let closure_27 = {
  code: "(function InterestGamePickerTsx3(){let[trayProgress]=this.__closure;return{opacity:trayProgress.get()};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePicker.tsx");

export default function InterestGamePicker(catalog) {
  catalog = catalog.catalog;
  _require = catalog;
  ({ performanceContext: c1, title, minSelection } = catalog);
  ({ onRowSeen, subtitle } = catalog);
  if (minSelection === undefined) {
    minSelection = closure_16;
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
  let ref1;
  let stateFromStores;
  let roundToNearestPixelResult1;
  c36 = undefined;
  closure_37 = undefined;
  let results;
  let error;
  let onSelect;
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
  let stateFromStoresArray;
  let memo6;
  let memo7;
  closure_57 = undefined;
  closure_58 = undefined;
  let sum1;
  let first4;
  closure_61 = undefined;
  closure_62 = undefined;
  let scrollY;
  let sharedValue1;
  let result1;
  closure_68 = undefined;
  closure_69 = undefined;
  closure_70 = undefined;
  let onRemove;
  const performanceTracker = _slicedToArray(
    noop.useState(() => {
      const random = Math.random();
      const interestPickerPerformance = new InterestPickerPerformance.InterestPickerPerformance(
        (arg0) => {
          const obj2 = {};
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          obj2.sample_rate = c0(18559).COVER_LOAD_SAMPLE_RATE;
          return c1(1258).track(first3.WATERWHEELS_INTEREST_COVER_LOADED, obj2);
        },
        (arg0) => {
          const merged = Object.assign(_undefined2);
          const merged1 = Object.assign(arg0);
          return c1(1258).track(first3.WATERWHEELS_INTEREST_PICKER_READY, {});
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
  const tmp11 = ref1(roundToNearestPixelResult, Math.max(nativeDefault.space.PX_64, tmp9, tmp10[0]));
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
  ref1 = noop.useRef(null);
  const tmp19 = _slicedToArray(noop.useState(0), 2);
  const animatedRef = require("../../../../../_runtime/metro/01659__.js").useAnimatedRef();
  const ref4 = noop.useRef(0);
  let obj4 = require("../../../../../_runtime/metro/01659__.js");
  const sharedValue = require("../../../../../_runtime/metro/01659__.js").useSharedValue(0);
  noop.useRef(false);
  noop.useRef(false);
  const tmp24 = useKeyboardIsOpenDefault();
  let obj5 = require("../../../../../_runtime/metro/01659__.js");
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
  let size = tmp6(8861)();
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
  let result = (num - 2 * c17 - closure_14 * (first1 - 1)) / first1;
  const rounded = Math.floor(result * obj2.get());
  roundToNearestPixelResult1 = obj2.roundToNearestPixel(rounded / obj2.get());
  const sum = closure_14 + ((result - roundToNearestPixelResult1) * first1) / (first1 - 1);
  c36 = sum;
  let num3 = 4;
  if (roundToNearestPixelResult1 > 0) {
    const _Math = Math;
    const _Math2 = Math;
    num3 = Math.max(4, Math.ceil(num2 / (roundToNearestPixelResult1 / ref2 + tmp35)) + 1);
  }
  closure_37 = obj.useRef(false);
  if (Number.isFinite(minSelection)) {
    let num4 = 0;
    if (!flag) {
      num4 = closure_16;
    }
    let bound = Math.min(Math.max(minSelection, num4), first2);
  } else {
    bound = closure_16;
  }
  const tmp44 = useInterestGameSearchDefault(arr3);
  results = tmp44.results;
  error = tmp44.error;
  onSelect = tmp44.onSelect;
  const items5 = [results];
  ({ isLoading, retry } = tmp44);
  memo = obj.useMemo(() => {
    items = results;
    if (results == null) {
      items = [];
    }
    const found = items.filter(GameAutocompleteUtils.isGameAutocompleteResultAllowedInGameWidgets);
    return found.map((id) => id.id);
  }, items5);
  const tmp46 = arr3.trim().length > 0;
  closure_42 = tmp46;
  const items6 = [memo, catalog, first2];
  const memo1 = obj.useMemo(() => {
    items = [...first2];
    return Array.from(new Set(items));
  }, items6);
  const tmp48 = useGameRecordsDefault(memo1);
  closure_43 = tmp48;
  closure_44 = tmp46;
  let tmp49 = catalog;
  if (tmp46) {
    tmp49 = memo;
  }
  memo = tmp49;
  tmp35 = closure_14;
  const tmp36 = first1;
  const tmp4Result = require("initialize");
  const items7 = [c9];
  const items8 = [tmp49];
  stateFromStores1 = require("initialize").useStateFromStores(
    items7,
    () => memo.some((item) => null == game.getGame(item) && !game.hasNoData(item) && !game.didFetchingFail(item)),
    items8,
  );
  const tmp4Result9 = require("initialize");
  const tmp50 = c9;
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
  const items12 = [tmp48];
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
  if (tmp46) {
    memo3 = memo4;
  }
  const items15 = [memo3];
  memo5 = obj.useMemo(
    () =>
      Array.from({ length: Math.ceil(memo3.length / state) }, (arg0, arg1) =>
        memo3.slice(arg1 * first1, (arg1 + 1) * first1),
      ),
    items15,
  );
  let tmp55 = tmp46;
  if (tmp46) {
    tmp55 = isLoading;
  }
  if (!tmp55) {
    tmp55 = stateFromStores1;
  }
  stateFromStores1 = tmp55;
  let tmp106Result3 = tmp46;
  if (tmp46) {
    tmp106Result3 = !tmp55;
  }
  if (tmp106Result3) {
    tmp106Result3 = null == error;
  }
  if (tmp106Result3) {
    tmp106Result3 = 0 === memo3.length;
  }
  let tmp57 = !tmp46;
  let tmp58 = tmp57;
  if (!tmp46) {
    tmp58 = !tmp55;
  }
  closure_53 = tmp58;
  let tmp106Result4 = tmp58;
  if (tmp58) {
    tmp106Result4 = 0 === memo3.length;
  }
  let tmp60 = tmp46;
  if (tmp46) {
    tmp60 = !tmp55;
  }
  if (tmp60) {
    tmp60 = null != error;
  }
  if (!stateFromStores2) {
    if (!tmp60) {
      let OYUipC = tmp6(2687).OYUipC;
    }
    const items16 = [tmp50];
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
    closure_57 = tmp62;
    const tmp63 = flag ? stateFromStoresArray.length : memo7.length;
    closure_58 = tmp63;
    sum1 = first1 + 64;
    const _Math3 = Math;
    const bound1 = Math.max(bottom, tmp6(575).space.PX_16);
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
    closure_61 = tmp70;
    const items20 = [
      tmp58,
      roundToNearestPixelResult1,
      memo5,
      performanceTracker,
      first1,
      sum1,
      memo6.length > 0 && !tmp24 && !first3,
    ];
    const effect3 = obj.useEffect(() => {
      let tmp = closure_53;
      if (closure_53) {
        tmp = roundToNearestPixelResult1 > 0;
      }
      if (tmp) {
        let tmp4 = !closure_61;
        if (closure_61) {
          tmp4 = first1 > 0;
        }
        tmp = tmp4;
      }
      if (tmp) {
        let num3 = 0;
        const mapped = memo5.map((arr) => arr.map((id) => id.id));
        if (closure_61) {
          num3 = sum1;
        }
        first.setGames(mapped, num3);
      }
    }, items20);
    if (!first3) {
      first3 = tmp24;
    }
    let tmp72 = null;
    if (!first3) {
      let num6 = 0;
      if (tmp70) {
        let tmp73 = null;
        if (first1 > 0) {
          tmp73 = sum1;
        }
        num6 = tmp73;
      }
      tmp72 = num6;
    }
    const tmp4Result11 = tmp4(504);
    if (!tmp46) {
      tmp57 = !tmp55;
    }
    const tmp6ResultResult = tmp6(18563)(onRowSeen, tmp57, tmp72);
    closure_62 = tmp6ResultResult;
    const tmp6Result = tmp6(18563);
    const tmp76 = tmp6(7339)((arg0, arg1, arg2) => {
      let tmp = closure_42;
      if (!closure_42) {
        tmp = ref.current.trim().length > 0;
      }
      if (!tmp) {
        tmp = arg2 !== ref4.current;
      }
      if (!tmp) {
        closure_62.onScroll(arg0, arg1);
      }
    });
    const interestScrollHeader = tmp4(18564).useInterestScrollHeader(tmp76, sharedValue);
    scrollY = interestScrollHeader.scrollY;
    if (tmp24) {
      let num8 = 0;
      if (!tmp106Result3) {
        num8 = tmp6(575).space.PX_16;
      }
      let sum2 = num8;
    } else {
      sum2 = bottom;
      if (tmp70) {
        let num7 = 0;
        if (!tmp106Result3) {
          num7 = tmp6(575).space.PX_32;
        }
        sum2 = sum1 + num7;
      }
    }
    const tmp4Result12 = tmp4(18564);
    sharedValue1 = tmp4(1659).useSharedValue(0);
    const tmp4Result13 = tmp4(1659);
    const items21 = [ref4, stateFromStores, flag, sharedValue1, first1, sum1, tmp6(575)];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    _slicedToArray = undefined;
    noop = undefined;
    c5 = undefined;
    [tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88] = items21;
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
    const items22 = [tmp83, tmp84, tmp85, tmp86, tmp87, tmp88];
    InterestGamePickerTsx2.__closure = items22;
    InterestGamePickerTsx2.__workletHash = 9249123634342;
    InterestGamePickerTsx2.__initData = tmp82;
    const animatedStyle = tmp4(1659).useAnimatedStyle(InterestGamePickerTsx2);
    const tmp4Result14 = tmp4(1659);
    const items23 = [sharedValue, sharedValue1];
    _require = undefined;
    [tmp92, tmp93] = items23;
    class InterestGamePickerTsx3 {
      constructor() {
        obj = { opacity: closure_0.get() };
        return obj;
      }
    }
    const items24 = [tmp93];
    InterestGamePickerTsx3.__closure = items24;
    InterestGamePickerTsx3.__workletHash = 9597945551336;
    InterestGamePickerTsx3.__initData = tmp92;
    const items25 = [sharedValue1, memo6.length > 0 && !tmp24 && !first3, stateFromStores, flag];
    const animatedStyle1 = tmp4(1659).useAnimatedStyle(InterestGamePickerTsx3);
    const effect4 = obj.useEffect(() => {
      if (stateFromStores) {
        let obj = { duration: 100 };
      } else if (c5) {
        obj = { duration: 160 };
      } else {
        obj = closure_61 ? refs : closure_2_11;
      }
      let num = 0;
      if (closure_61) {
        num = 1;
      }
      let str = "respect-motion-settings";
      if (stateFromStores) {
        str = "animate-always";
      }
      const result = sharedValue1.set(timing_timing.withTiming(num, obj, str));
    }, items25);
    obj.useRef(tmp63);
    const items26 = [tmp63];
    const effect5 = obj.useEffect(() => {
      if (ref9.current !== count) {
        ref9.current = count;
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        const intl = util.intl;
        const obj = { count, max };
        AccessibilityAnnouncer.announce(intl.formatToPlainString(_modDef2687.v9v0uY, obj));
      }
    }, items26);
    const tmp4Result15 = tmp4(1659);
    result1 = tmp4(6828).normalizeGameAutocompleteQuery(arr3);
    obj.useRef(null);
    const items27 = [result1, tmp55, error, results, memo4.length, onSearch];
    const effect6 = obj.useEffect(() => {
      if (null != result1) {
        let tmp3 = stateFromStores1;
        if (!stateFromStores1) {
          tmp3 = null != error;
        }
        if (!tmp3) {
          tmp3 = null == results;
        }
        if (!tmp3) {
          tmp3 = ref10.current === result1;
        }
        if (!tmp3) {
          ref10.current = result1;
          if (onSearch != null) {
            const obj = { query: result1, resultCount: memo4.length };
            tmp8(obj);
          }
        }
      } else {
        ref10.current = null;
      }
    }, items27);
    closure_68 = obj.useRef(stateFromStoresArray);
    const items28 = [stateFromStoresArray];
    const layoutEffect = obj.useLayoutEffect(() => {
      closure_68.current = stateFromStoresArray;
    }, items28);
    const items29 = [onGameToggle, memo3];
    closure_69 = obj.useCallback((arg0) => {
      closure_0 = arg0;
      if (!closure_37.current) {
        const current = closure_68.current;
        const hasItem = current.includes(arg0);
        if (hasItem) {
          if (hasItem) {
            let found = current.filter((item) => item !== closure_0);
          } else {
            found = [];
            found[HermesBuiltin.arraySpread(current, 0)] = arg0;
          }
          closure_68.current = found;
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
    closure_70 = tmp6(7339)((arg0) => {
      if (!closure_37.current) {
        callback();
        hasOwnProperty.dismiss();
        const current = closure_68.current;
        if (current.length >= max) {
          if (!current.includes(arg0)) {
            const _Date = Date;
            const timestamp = Date.now();
            ref7.current = timestamp;
            const intl = util.intl;
            const obj = { count: max, max };
            const formatToPlainStringResult = intl.formatToPlainString(_modDef2687.v9v0uY, obj);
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
        result1 = HapticUtils.triggerHapticFeedback(
          hasItem ? HapticFeedbackTypes.SELECTION : HapticFeedbackTypes.RIGID,
        );
        closure_69(arg0);
      }
    });
    const items30 = [flag, memo7.length >= bound, onContinue, stateFromStoresArray, memo7];
    const callback3 = obj.useCallback(() => {
      const current = closure_37.current;
      let tmp2 = !current;
      if (!current) {
        tmp2 = closure_57;
      }
      if (tmp2) {
        closure_37.current = true;
        _undefined3(c5 ? stateFromStoresArray : memo7);
      }
    }, items30);
    onRemove = tmp6(7339)((arg0) => {
      const current = closure_68.current;
      if (current.includes(arg0)) {
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
        closure_69(arg0);
        const current2 = closure_68.current;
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
          ActionSheetActionCreatorsDefault.hideActionSheet(c23);
        }
      }
    });
    const tmp4Result16 = tmp4(6828);
    const effect7 = obj.useEffect(
      () => () => {
        if (ref.current) {
          c1(dependencyMap[34]).hideActionSheet(c23);
          const obj = c1(dependencyMap[34]);
        }
      },
      [],
    );
    const items31 = [onSkip, memo7];
    const callback4 = obj.useCallback(() => {
      if (!closure_37.current) {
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
    let tmp108Result = flag;
    if (flag) {
      const obj12 = { label: null, labelStyle: null, onPress: null };
      let intl = tmp4(1113).intl;
      obj12.label = intl.string(tmp4(1113).t["ETE/oC"]);
      obj12.labelStyle = tmp11.cancel;
      obj12.onPress = callback4;
      tmp108Result = tmp108(tmp4(9073).HeaderTextButton, obj12);
    }
    obj11.children = tmp108Result;
    const items34 = [closure_21(onSearch, obj11), ,];
    const obj13 = { style: tmp11.navTitle, collapsable: false, children: null };
    const obj14 = { title, scrollY, collapseOffset: tmp20 };
    obj13.children = closure_21(tmp4(18564).InterestCompactTitle, obj14);
    items34[1] = closure_21(onSearch, obj13);
    const obj15 = {
      style: tmp11.navActions,
      onLayout(nativeEvent) {
        return _undefined6(nativeEvent.nativeEvent.layout.width);
      },
      children: null,
    };
    if (flag) {
      const obj16 = { label: null, disabled: null, onPress: null };
      const intl3 = tmp4(1113).intl;
      obj16.label = intl3.string(tmp4(1113).t.i4jeWR);
      obj16.disabled = !tmp62;
      obj16.onPress = callback3;
      let obj17 = obj16;
    } else {
      obj17 = { label: null, labelStyle: null, onPress: null };
      const intl2 = tmp4(1113).intl;
      obj17.label = intl2.string(tmp4(1113).t["5Wxrcd"]);
      obj17.labelStyle = tmp11.skip;
      obj17.onPress = callback4;
    }
    const obj18 = { top: true, children: null };
    obj15.children = closure_21(tmp4(9073).HeaderTextButton, obj17);
    items34[2] = closure_21(onSearch, obj15);
    obj10.children = items34;
    obj18.children = ref3(onSearch, obj10);
    const items35 = [closure_21(tmp4(7619).SafeAreaPaddingView, obj18)];
    const obj19 = {
      ref: animatedRef,
      stickyHeaderIndices: [1],
      onScroll: interestScrollHeader.onScroll,
      onLayout(nativeEvent) {
        closure_62.onViewportLayout(nativeEvent);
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
        return key(nativeEvent.nativeEvent.layout.height);
      },
      children: null,
    };
    const obj22 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp11.subtitle, children: title };
    const items37 = [closure_21(tmp4(5759).Heading, obj22)];
    const obj23 = {
      style: tmp11.subtitle,
      variant: "body-sm/normal",
      color: "text-default",
      lineBreakStrategyIOS: "push-out",
      textBreakStrategy: "balanced",
      children: subtitle,
    };
    items37[1] = closure_21(tmp4(5759).Text, obj23);
    obj21.children = items37;
    const items38 = [ref3(onSearch, obj21), ,];
    const obj24 = { children: null };
    const obj25 = { style: tmp11.search, children: null };
    const obj26 = { scrollY, collapseOffset: tmp20 };
    const items39 = [closure_21(tmp6(18568), obj26)];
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
    const intl4 = tmp4(1113).intl;
    obj28.accessibilityLabel = intl4.string(tmp6(2687)["8Xenq+"]);
    obj28.onChange = function handleSearchChange(current) {
      const trimmed = ref.current.trim();
      const trimmed1 = current.trim();
      ref.current = current;
      if (trimmed !== trimmed1) {
        if (0 === trimmed1.length) {
          ref4.current = ref4.current + 1;
          closure_62.resetScrollOffset();
        }
        items = [closure_25, sharedValue, _mod1659.scrollTo, animatedRef, scrollY];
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
        _mod1712.scheduleOnUI(InterestGamePickerTsx1, ref4.current);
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
    const intl5 = tmp4(1113).intl;
    obj28.placeholder = intl5.string(tmp6(2687)["8Xenq+"]);
    obj27.children = closure_21(tmp4(7415).SearchBar, obj28);
    items39[1] = closure_21(onSearch, obj27);
    obj25.children = items39;
    obj24.children = ref3(onSearch, obj25);
    items38[1] = closure_21(onSearch, obj24);
    const obj29 = {
      style: tmp11.content,
      onLayout(nativeEvent) {
        if (!closure_42) {
          closure_62.onContentLayout(nativeEvent);
        }
        first.setContentTop(nativeEvent.nativeEvent.layout.y);
      },
      children: null,
    };
    let tmp106Result = tmp55;
    if (tmp55) {
      const obj30 = {
        style: tmp11.grid,
        accessible: true,
        accessibilityLabel: null,
        accessibilityState: null,
        children: null,
      };
      const intl6 = tmp4(1113).intl;
      obj30.accessibilityLabel = intl6.string(tmp4(1113).t.ZTNur7);
      obj30.accessibilityState = { busy: true };
      let arr = roundToNearestPixelResult1 > 0;
      if (arr) {
        const _Array = Array;
        const obj31 = { length: num3 };
        arr = Array.from(obj31, (arg0, arg1) => {
          let obj = {
            style: null,
            children: Array.from({ length: state }, (arg0, arg1) => {
              const obj = { style: null, children: null };
              const size = { width, height: onGameToggle.roundToNearestPixel(width / closure_19) };
              obj.style = size;
              const obj2 = { style: null };
              items = [,];
              ({ screen: arr[0], tileWrapper: arr[1] } = closure_1_12);
              obj2.style = items;
              const items1 = [closure_21(c1(18569), obj2), closure_21(c1(18570), { radius })];
              obj.children = items1;
              return closure_22(onSearch, obj, arg1);
            }),
          };
          items = [closure_12.gridRow, { columnGap }];
          obj.style = items;
          return nativeID2(metroImportDefault, obj, arg1);
        });
      }
      const items40 = [arr];
      const obj32 = {
        count: num3 * tmp36,
        tileWidth: roundToNearestPixelResult1,
        columnGap: sum,
        radius: roundToNearestPixelResult,
      };
      items40[1] = tmp108(tmp6(18571), obj32);
      obj30.children = items40;
      tmp106Result = tmp106(tmp107, obj30);
    }
    const items41 = [tmp106Result, , ,];
    if (tmp106Result3) {
      const obj33 = { style: tmp11.empty, children: null };
      const obj34 = { variant: "body-sm/semibold", color: "text-muted", style: tmp11.subtitle, children: null };
      const intl7 = tmp4(1113).intl;
      obj34.children = intl7.string(tmp6(2687).w5cRz0);
      const items42 = [tmp108(tmp4(5759).Heading, obj34)];
      const obj35 = { variant: "body-sm/semibold", color: "text-muted", style: tmp11.subtitle, children: null };
      const intl8 = tmp4(1113).intl;
      obj35.children = intl8.string(tmp6(2687).Khsqzs);
      items42[1] = tmp108(tmp4(5759).Text, obj35);
      obj33.children = items42;
      tmp106Result3 = tmp106(tmp107, obj33);
    }
    items41[1] = tmp106Result3;
    if (!tmp106Result4) {
      tmp106Result4 = tmp60;
    }
    if (tmp106Result4) {
      const obj36 = { style: tmp11.status, children: null };
      const obj37 = { variant: "body-md/semibold", color: "text-strong", style: tmp11.subtitle, children: null };
      if (!stateFromStores2) {
        if (!tmp60) {
          let V7UsE0 = tmp6(2687).V7UsE0;
        }
        obj37.children = tmp112(V7UsE0);
        const items43 = [tmp108(tmp4(5759).Heading, obj37), ,];
        let tmp114 = flag;
        if (flag) {
          let tmp115 = stateFromStores2;
          if (!stateFromStores2) {
            tmp115 = tmp60;
          }
          tmp114 = tmp115;
        }
        if (tmp114) {
          items43[1] = !tmp114;
          if (!stateFromStores2) {
            stateFromStores2 = tmp60;
          }
          if (stateFromStores2) {
            if (tmp60) {
              callback6 = retry;
            }
            const obj38 = { onPress: callback6, size: "sm", text: null, variant: "primary" };
            const intl10 = tmp4(1113).intl;
            obj38.text = intl10.string(tmp4(1113).t["5911Lb"]);
            stateFromStores2 = tmp108(tmp4(5773).Button, obj38);
          }
          items43[2] = stateFromStores2;
          obj36.children = items43;
          tmp106Result4 = tmp106(tmp107, obj36);
        } else {
          const obj39 = { variant: "body-sm/normal", color: "text-muted", style: tmp11.subtitle, children: null };
          const intl9 = tmp4(1113).intl;
          const string = intl9.string;
          if (flag) {
            let stringResult = string(tmp4(1113).t.ZUEGFn);
          } else {
            stringResult = string(OYUipC);
          }
          obj39.children = stringResult;
          tmp108(tmp4(5759).Text, obj39);
        }
      }
      V7UsE0 = tmp6(2687)["+np3yH"];
    }
    items41[2] = tmp106Result4;
    let tmp108Result6 = !tmp55;
    if (!tmp55) {
      tmp108Result6 = !tmp60;
    }
    if (tmp108Result6) {
      tmp108Result6 = memo3.length > 0;
    }
    if (tmp108Result6) {
      tmp108Result6 = roundToNearestPixelResult1 > 0;
    }
    if (tmp108Result6) {
      const obj40 = {
        games: memo3,
        tileWidth: roundToNearestPixelResult1,
        columnGap: sum,
        radius: roundToNearestPixelResult,
        gridStyle: tmp11.grid,
        onRevealedChange: null,
        children: null,
      };
      let setGridRevealed;
      if (!tmp46) {
        setGridRevealed = tmp6ResultResult.setGridRevealed;
      }
      obj40.onRevealedChange = setGridRevealed;
      const tmp6Result2 = tmp6(18572);
      obj40.children =
        roundToNearestPixelResult1 > 0 &&
        memo5.map((arr, index) => {
          closure_0 = index;
          let obj = {
            style: null,
            onLayout(nativeEvent) {
              closure_62.onRowLayout(closure_0 + 1, nativeEvent);
              if (!closure_42) {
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
                  gridPosition: closure_0 * state + index,
                  width: roundToNearestPixelResult1,
                  selected: hasItem,
                  unavailable: tmp2,
                  reduceMotion: stateFromStores,
                  radius,
                  onPress,
                };
                return nativeID2(InterestGameTileDefault, obj, id.id);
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
          return closure_21(onSearch, obj, index);
        });
      let str = "browse";
      if (tmp46) {
        str = "search";
      }
      tmp108Result6 = tmp108(tmp6Result2, obj40, str);
      const tmp121 =
        roundToNearestPixelResult1 > 0 &&
        memo5.map((arr, index) => {
          closure_0 = index;
          let obj = {
            style: null,
            onLayout(nativeEvent) {
              closure_62.onRowLayout(closure_0 + 1, nativeEvent);
              if (!closure_42) {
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
                  gridPosition: closure_0 * state + index,
                  width: roundToNearestPixelResult1,
                  selected: hasItem,
                  unavailable: tmp2,
                  reduceMotion: stateFromStores,
                  radius,
                  onPress,
                };
                return nativeID2(InterestGameTileDefault, obj, id.id);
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
          return closure_21(onSearch, obj, index);
        });
    }
    items41[3] = tmp108Result6;
    obj29.children = items41;
    let str2 = "search";
    if (!tmp46) {
      let str3 = "catalog";
      if (tmp55) {
        str3 = "loading";
      }
      str2 = str3;
    }
    items38[2] = ref3(onSearch, obj29, str2);
    obj19.children = items38;
    items35[1] = ref3(tmp6(1659).ScrollView, obj19);
    obj9.children = items35;
    const items44 = [ref3(onSearch, obj9), ,];
    let tmp108Result7 = flag;
    if (flag) {
      const obj41 = { pointerEvents: "none", style: null, children: null };
      const items45 = [tmp11.fade, animatedStyle1];
      obj41.style = items45;
      obj41.children = tmp108(tmp6(18575), {});
      tmp108Result7 = tmp108(tmp6(1659).View, obj41);
    }
    items44[1] = tmp108Result7;
    const obj42 = {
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
    obj42.importantForAccessibility = str4;
    let str5 = "none";
    if (memo6.length > 0 && !tmp24 && !first3) {
      str5 = "box-none";
    }
    obj42.pointerEvents = str5;
    const items46 = [tmp11.footerPosition, animatedStyle];
    obj42.style = items46;
    const obj43 = { pointerEvents: "box-none", style: tmp11.footer, children: null };
    let str6 = "auto";
    if (flag) {
      str6 = "box-none";
    }
    const obj44 = {
      pointerEvents: str6,
      onLayout(nativeEvent) {
        return closure_14(nativeEvent.nativeEvent.layout.height);
      },
      style: null,
      children: null,
    };
    if (flag) {
      const obj45 = { height: ref - 64 + bound1 };
      let items47 = obj45;
    } else {
      items47 = [tmp11.footerContent];
      const obj46 = { paddingBottom: bound1 };
      items47[1] = obj46;
    }
    obj44.style = items47;
    let tmp108Result8 = !flag;
    if (!flag) {
      const obj47 = { style: tmp11.footerActions, children: null };
      const obj48 = { style: tmp11.nextButton, children: null };
      const obj49 = { text: null, disabled: null, onPress: null, size: "lg", variant: "primary" };
      const intl11 = tmp4(1113).intl;
      obj49.text = intl11.string(tmp4(1113).t.PDTjLN);
      obj49.disabled = !tmp62;
      obj49.onPress = callback3;
      obj48.children = tmp108(tmp4(5773).Button, obj49);
      obj47.children = tmp108(tmp107, obj48);
      tmp108Result8 = tmp108(tmp107, obj47);
    }
    obj44.children = tmp108Result8;
    const items48 = [closure_21(onSearch, obj44)];
    const obj50 = { pointerEvents: "box-none", style: null, children: null };
    const items49 = [flag ? tmp11.centeredFan : tmp11.fan];
    const obj51 = { bottom: bound1 };
    items49[1] = obj51;
    obj50.style = items49;
    const obj52 = {
      games: first4,
      selectionEmpty: 0 === memo6.length,
      coverImageWidth: roundToNearestPixelResult1,
      selectionCount: tmp63,
      reduceMotion: stateFromStores,
      firstRun: !flag,
      centered: flag,
      onOpenSheet: tmp6(7339)(() => {
        let current = 0 === closure_68.current.length;
        if (!current) {
          current = closure_37.current;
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
          obj2.content = nativeID2(InterestReviewGamesSheetDefault, obj3);
          ActionSheetActionCreators.showActionSheet(obj2);
        }
      }),
    };
    obj50.children = closure_21(tmp6(18576), obj52);
    items48[1] = closure_21(onSearch, obj50);
    obj43.children = items48;
    obj42.children = ref3(onSearch, obj43);
    items44[2] = closure_21(tmp6(1659).View, obj42);
    obj8.children = items44;
    return ref3(onSearch, obj8);
  }
  OYUipC = tmp6(2687)["+z/i45"];
}
