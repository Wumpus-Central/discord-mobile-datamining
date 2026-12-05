// discord_app/modules/quests/native/PlayableGameScreen.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Link from "../../../../_runtime/01506_Link.js";
import native from "../../../../discord_common/js/packages/design/native.tsx";
import useAlertStore from "../../../design/components/AlertModal/native/useAlertStore.native.tsx";
import AlertModal from "../../../design/components/AlertModal/native/AlertModal.native.tsx";
import leaveFrame from "../../frames/leaveFrame.tsx";
import waitForPlayableOpenTransitionDefault from "waitForPlayableOpenTransition.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import FramesStore from "../../frames/FramesStore.tsx";
import PlayableStore from "PlayableStore.tsx";

require = fn;
function PlayableGameScreenBody(navigation) {
  navigation = navigation.navigation;
  const route = navigation.route;
  noop = undefined;
  let stateFromStores;
  let stateFromStores1;
  let presentation;
  let callback1;
  const params = route.params;
  const frameId = params.frameId;
  const playableId = params.playableId;
  const tmp3 = callback1(route(frameId[11])().top);
  const isFocused = navigation(frameId[12]).useIsFocused();
  noop.useRef(null);
  let obj = navigation(frameId[12]);
  [tmp8, tmp9] = playableId(noop.useState(false), 2);
  const tmp7 = playableId(noop.useState(false), 2);
  [tmp11, c4] = playableId(noop.useState(false), 2);
  const tmp12 = playableId(noop.useState(false), 2);
  closure_5 = tmp12[1];
  items = [navigation];
  const effect = noop.useEffect(() => waitForPlayableOpenTransitionDefault(navigation, closure_5), items);
  const tmp10 = playableId(noop.useState(false), 2);
  const items1 = [stateFromStores];
  const items2 = [frameId];
  stateFromStores = navigation(frameId[14]).useStateFromStores(items1, () => FramesStore.getFrame(frameId), items2);
  const obj3 = navigation(frameId[14]);
  const items3 = [stateFromStores1];
  const items4 = [frameId];
  stateFromStores1 = navigation(frameId[14]).useStateFromStores(
    items3,
    () => PlayableStore.getLaunchedPlayableForFrame(frameId),
    items4,
  );
  const obj4 = navigation(frameId[14]);
  const alertStore = navigation(frameId[15]).useAlertStore((alerts) => alerts.alerts.length > 0);
  const tmp17 = playableId(noop.useState(false), 2);
  const first = tmp17[0];
  closure_9 = tmp17[1];
  const ref = noop.useRef(false);
  const ref2 = noop.useRef(false);
  noop.useRef(false);
  let first1 = isFocused;
  if (isFocused) {
    first1 = !alertStore;
  }
  if (first1) {
    first1 = !first;
  }
  if (first1) {
    first1 = null != stateFromStores;
  }
  const items5 = [frameId];
  presentation = obj2.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      useAlertStore.dismissAlert(c12);
      if (null != FramesStore.getFrame(frameId)) {
        leaveFrame.leaveFrame(frameId);
        const tmp2Result = leaveFrame;
      }
    }
  }, items5);
  const items6 = [presentation];
  callback1 = obj2.useCallback(() => {
    closure_9(true);
    callback();
  }, items6);
  const items7 = [frameId, playableId, callback1];
  const callback2 = obj2.useCallback(() => {
    let current = ref.current;
    if (!current) {
      current = ref2.current;
    }
    if (!current) {
      current = null == FramesStore.getFrame(frameId);
    }
    if (!current) {
      if (PlayableStore.isPlayableCompleted(playableId)) {
        ref2.current = true;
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
          ref2.current = false;
        };
        AlertModal.showConfirmModal(obj2);
      } else {
        callback1();
      }
    }
  }, items7);
  const obj5 = navigation(frameId[15]);
  let tmp23 = null != stateFromStores;
  if (tmp23) {
    tmp23 = null != stateFromStores1;
  }
  if (tmp23) {
    tmp23 = !first;
  }
  const preventRemove = navigation(frameId[12]).usePreventRemove(tmp23, callback2);
  const items8 = [stateFromStores, stateFromStores1, first, presentation, navigation, route.key];
  const effect1 = obj2.useEffect(() => {
    let current = key.current;
    if (!current) {
      let tmp4 = null != stateFromStores;
      if (tmp4) {
        tmp4 = null != stateFromStores1;
      }
      if (tmp4) {
        tmp4 = !first;
      }
      current = tmp4;
    }
    if (!current) {
      key.current = true;
      callback();
      const obj = {};
      const CommonActions = Link.CommonActions;
      const merged = Object.assign(CommonActions.goBack());
      obj.source = route.key;
      navigation.dispatch(obj);
    }
  }, items8);
  const items9 = [presentation];
  const effect2 = obj2.useEffect(() => callback, items9);
  const obj6 = { style: tmp3.container, children: null };
  let tmp29 = null;
  if (isFocused) {
    tmp29 = ref(tmp(tmp2[19]), { barStyle: "light-content" });
  }
  const items10 = [tmp29, ref(route(frameId[20]), { wakeLockKey: "PlayableGame" }), ,];
  const obj7 = { style: tmp3.game, importantForAccessibility: null, accessibilityElementsHidden: null, children: null };
  let str = "auto";
  if (tmp8) {
    str = "no-hide-descendants";
  }
  obj7.importantForAccessibility = str;
  obj7.accessibilityElementsHidden = tmp8;
  let tmp31Result = null;
  if (closure_9(stateFromStores)) {
    const obj8 = { frameId, level: tmp4(tmp2[22]).FrameStackLevel.AboveAppContent, presentation };
    tmp31Result = tmp31(tmp(tmp2[21]), obj8);
    const tmpResult = tmp(tmp2[21]);
  }
  const items11 = [tmp31Result, , ,];
  let tmp31Result4 = null;
  if (null != stateFromStores1) {
    const obj9 = { playable: stateFromStores1 };
    tmp31Result4 = tmp31(tmp(tmp2[23]), obj9);
  }
  items11[1] = tmp31Result4;
  const obj10 = { style: tmp3.header, pointerEvents: "box-none", children: null };
  let tmp31Result5 = null;
  if (null != stateFromStores1) {
    const obj11 = {
      playable: stateFromStores1,
      onClose: callback2,
      timerRef: ref,
      onTimerLayout() {
        return _undefined(true);
      },
    };
    tmp31Result5 = tmp31(tmp(tmp2[24]), obj11);
  }
  obj10.children = tmp31Result5;
  items11[2] = ref(closure_5, obj10);
  const obj12 = { frameId, visible: first1, children: null };
  let tmp31Result6 = null;
  const tmp4Result = navigation(frameId[12]);
  if (first1) {
    const obj13 = { frameId };
    tmp31Result6 = tmp31(tmp(tmp2[26]), obj13);
  }
  obj12.children = tmp31Result6;
  items11[3] = ref(route(frameId[25]), obj12);
  obj7.children = items11;
  items10[2] = ref2(closure_5, obj7);
  const obj14 = { frameId, anchorRef: ref, onPresentationChange: tmp9, ready: null };
  const tmpResult3 = route(frameId[25]);
  if (first1) {
    first1 = tmp11;
  }
  if (first1) {
    first1 = tmp12[0];
  }
  obj14.ready = first1;
  items10[3] = ref(route(frameId[27]), obj14);
  obj6.children = items10;
  return ref2(closure_5, obj6);
}
const View = fn(17).View;
const ThemeTypes = fn(1071).ThemeTypes;
const FramesConstants = fn(5382);
({ isLaunched: closure_9, FrameLayoutModes } = FramesConstants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
let c12 = "playable-leave-game-confirm";
let closure_13 = {
  layoutMode: FrameLayoutModes.FOCUSED,
  portraitSafeAreasConfig: fn(19656).DEFAULT_PORTRAIT_SAFE_AREAS_CONFIG,
};
const createStyles = fn(5186);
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
  obj.children = refs(PlayableGameScreenBody, {});
  return refs(native.ThemeContextProvider, obj);
}
