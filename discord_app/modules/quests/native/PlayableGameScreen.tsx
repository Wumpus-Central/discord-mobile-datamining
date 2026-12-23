// discord_app/modules/quests/native/PlayableGameScreen.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Link from "../../../../_runtime/01510_Link.js";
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
  const items6 = [closure_7];
  const stateFromStores2 = navigation(frameId[16]).useStateFromStores(items6, () =>
    PlayableStore.isAwaitingEngagement(frameId),
  );
  const obj5 = navigation(frameId[16]);
  const alertStore = navigation(frameId[17]).useAlertStore((alerts) => alerts.alerts.length > 0);
  const tmp21 = playableId(rect.useState(false), 2);
  const first1 = tmp21[0];
  closure_11 = tmp21[1];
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
  let tmp25 = first2;
  const obj6 = navigation(frameId[17]);
  if (first2) {
    tmp25 = !tmp11;
  }
  if (tmp25) {
    tmp25 = stateFromStores2;
  }
  const items7 = [frameId];
  const tmpResult = route(frameId[18]);
  callback = obj.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      useAlertStore.dismissAlert(c13);
      if (null != FramesStore.getFrame(frameId)) {
        leaveFrame.leaveFrame(frameId);
        const tmp2Result = leaveFrame;
      }
    }
  }, items7);
  const items8 = [callback];
  callback1 = obj.useCallback(() => {
    closure_11(true);
    callback();
  }, items8);
  const items9 = [frameId, playableId, callback1];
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
  }, items9);
  const tmpResultResult = route(frameId[18])(frameId, tmp25);
  let tmp30 = null != stateFromStores;
  if (tmp30) {
    tmp30 = null != stateFromStores1;
  }
  if (tmp30) {
    tmp30 = !first1;
  }
  const preventRemove = navigation(frameId[14]).usePreventRemove(tmp30, callback2);
  const items10 = [stateFromStores, stateFromStores1, first1, callback, navigation, route.key];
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
  }, items10);
  const items11 = [callback];
  const effect2 = obj.useEffect(() => callback, items11);
  const obj7 = { style: tmp3.container, children: null };
  let tmp36 = null;
  if (isFocused) {
    tmp36 = closure_11(tmp(tmp2[22]), { barStyle: "light-content" });
  }
  const items12 = [tmp36, closure_11(route(frameId[23]), { wakeLockKey: "PlayableGame" }), ,];
  const obj8 = { style: tmp3.game, importantForAccessibility: null, accessibilityElementsHidden: null, children: null };
  let str = "auto";
  if (tmp11) {
    str = "no-hide-descendants";
  }
  obj8.importantForAccessibility = str;
  obj8.accessibilityElementsHidden = tmp11;
  let tmp38Result = null;
  if (first1(stateFromStores)) {
    const obj9 = { gesture: tmpResultResult, children: null };
    const obj10 = { style: tmp3.frame, collapsable: false, children: null };
    const obj11 = { frameId, level: tmp4(tmp2[26]).FrameStackLevel.AboveAppContent, presentation: memo };
    obj10.children = tmp38(tmp(tmp2[25]), obj11);
    obj9.children = tmp38(tmp35, obj10);
    tmp38Result = tmp38(tmp4(tmp2[24]).GestureDetector, obj9);
    const tmpResult4 = tmp(tmp2[25]);
  }
  const items13 = [tmp38Result, , ,];
  let tmp38Result4 = null;
  if (null != stateFromStores1) {
    const obj12 = { playable: stateFromStores1 };
    tmp38Result4 = tmp38(tmp(tmp2[27]), obj12);
  }
  items13[1] = tmp38Result4;
  const obj13 = { style: tmp3.header, pointerEvents: "box-none", children: null };
  let tmp38Result5 = null;
  if (null != stateFromStores1) {
    const obj14 = {
      playable: stateFromStores1,
      onClose: callback2,
      timerRef: ref,
      onTimerLayout() {
        return _undefined(true);
      },
    };
    tmp38Result5 = tmp38(tmp(tmp2[12]), obj14);
  }
  obj13.children = tmp38Result5;
  items13[2] = closure_11(first, obj13);
  const obj15 = { frameId, visible: first2, children: null };
  let tmp38Result6 = null;
  const tmp4Result = navigation(frameId[14]);
  if (first2) {
    const obj16 = { frameId, onHeightChange: tmp5[1] };
    tmp38Result6 = tmp38(tmp(tmp2[13]), obj16);
  }
  obj15.children = tmp38Result6;
  items13[3] = closure_11(route(frameId[28]), obj15);
  obj8.children = items13;
  items12[2] = ref(first, obj8);
  const obj17 = { frameId, anchorRef: ref, onPresentationChange: tmp12, ready: null };
  const tmpResult5 = route(frameId[28]);
  if (first2) {
    first2 = tmp14;
  }
  if (first2) {
    first2 = tmp15[0];
  }
  obj17.ready = first2;
  items12[3] = closure_11(route(frameId[29]), obj17);
  obj7.children = items12;
  return ref(first, obj7);
}
const View = fn(17).View;
const ThemeTypes = fn(1071).ThemeTypes;
const FramesConstants = fn(5580);
({ FrameLayoutModes: closure_9, isLaunched: closure_10 } = FramesConstants);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
let c13 = "playable-leave-game-confirm";
const createStyles = fn(5398);
let closure_14 = createStyles.createStyles((paddingTop) => {
  const obj = {
    container: { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    game: null,
    header: null,
    frame: null,
  };
  const obj2 = { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.game = {
    flex: 1,
    overflow: "hidden",
    borderTopStartRadius: nativeDefault.radii.xl,
    borderTopEndRadius: nativeDefault.radii.xl,
  };
  obj.header = { position: "absolute", top: 0, left: 0, right: 0, zIndex: 2 };
  obj.frame = { flex: 1 };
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
