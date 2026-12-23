// discord_app/modules/quests/native/QuestDock/QuestDockDragHandle.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import ActionSheetHeaderBar from "../../../../design/components/Sheet/native/ActionSheetHeaderBar.native.tsx";
import QuestDockUtils from "QuestDockUtils.tsx";
import QuestDockGestureContext from "QuestDockGestureContext.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const _modDef1662 = _mod1662;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet, View: closure_4 } = get_ActivityIndicator);
let closure_5 = fn(17665).QUEST_DOCK_MODE_CHANGE_PHYSICS;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
({ CLOSED: closure_8, SOFT_DISMISSED: closure_9 } = fn(6269).QuestDockMode);
const createStyles = fn(5396);
let obj = { dragHandleWrapper: null, dragHandle: null, dragHandleOverlay: null };
let obj3 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3.bottom = undefined;
obj3.zIndex = 4;
obj.dragHandleWrapper = obj3;
obj.dragHandle = { alignSelf: "center", width: nativeDefault.modules.mobile.SHEET_HANDLE_WIDTH };
let obj5 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj5.bottom = undefined;
obj.dragHandleOverlay = obj5;
let closure_10 = createStyles.createStyles(obj);
let closure_11 = {
  code: "(function QuestDockDragHandleTsx1(){let[activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED]=this.__closure;return{transform:[{translateY:activeQuestDockMode.get()!==QUEST_DOCK_MODE_CLOSED&&activeQuestDockMode.get()!==QUEST_DOCK_MODE_SOFT_DISMISSED?-4:0}]};})",
};
let closure_12 = {
  code: "(function QuestDockDragHandleTsx2(){let[withSpring,isDefaultVariant,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_CHANGE_PHYSICS]=this.__closure;return{opacity:withSpring(isDefaultVariant||activeQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED||activeQuestDockMode.get()===QUEST_DOCK_MODE_SOFT_DISMISSED?1:0,QUEST_DOCK_MODE_CHANGE_PHYSICS)};})",
};
let closure_13 = {
  code: "(function QuestDockDragHandleTsx3(){let[withSpring,isDefaultVariant,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_CHANGE_PHYSICS]=this.__closure;return{opacity:withSpring(!isDefaultVariant&&activeQuestDockMode.get()!==QUEST_DOCK_MODE_CLOSED&&activeQuestDockMode.get()!==QUEST_DOCK_MODE_SOFT_DISMISSED?0.5:0,QUEST_DOCK_MODE_CHANGE_PHYSICS)};})",
};
let obj4 = { alignSelf: "center", width: nativeDefault.modules.mobile.SHEET_HANDLE_WIDTH };
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockDragHandle.tsx");

export default noop.memo(function QuestDockDragHandle(arg0) {
  ({ isExpanded, variant } = arg0);
  const tmp = closure_10();
  const activeQuestDockMode = noop.useContext(QuestDockGestureContext.QuestDockGestureContext).activeQuestDockMode;
  items = [closure_11, activeQuestDockMode, React5, React6];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp6, tmp7, tmp8, tmp9] = items;
  class QuestDockDragHandleTsx1 {
    constructor() {
      obj = closure_0;
      num = 0;
      if (closure_0.get() !== closure_1) {
        tmp = closure_2;
        num = 0;
        if (obj.get() !== closure_2) {
          num = -4;
        }
      }
      obj1 = { transform: null };
      items = [];
      items[0] = { translateY: num };
      obj1.transform = items;
      return obj1;
    }
  }
  const items1 = [tmp7, tmp8, tmp9];
  QuestDockDragHandleTsx1.__closure = items1;
  QuestDockDragHandleTsx1.__workletHash = 14362635764116;
  QuestDockDragHandleTsx1.__initData = tmp6;
  const animatedStyle = _mod1662.useAnimatedStyle(QuestDockDragHandleTsx1);
  const items2 = [
    closure_12,
    spring_spring.withSpring,
    "default" === variant,
    activeQuestDockMode,
    React5,
    React6,
    closure_5,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
  class QuestDockDragHandleTsx2 {
    constructor() {
      if (!closure_1) {
        obj = closure_2;
        tmp2 = closure_3;
        if (closure_2.get() !== closure_3) {
          tmp3 = closure_4;
          num = 0;
        }
        obj1 = { opacity: null };
        tmp4 = closure_5;
        obj1.opacity = tmp(num, closure_5);
        return obj1;
      }
      num = 1;
      return;
    }
  }
  const items3 = [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19];
  QuestDockDragHandleTsx2.__closure = items3;
  QuestDockDragHandleTsx2.__workletHash = 6741698403758;
  QuestDockDragHandleTsx2.__initData = tmp13;
  const animatedStyle1 = _mod1662.useAnimatedStyle(QuestDockDragHandleTsx2);
  const tmp2Result = _mod1662;
  const items4 = [
    closure_13,
    spring_spring.withSpring,
    "default" === variant,
    activeQuestDockMode,
    React5,
    React6,
    closure_5,
  ];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27] = items4;
  class QuestDockDragHandleTsx3 {
    constructor() {
      if (!closure_1) {
        obj = closure_2;
        tmp2 = closure_3;
        if (closure_2.get() !== closure_3) {
          tmp3 = closure_4;
          num = 0.5;
        }
        obj1 = { opacity: null };
        tmp4 = closure_5;
        obj1.opacity = tmp(num, closure_5);
        return obj1;
      }
      num = 0;
      return;
    }
  }
  const items5 = [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27];
  QuestDockDragHandleTsx3.__closure = items5;
  QuestDockDragHandleTsx3.__workletHash = 7135901314132;
  QuestDockDragHandleTsx3.__initData = tmp21;
  let obj2 = { style: tmp.dragHandleWrapper, children: null };
  const animatedStyle2 = _mod1662.useAnimatedStyle(QuestDockDragHandleTsx3);
  const obj3 = { style: null, layout: QuestDockUtils.dimensionsLayoutTransition, children: null };
  const items6 = [tmp.dragHandle, animatedStyle];
  obj3.style = items6;
  const obj4 = { style: null, children: null };
  const items7 = [tmp.dragHandleOverlay, animatedStyle2];
  obj4.style = items7;
  const intl = util.intl;
  const string = intl.string;
  const t = util.t;
  if (isExpanded) {
    let stringResult = string(t["GQ+4bk"]);
  } else {
    stringResult = string(t.Yplnt6);
  }
  obj4.children = timestampProducer(ActionSheetHeaderBar.ActionSheetHeaderBar, {
    variant: "overlay",
    accessibilityLabel: stringResult,
  });
  const items8 = [timestampProducer(_modDef1662.View, obj4)];
  const obj5 = {
    style: null,
    pointerEvents: "none",
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: timestampProducer(ActionSheetHeaderBar.ActionSheetHeaderBar, { variant: "default" }),
  };
  const items9 = [tmp.dragHandleOverlay, animatedStyle1];
  obj5.style = items9;
  items8[1] = timestampProducer(_modDef1662.View, obj5);
  obj3.children = items8;
  obj2.children = metroImportDefault(_modDef1662.View, obj3);
  return timestampProducer(React4, obj2);
});
