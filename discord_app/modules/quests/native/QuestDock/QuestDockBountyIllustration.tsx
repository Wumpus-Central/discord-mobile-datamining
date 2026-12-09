// === Module 17240: QuestDockBountyIllustration ===

// Module 17240 (QuestDockBountyIllustration)
import initialize from "initialize" /* 504 */;
import FastImageDefault from "FastImage" /* 5921 */;
import QuestDockHooks from "QuestDockHooks" /* 17135 */;
import useIsQuestDockContentVisibleDefault from "useIsQuestDockContentVisible" /* 17241 */;
import _modDef17242 from "module_17242" /* 17242 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;

require = fn;
const View = fn(17).View;
const QuestDockConstants = fn(17138);
({ QUEST_DOCK_COLLAPSED_HEADER_PADDING_RIGHT, QUEST_DOCK_COLLAPSED_HEIGHT } = QuestDockConstants);
const jsx = fn(21).jsx;
const createStyles = fn(5204);
let obj = { illustration: null, fill: { flex: 1 } };
let size = { marginRight: -QUEST_DOCK_COLLAPSED_HEADER_PADDING_RIGHT + 5, width: 120, height: 70, marginBottom: QUEST_DOCK_COLLAPSED_HEIGHT - 70 };
obj.illustration = size;
let closure_6 = createStyles.createStyles(obj);
size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockBountyIllustration.tsx");

export default noop.memo(function QuestDockBountyIllustration() {
  const tmp = closure_6();
  items = [AccessibilityStore];
  const stateFromStores = initialize.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let tmp3 = useIsQuestDockContentVisibleDefault();
  const obj3 = { style: tmp.illustration, pointerEvents: "none", accessible: false, importantForAccessibility: "no-hide-descendants", children: null };
  const isQuestDockExpanded = QuestDockHooks.useIsQuestDockExpanded();
  const obj4 = { source: null, style: null, resizeMode: "contain", enableAnimation: null, paused: null, accessible: false };
  const obj5 = { uri: null };
  obj5.uri = _modDef17242;
  obj4.source = obj5;
  obj4.style = tmp.fill;
  obj4.enableAnimation = !stateFromStores;
  if (tmp3) {
    tmp3 = !isQuestDockExpanded;
  }
  if (tmp3) {
    tmp3 = !stateFromStores;
  }
  obj4.paused = !tmp3;
  obj3.children = jsx(FastImageDefault, { source: null, style: null, resizeMode: "contain", enableAnimation: null, paused: null, accessible: false });
  return <View style={tmp.illustration} pointerEvents="none" accessible={false} importantForAccessibility="no-hide-descendants">{null}</View>;
});
export const QUEST_DOCK_BOUNTY_ILLUSTRATION_RESERVED_WIDTH = 95;