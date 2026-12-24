// discord_app/modules/quests/native/QuestDock/QuestDockBlurredHeaderPlaceholder.tsx
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import thumbHashToRGBA from "../../../../../_runtime/17797_thumbHashToRGBA.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const StyleSheet = fn(17).StyleSheet;
const QuestDockConstants = fn(17679);
({ QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT, QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED } = QuestDockConstants);
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const EXPANDED = fn(6271).QuestDockMode.EXPANDED;
const createStyles = fn(5398);
let obj = { imageContainer: null, overlay: null };
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.overflow = "hidden";
obj3.height = QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT;
obj3.top = -QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED;
obj.imageContainer = obj3;
const obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4.backgroundColor = "rgba(38, 39, 50, 0.3)";
obj4.height = QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT;
obj.overlay = obj4;
let closure_10 = createStyles.createStyles(obj);
let closure_11 = {
  code: "(function QuestDockBlurredHeaderPlaceholderTsx1(){let[activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED,questDockWrapperSpecs]=this.__closure;return{left:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?-QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED:0,width:questDockWrapperSpecs.get().width+QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockBlurredHeaderPlaceholder.tsx");

export default noop.memo(function QuestDockBlurredHeaderPlaceholder(arg0) {
  ({ opacityAnimatedStyle, placeholder } = arg0);
  _require = placeholder;
  ({ layoutAnimation, layoutAnimatedStyle } = arg0);
  const context = noop.useContext(require("QuestDockGestureContext").QuestDockGestureContext);
  items = [placeholder];
  ({ questDockWrapperSpecs, activeQuestDockMode } = context);
  const memo = noop.useMemo(() => {
    const obj = { uri: thumbHashToRGBA.thumbHashToDataURL(Uint8Array.from(atob(c0), (str) => str.charCodeAt(0))) };
    return obj;
  }, items);
  const tmp4 = closure_10();
  const items1 = [
    closure_11,
    activeQuestDockMode,
    EXPANDED,
    QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED,
    questDockWrapperSpecs,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp5, tmp6, tmp7, tmp8, tmp9] = items1;
  class QuestDockBlurredHeaderPlaceholderTsx1 {
    constructor() {
      num = 0;
      if (closure_0.get() === closure_1) {
        tmp = closure_2;
        num = -closure_2;
      }
      obj = { left: num, width: closure_3.get().width + closure_2 };
      return obj;
    }
  }
  const items2 = [tmp6, tmp7, tmp8, tmp9];
  QuestDockBlurredHeaderPlaceholderTsx1.__closure = items2;
  QuestDockBlurredHeaderPlaceholderTsx1.__workletHash = 5732877332781;
  QuestDockBlurredHeaderPlaceholderTsx1.__initData = tmp5;
  const obj2 = { children: null };
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    QuestDockBlurredHeaderPlaceholderTsx1,
  );
  const obj3 = {
    style: null,
    layout: layoutAnimation,
    children: closure_6(FastImageDefault, { source: memo, style: StyleSheet.absoluteFill }),
  };
  const items3 = [tmp4.imageContainer, layoutAnimatedStyle, animatedStyle, opacityAnimatedStyle];
  obj3.style = items3;
  const items4 = [closure_6(_modDef1662.View, obj3)];
  const obj5 = { style: null };
  const items5 = [tmp4.overlay, opacityAnimatedStyle];
  obj5.style = items5;
  items4[1] = closure_6(_modDef1662.View, obj5);
  obj2.children = items4;
  return closure_8(closure_7, obj2);
});
