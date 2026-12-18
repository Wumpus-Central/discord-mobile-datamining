// discord_app/modules/media_panel/native/MediaPlaybackPanelController.tsx
import MediaPlayerManagerDefault from "../../media/native/MediaPlayerManager.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import EmbeddedActivitiesStore from "../../activities/EmbeddedActivitiesStore.tsx";
import VoicePanelStore from "../../voice_panel/VoicePanelStore.tsx";

const require = fn;
const MediaPlaybackPanelModes = fn(16773).MediaPlaybackPanelModes;
const ActivityPanelModes = fn(5511).ActivityPanelModes;
const MorphablePanelModes = fn(11801).MorphablePanelModes;
const jsx = fn(21).jsx;
let closure_12 = {
  code: "(function MediaPlaybackPanelControllerTsx1(){let[mode,workletMediaPlaybackPanelModesPip,workletMorphablePanelModesPip,workletMorphablePanelModesUndefined]=this.__closure;switch(mode.get()){case workletMediaPlaybackPanelModesPip:{return workletMorphablePanelModesPip;}default:{return workletMorphablePanelModesUndefined;}}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_panel/native/MediaPlaybackPanelController.tsx");

export default function MediaPlaybackPanelController(children) {
  let sharedValue;
  let sharedValue1;
  AccessibilityStore = undefined;
  let sharedValue6;
  let wrapperOffset;
  let dismissToPipGestureRef;
  let first;
  let setMode;
  let dismissPanel;
  closure_14 = undefined;
  let stateFromStores;
  sharedValue = sharedValue(sharedValue1[9]).useSharedValue(sharedValue6.PIP);
  let obj = sharedValue(sharedValue1[9]);
  sharedValue1 = sharedValue(sharedValue1[9]).useSharedValue({ height: 0, width: 0 });
  const obj3 = sharedValue(sharedValue1[9]);
  const sharedValue2 = sharedValue(sharedValue1[9]).useSharedValue({ x: -1, y: -1 });
  const obj4 = sharedValue(sharedValue1[9]);
  let sharedValue3 = sharedValue(sharedValue1[9]).useSharedValue(AccessibilityStore.useReducedMotion);
  closure_129_0 = sharedValue3;
  value = sharedValue2;
  items = [sharedValue3];
  const effect = sharedValue2.useEffect(() => {
    function onChange() {
      useReducedMotion = useReducedMotion.useReducedMotion;
      if (useReducedMotion !== onChange.get()) {
        const result = onChange.set(useReducedMotion);
      }
    }
    let result = pipAvoidanceSpecs.addReactChangeListener(onChange);
    return () => {
      const result = AccessibilityStore.removeReactChangeListener(onChange);
    };
  }, items);
  const obj5 = sharedValue(sharedValue1[9]);
  const sharedValue4 = sharedValue(sharedValue1[9]).useSharedValue(true);
  const obj7 = sharedValue(sharedValue1[9]);
  const sharedValue5 = sharedValue(sharedValue1[9]).useSharedValue(0);
  ({ PIP, UNDEFINED } = dismissToPipGestureRef);
  const obj8 = sharedValue(sharedValue1[9]);
  const items1 = [setMode, sharedValue, sharedValue6.PIP, PIP, UNDEFINED];
  sharedValue = undefined;
  let derivedValue;
  sharedValue1 = undefined;
  sharedValue3 = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items1;
  class MediaPlaybackPanelControllerTsx1 {
    constructor() {
      return closure_0.get() === closure_1 ? closure_2 : closure_3;
    }
  }
  const items2 = [tmp10, tmp11, tmp12, tmp13];
  MediaPlaybackPanelControllerTsx1.__closure = items2;
  MediaPlaybackPanelControllerTsx1.__workletHash = 5977146828727;
  MediaPlaybackPanelControllerTsx1.__initData = tmp9;
  derivedValue = sharedValue(sharedValue1[9]).useDerivedValue(MediaPlaybackPanelControllerTsx1);
  const obj9 = sharedValue(sharedValue1[9]);
  const tmp15 = derivedValue(sharedValue1[10])();
  const tmp16 = derivedValue(sharedValue1[11])(derivedValue(sharedValue1[10])());
  sharedValue6 = sharedValue(sharedValue1[9]).useSharedValue(false);
  const tmpResult = sharedValue(sharedValue1[9]);
  AccessibilityStore = tmp16;
  wrapperOffset = sharedValue(sharedValue1[9]).useSharedValue({ x: 0, y: 0, gestureActive: false });
  dismissToPipGestureRef = value.useRef(undefined);
  const tmp18 = sharedValue3(value.useState(sharedValue.get()), 2);
  first = tmp18[0];
  setMode = tmp20;
  const items3 = [first, tmp18[1]];
  dismissPanel = value.useCallback(() => {
    let flag = first === MediaPlaybackPanelModes.PIP;
    if (flag) {
      setMode(tmp.DISMISSED);
      MediaPlayerManagerDefault.userDidClosePip();
      flag = true;
    }
    return flag;
  }, items3);
  const tmp21 = sharedValue4((voicePanelsPIP) => voicePanelsPIP.voicePanelsPIP.size > 0);
  closure_14 = tmp21;
  const tmpResult3 = sharedValue(sharedValue1[9]);
  const items4 = [sharedValue5];
  stateFromStores = sharedValue(sharedValue1[13]).useStateFromStores(
    items4,
    () => sharedValue5.getActivityPanelMode() === wrapperOffset.PIP,
  );
  const items5 = [sharedValue4, tmp21, stateFromStores];
  const layoutEffect = value.useLayoutEffect(() => {
    let tmp2 = !closure_14;
    if (!closure_14) {
      tmp2 = !stateFromStores;
    }
    const result = sharedValue4.set(tmp2);
  }, items5);
  return first(derivedValue(sharedValue1[14]).Provider, {
    value: sharedValue3(
      value.useState(() => ({
        mode: sharedValue,
        setMode,
        morphablePanelMode: derivedValue,
        wrapperDimensions: sharedValue1,
        useReducedMotion: sharedValue3,
        pipState: sharedValue2,
        pipAvoidanceSpecs,
        dismissToPipGestureRef,
        dismissPanel,
        scrollPosition: sharedValue5,
        canShowPIP: sharedValue4,
        lockScrolling: sharedValue6,
        wrapperOffset,
      })),
      1,
    )[0],
    children: children.children,
  });
}
