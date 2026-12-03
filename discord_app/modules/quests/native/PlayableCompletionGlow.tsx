// discord_app/modules/quests/native/PlayableCompletionGlow.tsx
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import NativeImageManagerModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeImageManagerModule.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import _modDef19453 from "../../../../discord_assets/assets/quests/playables/playable_edge_glow.webp.js";
import usePlayableRewardProgressDefault from "usePlayableRewardProgress.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

const require = globalThis.__r;

require = fn;
function PlayableEdgeGlow(onFinished) {
  onFinished = onFinished.onFinished;
  noop.useRef(null);
  const effect = noop.useEffect(
    () => () => {
      if (null != ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(tmp.current);
      }
    },
    [],
  );
  items = [onFinished];
  const obj = {
    style: closure_9().glow,
    pointerEvents: "none",
    needsOffscreenAlphaCompositing: null,
    renderToHardwareTextureAndroid: null,
    children: null,
  };
  const callback = noop.useCallback(() => {
    if (null == ref.current) {
      const _setTimeout = setTimeout;
      tmp.current = setTimeout(onFinished, 2013);
    }
  }, items);
  const tmp = closure_9();
  obj.needsOffscreenAlphaCompositing = PlatformUtils.isAndroid();
  obj.renderToHardwareTextureAndroid = PlatformUtils.isAndroid();
  const obj4 = {
    source: null,
    style: null,
    resizeMode: "stretch",
    enableAnimation: true,
    fadeDuration: 0,
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    onLoad: null,
    onError: null,
  };
  const obj5 = { uri: null };
  obj5.uri = _modDef19453;
  obj4.source = obj5;
  obj4.style = StyleSheet.absoluteFillObject;
  obj4.onLoad = callback;
  obj4.onError = onFinished;
  obj.children = jsx(FastImageDefault, {
    source: null,
    style: null,
    resizeMode: "stretch",
    enableAnimation: true,
    fadeDuration: 0,
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    onLoad: null,
    onError: null,
  });
  return (
    <View
      style={closure_9().glow}
      pointerEvents="none"
      needsOffscreenAlphaCompositing={null}
      renderToHardwareTextureAndroid={null}
    >
      {null}
    </View>
  );
}
get_ActivityIndicator = fn(17);
const StyleSheet = get_ActivityIndicator.StyleSheet;
const View = get_ActivityIndicator.View;
const jsx = fn(21).jsx;
const createStyles = fn(5151);
let obj2 = { glow: null };
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.zIndex = 1;
obj2.glow = obj3;
let closure_9 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/PlayableCompletionGlow.tsx");

export default function PlayableCompletionGlow(playable) {
  playable = playable.playable;
  _require = undefined;
  importDefault = undefined;
  let isClaimed = usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds).isClaimed;
  if (!isClaimed) {
    isClaimed = tmp3 <= 0;
  }
  const first = _slicedToArray(noop.useState(isClaimed), 1)[0];
  const tmp5 = _slicedToArray(noop.useState(false), 2);
  _require = tmp5[1];
  const tmp2 = usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds);
  items = [AccessibilityStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let tmp8 = !first;
  const callback = noop.useCallback(() => closure_0(true), []);
  if (!first) {
    tmp8 = !stateFromStores;
  }
  importDefault = tmp8;
  const items1 = [tmp8];
  const effect = noop.useEffect(() => {
    if (closure_1) {
      const obj2 = { uri: _modDef19453 };
      NativeImageManagerModuleDefault.preload(obj2);
    }
  }, items1);
  let tmp10 = null;
  if (!first) {
    tmp10 = null;
    if (isClaimed) {
      tmp10 = null;
      if (!stateFromStores) {
        tmp10 = null;
        if (!tmp5[0]) {
          const obj3 = { onFinished: callback };
          tmp10 = <PlayableEdgeGlow onFinished={callback} />;
        }
      }
    }
  }
  return tmp10;
}
