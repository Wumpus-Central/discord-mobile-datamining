// discord_app/modules/quests/native/QuestDock/QuestDockEnrolledHeader.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import useScaledTextLineHeight from "../../../screen/native/useScaledTextLineHeight.android.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import hooks_QuestHooks from "../../hooks/QuestHooks.tsx";
import QuestCopyHooks from "../../hooks/QuestCopyHooks.tsx";
import QuestDockCreativeContext from "QuestDockCreativeContext.tsx";
import QuestProgressIndicatorDefault from "../QuestProgressIndicator.tsx";
import useQuestJoinServerBarCopy from "../QuestJoinServer/useQuestJoinServerBarCopy.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const PX_8 = nativeDefault.space.PX_8;
let c7 = "heading-sm/semibold";
let c8 = "body-sm/medium";
let closure_9 = fn(17235).QUEST_DOCK_COLLAPSED_HEIGHT - 2 * PX_8;
const createStyles = fn(5244);
let closure_10 = createStyles.createStyles({
  wrapper: {
    alignItems: "center",
    display: "flex",
    flexDirection: "row",
    flexGrow: 1,
    flexShrink: 1,
    gap: 8,
    justifyContent: "center",
    padding: PX_8,
  },
  progressIndicatorWrapper: { flexGrow: 0, flexShrink: 0 },
  copy: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockEnrolledHeader.tsx");

export default noop.memo(function QuestDockEnrolledHeader() {
  const questDockQuest = QuestDockCreativeContext.useQuestDockQuest();
  const tmp4 = closure_10();
  const questTaskDetails = hooks_QuestHooks.useQuestTaskDetails(questDockQuest);
  const obj3 = hooks_QuestHooks;
  const questBarTitle = QuestCopyHooks.useQuestBarTitle(questDockQuest);
  const obj5 = QuestCopyHooks;
  const questBarSubtitle = obj5.useQuestBarSubtitle({
    quest: questDockQuest,
    isExpanded: false,
    activeScreen: _slicedToArray(obj3.useTaskPlatformScreen(questDockQuest, questTaskDetails), 1)[0],
    sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
  });
  const obj6 = {
    quest: questDockQuest,
    isExpanded: false,
    activeScreen: _slicedToArray(obj3.useTaskPlatformScreen(questDockQuest, questTaskDetails), 1)[0],
    sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
  };
  const questJoinServerBarCopy = useQuestJoinServerBarCopy.useQuestJoinServerBarCopy(questDockQuest);
  const scaledTextLineHeight = useScaledTextLineHeight.useScaledTextLineHeight(variant);
  const obj10 = { style: tmp4.wrapper, children: null };
  const obj11 = { style: tmp4.progressIndicatorWrapper, children: null };
  const scaledTextLineHeight1 = useScaledTextLineHeight.useScaledTextLineHeight(variant2);
  const obj12 = { quest: questDockQuest, size: "x-sm", progress: null, loading: false, hasConfetti: true };
  let progress;
  if (questJoinServerBarCopy != null) {
    progress = questJoinServerBarCopy.progress;
  }
  if (progress == null) {
    progress = questTaskDetails.percentComplete;
  }
  obj12.progress = progress;
  obj11.children = hasOwnProperty(QuestProgressIndicatorDefault, obj12);
  items = [hasOwnProperty(View, obj11)];
  const obj13 = { style: tmp4.copy, children: null };
  const obj14 = {
    variant,
    color: "mobile-text-heading-primary",
    lineClamp: 1,
    maxFontSizeMultiplier: 2,
    children: null,
  };
  let title;
  if (questJoinServerBarCopy != null) {
    title = questJoinServerBarCopy.title;
  }
  if (title == null) {
    title = questBarTitle;
  }
  obj14.children = title;
  const items1 = [hasOwnProperty(Text_Text.Text, obj14)];
  let tmp15Result = null;
  if (scaledTextLineHeight + scaledTextLineHeight1 <= closure_9) {
    const obj15 = { variant: variant2, color: "text-muted", lineClamp: 1, children: null };
    let subtitle;
    if (questJoinServerBarCopy != null) {
      subtitle = questJoinServerBarCopy.subtitle;
    }
    if (subtitle == null) {
      subtitle = questBarSubtitle;
    }
    obj15.children = subtitle;
    tmp15Result = hasOwnProperty(Text_Text.Text, obj15);
  }
  items1[1] = tmp15Result;
  obj13.children = items1;
  items[1] = timestampProducer(View, obj13);
  obj10.children = items;
  return timestampProducer(View, obj10);
});
