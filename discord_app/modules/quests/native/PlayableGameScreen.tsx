// discord_app/modules/quests/native/PlayableGameScreen.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Link from "../../../../_runtime/01507_Link.js";
import native from "../../../../discord_common/js/packages/design/native.tsx";
import useAlertStore from "../../../design/components/AlertModal/native/useAlertStore.native.tsx";
import AlertModal from "../../../design/components/AlertModal/native/AlertModal.native.tsx";
import leaveFrame from "../../frames/leaveFrame.tsx";
import PlayableGameHeader from "PlayableGameHeader.tsx";
import PlayableFrameBanner from "PlayableFrameBanner.tsx";
import waitForPlayableOpenTransitionDefault from "waitForPlayableOpenTransition.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import FramesStore from "../../frames/FramesStore.tsx";
import PlayableStore from "PlayableStore.tsx";

require = fn;
function PlayableGameScreenBody(navigation) {
  navigation = navigation.navigation;
  const route = navigation.route;
  c6 = undefined;
  let ref2;
  let callback;
  let callback1;
  const params = route.params;
  const frameId = params.frameId;
  const playableId = params.playableId;
  let rect = route(frameId[10])();
  const tmp3 = ref2(rect.top);
  const tmp5 = playableId(rect.useState(navigation(frameId[11]).ADVERTISER_CTA_BANNER_MIN_HEIGHT), 2);
  const first = tmp5[0];
  items = [rect.bottom, first];
  const memo = rect.useMemo(() => {
    const obj = { layoutMode: constants.FOCUSED, portraitSafeAreasConfig: null };
    rect = { top: { disable: false, override: PlayableGameHeader.PLAYABLE_HEADER_HEIGHT }, bottom: null };
    const obj2 = { disable: false, override: PlayableGameHeader.PLAYABLE_HEADER_HEIGHT };
    rect.bottom = {
      disable: false,
      override: Math.max(rect.bottom, PlayableFrameBanner.PLAYABLE_BANNER_MIN_BOTTOM_OFFSET) + first,
    };
    obj.portraitSafeAreasConfig = rect;
    return obj;
  }, items);
  const isFocused = navigation(frameId[14]).useIsFocused();
  rect.useRef(null);
  let obj2 = navigation(frameId[14]);
  [tmp11, tmp12] = playableId(rect.useState(false), 2);
  const tmp10 = playableId(rect.useState(false), 2);
  [tmp14, c6] = playableId(rect.useState(false), 2);
  const tmp15 = playableId(rect.useState(false), 2);
  closure_7 = tmp15[1];
  const items1 = [navigation];
  const effect = rect.useEffect(() => waitForPlayableOpenTransitionDefault(navigation, closure_7), items1);
  const tmp13 = playableId(rect.useState(false), 2);
  const items2 = [c6];
  const items3 = [frameId];
  const stateFromStores = navigation(frameId[16]).useStateFromStores(
    items2,
    () => FramesStore.getFrame(frameId),
    items3,
  );
  const obj3 = navigation(frameId[16]);
  const items4 = [closure_7];
  const items5 = [frameId];
  const stateFromStores1 = navigation(frameId[16]).useStateFromStores(
    items4,
    () => PlayableStore.getLaunchedPlayableForFrame(frameId),
    items5,
  );
  const obj4 = navigation(frameId[16]);
  const alertStore = navigation(frameId[17]).useAlertStore((alerts) => alerts.alerts.length > 0);
  const tmp20 = playableId(rect.useState(false), 2);
  const first1 = tmp20[0];
  closure_11 = tmp20[1];
  const ref = rect.useRef(false);
  rect.useRef(false);
  ref2 = rect.useRef(false);
  let first2 = isFocused;
  if (isFocused) {
    first2 = !alertStore;
  }
  if (first2) {
    first2 = !first1;
  }
  if (first2) {
    first2 = null != stateFromStores;
  }
  const items6 = [frameId];
  callback = obj.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      useAlertStore.dismissAlert(c13);
      if (null != FramesStore.getFrame(frameId)) {
        leaveFrame.leaveFrame(frameId);
        const tmp2Result = leaveFrame;
      }
    }
  }, items6);
  const items7 = [callback];
  callback1 = obj.useCallback(() => {
    closure_11(true);
    callback();
  }, items7);
  const items8 = [frameId, playableId, callback1];
  const callback2 = obj.useCallback(() => {
    let current = ref.current;
    if (!current) {
      current = key.current;
    }
    if (!current) {
      current = null == FramesStore.getFrame(frameId);
    }
    if (!current) {
      if (PlayableStore.isPlayableCompleted(playableId)) {
        key.current = true;
        const obj2 = {
          key,
          title: null,
          content: null,
          confirmText: null,
          cancelText: null,
          onConfirm: null,
          onCloseCallback: null,
        };
        const intl = util.intl;
        obj2.title = intl.string(util.t.sfp1IW);
        const intl2 = util.intl;
        obj2.content = intl2.string(util.t.N9rsFG);
        const intl3 = util.intl;
        obj2.confirmText = intl3.string(util.t["Hi1/aQ"]);
        const intl4 = util.intl;
        obj2.cancelText = intl4.string(util.t.DvApnG);
        obj2.onConfirm = callback1;
        obj2.onCloseCallback = function onCloseCallback() {
          key.current = false;
        };
        AlertModal.showConfirmModal(obj2);
      } else {
        callback1();
      }
    }
  }, items8);
  const obj5 = navigation(frameId[17]);
  let tmp26 = null != stateFromStores;
  if (tmp26) {
    tmp26 = null != stateFromStores1;
  }
  if (tmp26) {
    tmp26 = !first1;
  }
  const preventRemove = navigation(frameId[14]).usePreventRemove(tmp26, callback2);
  const items9 = [stateFromStores, stateFromStores1, first1, callback, navigation, route.key];
  const effect1 = obj.useEffect(() => {
    let current = ref2.current;
    if (!current) {
      let tmp4 = null != stateFromStores;
      if (tmp4) {
        tmp4 = null != stateFromStores1;
      }
      if (tmp4) {
        tmp4 = !first1;
      }
      current = tmp4;
    }
    if (!current) {
      ref2.current = true;
      callback();
      const obj = {};
      const CommonActions = Link.CommonActions;
      const merged = Object.assign(CommonActions.goBack());
      obj.source = route.key;
      navigation.dispatch(obj);
    }
  }, items9);
  const items10 = [callback];
  const effect2 = obj.useEffect(() => callback, items10);
  const obj6 = { style: tmp3.container, children: null };
  let tmp32 = null;
  if (isFocused) {
    tmp32 = closure_11(tmp(tmp2[21]), { barStyle: "light-content" });
  }
  const items11 = [tmp32, closure_11(route(frameId[22]), { wakeLockKey: "PlayableGame" }), ,];
  const obj7 = { style: tmp3.game, importantForAccessibility: null, accessibilityElementsHidden: null, children: null };
  let str = "auto";
  if (tmp11) {
    str = "no-hide-descendants";
  }
  obj7.importantForAccessibility = str;
  obj7.accessibilityElementsHidden = tmp11;
  let tmp34Result = null;
  if (first1(stateFromStores)) {
    const obj8 = { frameId, level: tmp4(tmp2[24]).FrameStackLevel.AboveAppContent, presentation: memo };
    tmp34Result = tmp34(tmp(tmp2[23]), obj8);
    const tmpResult = tmp(tmp2[23]);
  }
  const items12 = [tmp34Result, , ,];
  let tmp34Result4 = null;
  if (null != stateFromStores1) {
    const obj9 = { playable: stateFromStores1 };
    tmp34Result4 = tmp34(tmp(tmp2[25]), obj9);
  }
  items12[1] = tmp34Result4;
  const obj10 = { style: tmp3.header, pointerEvents: "box-none", children: null };
  let tmp34Result5 = null;
  if (null != stateFromStores1) {
    const obj11 = {
      playable: stateFromStores1,
      onClose: callback2,
      timerRef: ref,
      onTimerLayout() {
        return _undefined(true);
      },
    };
    tmp34Result5 = tmp34(tmp(tmp2[12]), obj11);
  }
  obj10.children = tmp34Result5;
  items12[2] = closure_11(first, obj10);
  const obj12 = { frameId, visible: first2, children: null };
  let tmp34Result6 = null;
  const tmp4Result = navigation(frameId[14]);
  if (first2) {
    const obj13 = { frameId, onHeightChange: tmp5[1] };
    tmp34Result6 = tmp34(tmp(tmp2[13]), obj13);
  }
  obj12.children = tmp34Result6;
  items12[3] = closure_11(route(frameId[26]), obj12);
  obj7.children = items12;
  items11[2] = ref(first, obj7);
  const obj14 = { frameId, anchorRef: ref, onPresentationChange: tmp12, ready: null };
  const tmpResult3 = route(frameId[26]);
  if (first2) {
    first2 = tmp14;
  }
  if (first2) {
    first2 = tmp15[0];
  }
  obj14.ready = first2;
  items11[3] = closure_11(route(frameId[27]), obj14);
  obj6.children = items11;
  return ref(first, obj6);
}
const View = fn(17).View;
const ThemeTypes = fn(1071).ThemeTypes;
const FramesConstants = fn(5433);
({ FrameLayoutModes: closure_9, isLaunched: closure_10 } = FramesConstants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
let c13 = "playable-leave-game-confirm";
const createStyles = fn(5238);
let closure_14 = createStyles.createStyles((paddingTop) => {
  const obj = {
    container: { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    game: null,
    header: null,
  };
  const obj2 = { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.game = {
    flex: 1,
    overflow: "hidden",
    borderTopStartRadius: nativeDefault.radii.xl,
    borderTopEndRadius: nativeDefault.radii.xl,
  };
  obj.header = { position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/PlayableGameScreen.tsx");

export default function PlayableGameScreen(arg0) {
  const obj = { theme: ThemeTypes.DARK, children: null };
  const merged = Object.assign(arg0);
  obj.children = closure_1_11(PlayableGameScreenBody, {});
  return closure_1_11(native.ThemeContextProvider, obj);
}
