// discord_app/modules/quests/native/QuestDock/QuestDockEnrolledBody.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02126_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import AdCreativeType from "../../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import captureAdUserAction from "../../../ads/analytics/captureAdUserAction.tsx";
import AnalyticsTypes from "../../lib/analytics/AnalyticsTypes.tsx";
import captureAdUserActionTypes from "../../../ads/analytics/captureAdUserActionTypes.tsx";
import QuestDockUtils from "QuestDockUtils.tsx";
import QuestBottomSheet from "../QuestBottomSheet/QuestBottomSheet.tsx";
import QuestBottomSheetFooterDefault from "../QuestBottomSheet/QuestBottomSheetFooter.tsx";
import QuestBottomSheetHeaderDefault from "../QuestBottomSheet/QuestBottomSheetHeader.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import QuestStore from "../../QuestStore.tsx";
import QuestDockStore from "QuestDockStore.tsx";

require = fn;
function EnrolledBodyWatchTask(quest) {
  quest = quest.quest;
  const tmp = closure_15();
  const context = hasWatchVideoOnMobileTasks.useContext(
    quest(questDockWrapperSpecs[10]).QuestDockExternalCoordinationContext,
  );
  const setRestingQuestDockMode = context.setRestingQuestDockMode;
  questDockWrapperSpecs = hasWatchVideoOnMobileTasks.useContext(
    quest(questDockWrapperSpecs[11]).QuestDockGestureContext,
  ).questDockWrapperSpecs;
  const tmp7 = setRestingQuestDockMode(questDockWrapperSpecs[12])(context.restingQuestDockMode);
  closure_3 = tmp7;
  hasWatchVideoOnMobileTasks = quest(questDockWrapperSpecs[13]).useHasWatchVideoOnMobileTasks(quest.config);
  items = [tmp7, questDockWrapperSpecs, quest.id, setRestingQuestDockMode, hasWatchVideoOnMobileTasks];
  let userStatus = quest.userStatus;
  let completedAt;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  items[5] = completedAt;
  const effect = hasWatchVideoOnMobileTasks.useEffect(() => {
    closure_0 = async function _maybeOpenVideoQuestModal() {
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c2 = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let tmp12 = c2.get().prevDeltaY < 0;
              if (tmp12) {
                tmp12 = closure_1_3 === constants.RESET_TO_PREVIOUS;
              }
              if (tmp12) {
                tmp12 = QuestDockStore.prevRestingQuestDockMode === constants.EXPANDED;
              }
              if (tmp12) {
                const isQuestAccessSuspended = QuestStore.isQuestAccessSuspended;
                let tmp16 = !isQuestAccessSuspended;
                if (isQuestAccessSuspended) {
                  const userStatus = tmp2.userStatus;
                  let completedAt;
                  if (userStatus != null) {
                    completedAt = userStatus.completedAt;
                  }
                  tmp16 = null != completedAt;
                }
                tmp12 = tmp16;
              }
              if (tmp12) {
                const obj4 = { questId: tmp2.id, sourceQuestContent: quest(6179).QuestContent.QUEST_BAR_MOBILE };
                v1 = 1;
                c2 = 1;
                const obj5 = { value: setRestingQuestDockMode(17365)(obj4), done: false };
                return obj5;
              } else {
                c2 = 3;
              }
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 !== 2) {
            v1(constants.COLLAPSED);
          }
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp25) {
          c2 = tmp;
          throw tmp25;
        }
      }
    };
    if (hasWatchVideoOnMobileTasks) {
      (function maybeOpenVideoQuestModal() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, items);
  let obj2 = { children: null };
  let obj3 = { style: tmp.headerWrapper, children: null };
  let obj4 = { quest, step: null, withActionSheet: true, location: null };
  let obj = quest(questDockWrapperSpecs[13]);
  obj4.step = quest(questDockWrapperSpecs[17]).QuestBottomSheetStep.TASK_STATUS;
  obj4.location = constants2.QUESTS_BAR_MOBILE;
  obj3.children = closure_12(setRestingQuestDockMode(questDockWrapperSpecs[16]), obj4);
  const items1 = [closure_12(View, obj3), ,];
  let obj5 = { style: tmp.contentWrapper, children: null };
  const tmp6Result = setRestingQuestDockMode(questDockWrapperSpecs[16]);
  obj5.children = closure_12(quest(questDockWrapperSpecs[17]).QuestBottomSheetContent, {
    quest,
    location: constants2.QUESTS_BAR_MOBILE,
    step: quest(questDockWrapperSpecs[17]).QuestBottomSheetStep.TASK_STATUS,
    sourceQuestContent: quest(questDockWrapperSpecs[15]).QuestContent.QUEST_BAR_MOBILE,
  });
  items1[1] = closure_12(View, obj5);
  const obj7 = { style: tmp.footerWrapper, children: null };
  const obj8 = { quest, step: null, style: null, withSafeArea: false, sourceQuestContent: null };
  const obj6 = {
    quest,
    location: constants2.QUESTS_BAR_MOBILE,
    step: quest(questDockWrapperSpecs[17]).QuestBottomSheetStep.TASK_STATUS,
    sourceQuestContent: quest(questDockWrapperSpecs[15]).QuestContent.QUEST_BAR_MOBILE,
  };
  obj8.step = quest(questDockWrapperSpecs[17]).QuestBottomSheetStep.TASK_STATUS;
  obj8.style = tmp.footer;
  obj8.sourceQuestContent = quest(questDockWrapperSpecs[15]).QuestContent.QUEST_BAR_MOBILE;
  obj7.children = closure_12(setRestingQuestDockMode(questDockWrapperSpecs[18]), obj8);
  items1[2] = closure_12(View, obj7);
  obj2.children = items1;
  return closure_14(closure_13, obj2);
}
function EnrolledBodyPlayStreamTask(quest) {
  quest = quest.quest;
  const tmp = closure_15();
  const obj = QuestBottomSheet;
  const enrolledQuestContentProps = obj.useEnrolledQuestContentProps({
    quest,
    location: constants2.QUESTS_BAR_MOBILE,
    sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
  });
  ({ step, defibrillator, stepActions } = enrolledQuestContentProps);
  const obj3 = { children: null };
  const obj4 = {
    style: tmp.headerWrapper,
    children: application_id(QuestBottomSheetHeaderDefault, {
      quest,
      step,
      withActionSheet: true,
      location: constants2.QUESTS_BAR_MOBILE,
    }),
  };
  ({ handleTaskSelect, showMicrophone } = enrolledQuestContentProps);
  items = [application_id(View, obj4), ,];
  const obj6 = { style: tmp.contentWrapper, children: null };
  const obj2 = {
    quest,
    location: constants2.QUESTS_BAR_MOBILE,
    sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
  };
  const obj5 = { quest, step, withActionSheet: true, location: constants2.QUESTS_BAR_MOBILE };
  obj6.children = application_id(QuestBottomSheet.QuestBottomSheetContent, {
    defibrillator,
    quest,
    handleTaskSelect,
    location: constants2.QUESTS_BAR_MOBILE,
    showMicrophone,
    step,
    sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
  });
  items[1] = application_id(View, obj6);
  const obj8 = { style: tmp.footerWrapper, children: null };
  const obj9 = {
    quest,
    step,
    isDefibrilating: defibrillator.isActive,
    onBack: stepActions.onBack,
    onDefib: defibrillator.start,
    onConnectConsoleNext: stepActions.onNext,
    style: tmp.footer,
    withSafeArea: false,
    sourceQuestContent: null,
  };
  const obj7 = {
    defibrillator,
    quest,
    handleTaskSelect,
    location: constants2.QUESTS_BAR_MOBILE,
    showMicrophone,
    step,
    sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
  };
  obj9.sourceQuestContent = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
  obj8.children = application_id(QuestBottomSheetFooterDefault, obj9);
  items[2] = application_id(View, obj8);
  obj3.children = items;
  return gesture(state, obj3);
}
function JoinServerDockBody(quest) {
  quest = quest.quest;
  const setRestingQuestDockMode = noop.useContext(
    quest(17333).QuestDockExternalCoordinationContext,
  ).setRestingQuestDockMode;
  dependencyMap = quest(9953).useGetQuestImpressionId();
  const tmp3 = closure_15();
  let obj2 = { style: tmp3.headerWrapper, children: null };
  let obj3 = { quest, step: null, withActionSheet: true, location: null };
  let obj = quest(9953);
  obj3.step = quest(17359).QuestBottomSheetStep.TASK_STATUS;
  obj3.location = constants2.QUESTS_BAR_MOBILE;
  obj2.children = closure_12(setRestingQuestDockMode(17402), obj3);
  items = [closure_12(View, obj2)];
  let obj4 = { style: tmp3.footerWrapper, children: null };
  const userStatus = quest.userStatus;
  let completedAt;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  if (null != completedAt) {
    const obj5 = {
      quest,
      step: tmp(17359).QuestBottomSheetStep.TASK_STATUS,
      style: tmp3.footer,
      withSafeArea: false,
      sourceQuestContent: tmp(6179).QuestContent.QUEST_BAR_MOBILE,
    };
    let tmp6Result = closure_12(tmp8(17363), obj5);
    const tmp8Result = tmp8(17363);
  } else {
    const obj6 = { style: null, children: null };
    const items1 = [,];
    ({ footer: arr2[0], joinServerFooter: arr2[1] } = tmp3);
    obj6.style = items1;
    const obj7 = { grow: true, size: "lg", text: null, icon: null, onPress: null };
    const intl = tmp(1114).intl;
    obj7.text = intl.string(tmp(1114).t.bnuYkB);
    obj7.icon = tmp8(10877);
    obj7.onPress = function onPress() {
      const obj = captureAdUserAction;
      obj.captureAdUserAction({
        type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
        adCreativeType: AdCreativeType.AdCreativeType.QUEST,
        adCreativeId: quest.id,
        questContentCTA: AnalyticsTypes.QuestContentCTA.VIEW_REQUIREMENTS,
        surfaceId: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        impressionId: closure_2(),
      });
      const obj2 = {
        type: captureAdUserActionTypes.AdUserActionType.CLICK_INTERNAL,
        adCreativeType: AdCreativeType.AdCreativeType.QUEST,
        adCreativeId: quest.id,
        questContentCTA: AnalyticsTypes.QuestContentCTA.VIEW_REQUIREMENTS,
        surfaceId: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE,
        impressionId: closure_2(),
      };
      const obj4 = { questId: quest.id, sourceQuestContent: null };
      const obj3 = ActionSheetActionCreatorsDefault;
      obj4.sourceQuestContent = QuestTypes.QuestContent.QUEST_BAR_MOBILE;
      obj3.openLazy(asyncRequireImpl(17359, dependencyMap.paths), "QuestBottomSheet", obj4);
      setRestingQuestDockMode(constants.COLLAPSED);
    };
    obj6.children = closure_12(tmp(5845).Button, obj7);
    tmp6Result = closure_12(View, obj6);
  }
  const obj8 = { children: null };
  obj4.children = tmp6Result;
  items[1] = closure_12(View, obj4);
  obj8.children = items;
  return closure_14(closure_13, obj8);
}
const View = fn(17).View;
const QuestConstants = fn(6176);
({ QuestDockMode: closure_8, QuestsExperimentLocations: closure_9 } = QuestConstants);
const QuestDockConstants = fn(17329);
({ QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT: closure_10, QUEST_DOCK_EXPANDED_PADDING_BOTTOM } = QuestDockConstants);
({ QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL, QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP } = QuestDockConstants);
const jsxProd = fn(21);
({ jsx: closure_12, Fragment: map1, jsxs: closure_14 } = jsxProd);
const createStyles = fn(5310);
let obj = {
  wrapper: {
    flexGrow: 0,
    flexShrink: 0,
    paddingBottom: QUEST_DOCK_EXPANDED_PADDING_BOTTOM,
    paddingTop: QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP,
    paddingHorizontal: QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
  },
  headerWrapper: { marginBottom: nativeDefault.space.PX_16 },
  contentWrapper: null,
  footer: null,
  footerWrapper: null,
  joinServerFooter: null,
};
let obj3 = { marginBottom: nativeDefault.space.PX_16 };
obj.contentWrapper = { display: "flex", gap: nativeDefault.space.PX_16, flexGrow: 0, flexShrink: 0 };
let obj4 = { display: "flex", gap: nativeDefault.space.PX_16, flexGrow: 0, flexShrink: 0 };
obj.footer = { marginTop: nativeDefault.space.PX_16 };
obj.footerWrapper = {
  marginLeft: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
  marginRight: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
};
let obj5 = { marginTop: nativeDefault.space.PX_16 };
let obj6 = {
  marginLeft: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
  marginRight: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
};
obj.joinServerFooter = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_15 = createStyles.createStyles(obj);
let obj7 = { paddingHorizontal: nativeDefault.space.PX_16 };
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockEnrolledBody.tsx");

export default noop.memo(function QuestDockEnrolledBody() {
  const questDockQuest = minExpandedContentHeight(17362).useQuestDockQuest();
  let obj = minExpandedContentHeight(17362);
  const tmp = minExpandedContentHeight;
  minExpandedContentHeight = noop.useContext(
    minExpandedContentHeight(17330).QuestDockGestureContext,
  ).minExpandedContentHeight;
  items = [minExpandedContentHeight];
  const items1 = [minExpandedContentHeight];
  const callback = noop.useCallback((nativeEvent) => {
    const roundToNearestPixelResult = QuestDockUtils.roundToNearestPixel(nativeEvent.nativeEvent.layout.height);
    if (minExpandedContentHeight.get() !== roundToNearestPixelResult) {
      const result = minExpandedContentHeight.set(roundToNearestPixelResult);
    }
  }, items);
  const effect = noop.useEffect(
    () => () => {
      if (minExpandedContentHeight.get() !== closure_2_10) {
        const result = minExpandedContentHeight.set(tmp);
      }
    },
    items1,
  );
  const obj2 = { style: null, onLayout: null, children: null };
  const items2 = [closure_15().wrapper];
  const tmp4 = closure_15();
  items2[1] = { paddingBottom: Math.max(useSafeAreaInsetsDefault().bottom, QUEST_DOCK_EXPANDED_PADDING_BOTTOM) };
  obj2.style = items2;
  obj2.onLayout = callback;
  const obj3 = { paddingBottom: Math.max(useSafeAreaInsetsDefault().bottom, QUEST_DOCK_EXPANDED_PADDING_BOTTOM) };
  if (obj4.hasAchievementInPlatformTask(questDockQuest) === true) {
    const obj5 = { quest: questDockQuest };
    let tmp7Result = closure_12(JoinServerDockBody, obj5);
  } else {
    if (tmpResult.hasWatchVideoTasks(questDockQuest) === true) {
      const obj6 = { quest: questDockQuest };
      tmp7Result = closure_12(EnrolledBodyWatchTask, obj6);
    } else {
      const obj7 = { quest: questDockQuest };
      tmp7Result = closure_12(EnrolledBodyPlayStreamTask, obj7);
    }
    tmpResult = tmp(9826);
  }
  obj2.children = tmp7Result;
  return closure_12(View, obj2);
});
