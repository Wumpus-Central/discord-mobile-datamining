// discord_app/modules/quests/native/QuestDock/QuestDockEnrolledBody.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import QuestTypes from "../../QuestTypes.tsx";
import LegacyBaseButton from "../../../../../_runtime/07091_LegacyBaseButton.js";
import useStateFromSharedValueDefault from "../../../reanimated/native/useStateFromSharedValue.tsx";
import QuestDockUtils from "QuestDockUtils.tsx";
import QuestBottomSheet from "../QuestBottomSheet/QuestBottomSheet.tsx";
import QuestBottomSheetFooterDefault from "../QuestBottomSheet/QuestBottomSheetFooter.tsx";
import QuestBottomSheetHeaderDefault from "../QuestBottomSheet/QuestBottomSheetHeader.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import QuestStore from "../../QuestStore.tsx";
import QuestDockStore from "QuestDockStore.tsx";

const _modDef1661 = tmp5(1661);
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
          return { value: "JSON", done: "+95" };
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
                const obj4 = { questId: tmp2.id, sourceQuestContent: quest(6176).QuestContent.QUEST_BAR_MOBILE };
                v1 = 1;
                c2 = 1;
                const obj5 = { value: setRestingQuestDockMode(17579)(obj4), done: false };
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
    quest(17546).QuestDockExternalCoordinationContext,
  ).setRestingQuestDockMode;
  const tmp3 = closure_15();
  const isQuestDockExpanded = quest(17539).useIsQuestDockExpanded();
  const obj = quest(17539);
  items = [setRestingQuestDockMode, quest.id];
  ({ left, right } = setRestingQuestDockMode(1636)());
  const callback = noop.useCallback(() => {
    setRestingQuestDockMode(constants.COLLAPSED, quest.id);
  }, items);
  const userStatus = quest.userStatus;
  let completedAt;
  if (userStatus != null) {
    completedAt = userStatus.completedAt;
  }
  if (null == completedAt) {
    const obj2 = { style: tmp3.footerWrapper, children: null };
    const obj3 = { quest, width: null, questContent: null, sourceQuestContent: null, onNavigateAway: null };
    const tmp5Result = tmp5(17574);
    obj3.width = tmp(17541).getQuestDockExpandedWidth(
      setRestingQuestDockMode(8995)(noop.useContext(quest(17543).QuestDockGestureContext).windowDimensions).width,
      left,
      right,
    );
    obj3.questContent = tmp(6176).QuestContent.QUEST_BAR_MOBILE;
    obj3.sourceQuestContent = tmp(6176).QuestContent.QUEST_BAR_MOBILE;
    obj3.onNavigateAway = callback;
    const _HermesInternal = HermesInternal;
    obj2.children = closure_12(tmp5Result, obj3, "" + quest.id + ":" + isQuestDockExpanded);
    let tmp13 = closure_12(View, obj2);
    const tmpResult = tmp(17541);
  } else {
    const obj4 = { children: null };
    const obj5 = { style: tmp3.headerWrapper, children: null };
    const obj6 = {
      quest,
      step: tmp(17572).QuestBottomSheetStep.TASK_STATUS,
      withActionSheet: true,
      location: constants2.QUESTS_BAR_MOBILE,
      onNavigateAway: callback,
    };
    obj5.children = closure_12(tmp5(17616), obj6);
    const items1 = [closure_12(View, obj5)];
    const obj7 = { style: tmp3.footerWrapper, children: null };
    const obj8 = { quest, step: null, style: null, withSafeArea: false, sourceQuestContent: null };
    const tmp5Result3 = tmp5(17616);
    obj8.step = tmp(17572).QuestBottomSheetStep.TASK_STATUS;
    obj8.style = tmp3.footer;
    obj8.sourceQuestContent = tmp(6176).QuestContent.QUEST_BAR_MOBILE;
    obj7.children = closure_12(tmp5(17577), obj8);
    items1[1] = closure_12(View, obj7);
    obj4.children = items1;
    tmp13 = closure_14(closure_13, obj4);
    const tmp5Result4 = tmp5(17577);
  }
  return tmp13;
}
function JoinServerDockScrollView(children) {
  _require = undefined;
  dependencyMap = undefined;
  let ref;
  const context = noop.useContext(require("QuestDockGestureContext").QuestDockGestureContext);
  const contentScrollOffset = context.contentScrollOffset;
  _require = contentScrollOffset;
  const panGestureRef = context.panGestureRef;
  importDefault = panGestureRef;
  ({ windowDimensions, minExpandedContentHeight } = context);
  const tmp = closure_15();
  const tmp6 = useStateFromSharedValueDefault(minExpandedContentHeight);
  const isQuestDockExpanded = require("QuestDockHooks").useIsQuestDockExpanded();
  const diff = useStateFromSharedValueDefault(windowDimensions).height - useSafeAreaInsetsDefault().top;
  let tmp9 = isQuestDockExpanded;
  if (isQuestDockExpanded) {
    tmp9 = tmp6 > diff;
  }
  dependencyMap = tmp9;
  ref = noop.useRef(null);
  items = [panGestureRef, tmp9];
  const items1 = [contentScrollOffset, tmp9];
  const memo = noop.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const NativeResult = Gesture.Native();
    return Gesture.Native().enabled(closure_2).requireExternalGestureToFail(c1);
  }, items);
  const effect = noop.useEffect(() => {
    let num = null;
    if (closure_2) {
      num = 0;
    }
    const result = _undefined.set(num);
    if (!closure_2) {
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0, animated: false });
      }
    }
    return () => _undefined.set(null);
  }, items1);
  const obj2 = require("QuestDockHooks");
  const items2 = [closure_19, tmp9, contentScrollOffset];
  _require = undefined;
  importDefault = undefined;
  [tmp13, tmp14, tmp15] = items2;
  class QuestDockEnrolledBodyTsx1 {
    constructor(arg0) {
      if (closure_0) {
        tmp = children;
        tmp2 = closure_1;
        tmp3 = globalThis;
        _Math = Math;
        num = 0;
        result = closure_1.set(Math.max(0, children.contentOffset.y));
      }
      return;
    }
  }
  const items3 = [tmp14, tmp15];
  QuestDockEnrolledBodyTsx1.__closure = items3;
  QuestDockEnrolledBodyTsx1.__workletHash = 13780117457877;
  QuestDockEnrolledBodyTsx1.__initData = tmp13;
  const tmp2Result = require("../../../../../_runtime/metro/01661__.js");
  const obj3 = { gesture: memo, children: null };
  const obj4 = {
    ref,
    pointerEvents: null,
    style: null,
    scrollEnabled: null,
    disableScrollViewPanResponder: null,
    bounces: false,
    automaticallyAdjustContentInsets: false,
    contentInsetAdjustmentBehavior: "never",
    overScrollMode: "never",
    showsVerticalScrollIndicator: false,
    showsHorizontalScrollIndicator: false,
    scrollEventThrottle: 16,
    onScroll: null,
    children: null,
  };
  let str = "none";
  if (isQuestDockExpanded) {
    str = "auto";
  }
  obj4.pointerEvents = str;
  const items4 = [tmp.scroller, { maxHeight: diff }];
  obj4.style = items4;
  obj4.scrollEnabled = tmp9;
  obj4.disableScrollViewPanResponder = !tmp9;
  obj4.onScroll = require("../../../../../_runtime/metro/01661__.js").useAnimatedScrollHandler(
    QuestDockEnrolledBodyTsx1,
  );
  obj4.children = children.children;
  obj3.children = closure_12(_modDef1661.ScrollView, obj4);
  return closure_12(require("LegacyBaseButton").GestureDetector, obj3);
}
const View = fn(17).View;
const QuestConstants = fn(6173);
({ QuestDockMode: closure_8, QuestsExperimentLocations: closure_9 } = QuestConstants);
const QuestDockConstants = fn(17542);
({ QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT: closure_10, QUEST_DOCK_EXPANDED_PADDING_BOTTOM } = QuestDockConstants);
({ QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL, QUEST_DOCK_EXPANDED_ENROLLED_PADDING_TOP } = QuestDockConstants);
const jsxProd = fn(21);
({ jsx: closure_12, Fragment: map1, jsxs: closure_14 } = jsxProd);
const createStyles = fn(5299);
let obj = {
  scroller: { flexGrow: 0 },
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
};
let obj3 = { marginBottom: nativeDefault.space.PX_16 };
obj.contentWrapper = { display: "flex", gap: nativeDefault.space.PX_16, flexGrow: 0, flexShrink: 0 };
let obj4 = { display: "flex", gap: nativeDefault.space.PX_16, flexGrow: 0, flexShrink: 0 };
obj.footer = { marginTop: nativeDefault.space.PX_16 };
obj.footerWrapper = {
  marginLeft: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
  marginRight: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
};
let closure_15 = createStyles.createStyles(obj);
let closure_19 = {
  code: "(function QuestDockEnrolledBodyTsx1(event){let[scrollEnabled,contentScrollOffset]=this.__closure;if(scrollEnabled)contentScrollOffset.set(Math.max(0,event.contentOffset.y));})",
};
let obj5 = { marginTop: nativeDefault.space.PX_16 };
let obj6 = {
  marginLeft: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
  marginRight: -1 * QUEST_DOCK_EXPANDED_PADDING_HORIZONTAL,
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockEnrolledBody.tsx");

export default noop.memo(function QuestDockEnrolledBody() {
  const questDockQuest = minExpandedContentHeight(17576).useQuestDockQuest();
  let obj = minExpandedContentHeight(17576);
  minExpandedContentHeight = noop.useContext(
    minExpandedContentHeight(17543).QuestDockGestureContext,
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
  const tmp7Result3 = closure_12(View, obj2);
  obj4 = minExpandedContentHeight(9826);
  let tmp7Result4 = tmp7Result3;
  if (tmpResult2.hasAchievementInPlatformTask(questDockQuest)) {
    const userStatus = questDockQuest.userStatus;
    let completedAt;
    if (userStatus != null) {
      completedAt = userStatus.completedAt;
    }
    tmp7Result4 = tmp7Result3;
    if (null == completedAt) {
      const obj8 = { children: tmp7Result3 };
      tmp7Result4 = closure_12(JoinServerDockScrollView, obj8, questDockQuest.id);
    }
  }
  return tmp7Result4;
});
