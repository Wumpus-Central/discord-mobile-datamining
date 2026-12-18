// discord_app/modules/quests/native/BountiesBannerBackground.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import LinearGradientDefault from "../../../../_runtime/05882_LinearGradient.js";
import common_Video from "../../../components_native/common/Video.tsx";
import AssetUtils from "../lib/AssetUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const locations = [0, 0.6];
const colors = ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.9)"];
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/BountiesBannerBackground.tsx");

export default noop.memo(function BountiesBannerBackground(uri) {
  uri = uri.uri;
  ({ children, style, isInView } = uri);
  items = [AccessibilityStore];
  let stateFromStores = initialize.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = { style, children: null };
  const obj3 = {
    source: { uri },
    poster: null,
    posterResizeMode: "cover",
    style: null,
    resizeMode: "cover",
    muted: true,
    disableFocus: true,
    preventsDisplaySleepDuringVideoPlayback: false,
    paused: null,
    importantForAccessibility: "no-hide-descendants",
  };
  const result = AssetUtils.convertVideoToFirstFrameImageWithMediaProxy(uri);
  obj3.poster = result;
  obj3.style = absoluteFillObject.absoluteFillObject;
  if (!stateFromStores) {
    stateFromStores = !isInView;
  }
  obj3.paused = stateFromStores;
  const items1 = [
    timestampProducer(common_Video.VideoComponent, obj3),
    timestampProducer(LinearGradientDefault, { colors, locations, style: absoluteFillObject.absoluteFillObject }),
    children,
  ];
  obj2.children = items1;
  return metroImportDefault(React4, obj2);
});
