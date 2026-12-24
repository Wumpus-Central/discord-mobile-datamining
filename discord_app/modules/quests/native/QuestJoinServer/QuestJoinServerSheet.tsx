// === Module 17710: QuestJoinServerSheet ===

// Module 17710 (QuestJoinServerSheet)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7818 */;
import ActionSheetHeaderBar from "ActionSheetHeaderBar" /* 7823 */;
import useBottomSheetRef from "useBottomSheetRef" /* 8911 */;
import QuestJoinServerContentDefault from "QuestJoinServerContent" /* 17711 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5398);
const obj2 = { surface: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH } };
let closure_5 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestJoinServerSheet.tsx");

export default function QuestJoinServerSheet(sourceQuestContent) {
  const quest = sourceQuestContent.quest;
  const tmp = closure_5();
  const bottomSheetRef1 = useBottomSheetRef.useBottomSheetRef();
  ({ bottomSheetRef, bottomSheetClose } = bottomSheetRef1);
  const bottomSheetWidth = Sheet_BottomSheet.useBottomSheetWidth();
  const obj3 = { ref: bottomSheetRef, handleDisabled: true, startExpanded: true, backgroundStyles: tmp.surface, children: null };
  const obj4 = { accessibilityLabel: null, onPress: null };
  const intl = util.intl;
  obj4.accessibilityLabel = intl.string(util.t.vYpV58);
  obj4.onPress = bottomSheetClose;
  items = [React3(ActionSheetHeaderBar.ActionSheetHeaderBar, obj4), React3(QuestJoinServerContentDefault, { quest, sourceQuestContent: sourceQuestContent.sourceQuestContent, width: bottomSheetWidth }, quest.id)];
  obj3.children = items;
  return React4(Sheet_BottomSheet.BottomSheet, obj3);
};