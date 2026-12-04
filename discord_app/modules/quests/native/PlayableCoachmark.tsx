// discord_app/modules/quests/native/PlayableCoachmark.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ConstantsIOS from "../../../ConstantsIOS.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4818 from "PlayableReward.messages.js";
import PlayableTypes from "../../ads/PlayableTypes.tsx";
import FramePoolManagerDefault from "../../frames/native/FramePoolManager.tsx";
import _modDef19896 from "../../../../discord_assets/assets/mana/asset-library/generated/GameplayAbstractUI-3x.png.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AppStateStore from "../../../stores/native/AppStateStore.tsx";
import PlayableStore from "PlayableStore.tsx";

require = fn;
function SelectedCoachmark(frameId) {
  frameId = frameId.frameId;
  const onDismiss = frameId.onDismiss;
  let onPresentationChange = frameId.onPresentationChange;
  if (onPresentationChange === undefined) {
    onPresentationChange = NOOP;
  }
  items = [frameId, onPresentationChange];
  const effect = noop.useEffect(() => {
    onPresentationChange(true);
    let obj = DispatcherDefault;
    obj.dispatch({ type: "PLAYABLE_TIMER_PAUSE", frameId, reason: PlayableTypes.PlayableTimerPauseReason.COACHMARK });
    return () => {
      closure_1_2(false);
      const obj = onDismiss(onPresentationChange[10]);
      obj.dispatch({
        type: "PLAYABLE_TIMER_RESUME",
        frameId,
        reason: frameId(onPresentationChange[11]).PlayableTimerPauseReason.COACHMARK,
      });
    };
  }, items);
  const items1 = [onDismiss];
  frameId(onPresentationChange[12]).useNavigatorBackPressHandler(
    noop.useCallback(() => {
      onDismiss();
      return true;
    }, items1),
  );
  const items2 = [onDismiss];
  const memo = noop.useMemo(() => {
    const obj = {
      visible: true,
      position: "bottom",
      title: null,
      description: null,
      buttonLabel: null,
      buttonVariant: "primary",
      onButtonPress: null,
      onDismiss: null,
      graphic: null,
    };
    const intl = util.intl;
    obj.title = intl.string(_modDef4818.YMCuYt);
    const intl2 = util.intl;
    obj.description = intl2.string(_modDef4818["Ss+LJZ"]);
    const intl3 = util.intl;
    obj.buttonLabel = intl3.string(_modDef4818.sf26RQ);
    obj.onButtonPress = onDismiss;
    obj.onDismiss = onDismiss;
    const obj2 = { type: "image", src: { uri: _modDef19896 }, aspectRatio: "16/9" };
    obj.graphic = obj2;
    return obj;
  }, items2);
  let obj = frameId(onPresentationChange[12]);
  const coachmark = frameId(onPresentationChange[16]).useCoachmark(frameId.anchorRef, memo);
  return null;
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, StyleSheet, View: closure_6 } = get_ActivityIndicator);
const NOOP = fn(1071).NOOP;
const ContentDismissActionType = fn(5064).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
const createStyles = fn(5218);
let obj2 = { overlay: null, scrim: null };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj2.overlay = {};
let obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM;
obj2.scrim = obj4;
let closure_13 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/PlayableCoachmark.tsx");

export default function PlayableCoachmark(frameId) {
  frameId = frameId.frameId;
  const anchorRef = frameId.anchorRef;
  let stateFromStores;
  _slicedToArray = undefined;
  noop = undefined;
  let ref;
  closure_6 = undefined;
  ({ ready, onPresentationChange } = frameId);
  items = [PlayableStore, AppStateStore];
  const items1 = [frameId];
  stateFromStores = frameId(stateFromStores[17]).useStateFromStores(
    items,
    () => {
      const playableForFrame = PlayableStore.getPlayableForFrame(frameId);
      let tmp2 = null != playableForFrame;
      if (tmp2) {
        const timerState = PlayableStore.getTimerState(playableForFrame.id);
        let rewardReached;
        if (timerState != null) {
          rewardReached = timerState.rewardReached;
        }
        tmp2 = !rewardReached;
      }
      if (tmp2) {
        tmp2 = !PlayableStore.isPlayableCompleted(playableForFrame.id);
      }
      if (tmp2) {
        state = AppStateStore.getState();
        tmp2 = state === ConstantsIOS.AppStates.ACTIVE;
      }
      return tmp2;
    },
    items1,
  );
  const syncExternalStore = noop.useSyncExternalStore(anchorRef(stateFromStores[19]).subscribe, () => {
    const frameEntry = FramePoolManagerDefault.getFrameEntry(frameId);
    let isWebViewLoadedResult = null != frameEntry;
    if (isWebViewLoadedResult) {
      isWebViewLoadedResult = FramePoolManagerDefault.isWebViewLoaded(frameId, frameEntry);
      const tmpResult = FramePoolManagerDefault;
    }
    return isWebViewLoadedResult;
  });
  const tmp5 = closure_13();
  if (stateFromStores) {
    stateFromStores = syncExternalStore;
  }
  if (stateFromStores) {
    stateFromStores = ready;
  }
  const obj = frameId(stateFromStores[17]);
  const tmp6 = _slicedToArray;
  [tmp8, tmp9] = noop.useState(false);
  _slicedToArray = tmp9;
  const tmp7 = _slicedToArray(noop.useState(false), 2);
  [tmp11, c4] = noop.useState(false);
  ref = obj2.useRef(false);
  let tmp12 = !stateFromStores;
  if (!stateFromStores) {
    tmp12 = tmp8;
  }
  if (tmp12) {
    tmp9(false);
  }
  const items2 = [stateFromStores, frameId, anchorRef];
  const effect = obj2.useEffect(() => {
    c0 = true;
    current = current.current;
    if (stateFromStores) {
      if (null != current) {
        try {
          current.measureInWindow((arg0, arg1, arg2, arg3) => {
            let everyResult = c0;
            if (c0) {
              everyResult = anchorRef.current === current;
            }
            if (everyResult) {
              items = [arg0, arg1, arg2, arg3];
              const _Number = Number;
              everyResult = items.every(Number.isFinite);
            }
            if (everyResult) {
              everyResult = arg2 > 0;
            }
            if (everyResult) {
              everyResult = arg3 > 0;
            }
            if (everyResult) {
              c3(true);
            }
          });
        } catch (err) {}
      }
    }
    return () => {
      c0 = false;
    };
  }, items2);
  frameId(stateFromStores[20]);
  if (stateFromStores) {
    if (tmp8) {
      if (!tmp11) {
        let items3 = [tmp(tmp2[21]).DismissibleContent.PLAYABLE_INTRO_COACHMARK];
      }
      const tmp6Result = tmp6(tmp16(items3), 2);
      closure_6 = tmp18;
      const items4 = [tmp6Result[1]];
      const callback = obj2.useCallback(() => {
        if (!ref.current) {
          tmp.current = true;
          closure_6(ContentDismissActionType.USER_DISMISS);
          _undefined(true);
        }
      }, items4);
      let tmp20 = null;
      if (stateFromStores) {
        tmp20 = null;
        if (!tmp11) {
          tmp20 = null;
          if (tmp6Result[0] === tmp(tmp2[21]).DismissibleContent.PLAYABLE_INTRO_COACHMARK) {
            const obj3 = {
              style: tmp5.overlay,
              accessibilityViewIsModal: true,
              onAccessibilityEscape: callback,
              children: null,
            };
            const obj4 = { children: null };
            const obj5 = { style: tmp5.scrim, onPress: callback, accessible: false };
            const items5 = [closure_11(ref, obj5)];
            const obj6 = { frameId, anchorRef, onDismiss: callback, onPresentationChange };
            items5[1] = closure_11(SelectedCoachmark, obj6);
            obj4.children = items5;
            obj3.children = closure_12(tmp(tmp2[22]).LayerScope, obj4);
            tmp20 = closure_11(closure_6, obj3);
          }
        }
      }
      return tmp20;
    }
  }
  items3 = [];
  const tmp10 = _slicedToArray(noop.useState(false), 2);
}
