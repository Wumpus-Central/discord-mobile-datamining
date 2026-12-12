// discord_app/modules/user_profile/native/UserProfileWidgetReorderList.tsx
import _mod1659 from "../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../_runtime/metro/01712__.js";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../design/animation/reanimated/timing/timingPresets.tsx";
import LegacyBaseButton from "../../../../_runtime/07024_LegacyBaseButton.js";
import useStableCallbackDefault from "../../../hooks/useStableCallback.tsx";
import useReorderAutoScroll from "useReorderAutoScroll.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1659 = _mod1659;
const useReorderAutoScrollDefault = useReorderAutoScroll;

require = fn;
const View = fn(17).View;
let jsx = fn(21).jsx;
const createStyles = fn(5244);
let closure_6 = createStyles.createStyles({
  list: { position: "relative", width: "100%" },
  item: { position: "absolute", top: 0, width: "100%" },
});
let items = [
  {
    code: "(function getItemTop_UserProfileWidgetReorderListTsx1(order,heights,gap,index){let top=0;for(let i=0;i<index;i++){var _heights$order$i;top+=((_heights$order$i=heights[order[i]])!==null&&_heights$order$i!==void 0?_heights$order$i:0)+gap;}return top;})",
  },
];
[tmp2] = items;
function getItemTop(arg0, arg1, arg2, arg3) {
  let num = 0;
  let num2 = 0;
  let num3 = 0;
  if (0 < arg3) {
    do {
      let num4 = arg1[arg0[num]];
      if (num4 == null) {
        num4 = 0;
      }
      num2 = num2 + (num4 + arg2);
      num = num + 1;
      num3 = num2;
    } while (num < arg3);
  }
  return num3;
}
getItemTop.__workletHash = 6456417343925;
getItemTop.__initData = tmp2;
let items1 = [
  {
    code: "(function getListHeight_UserProfileWidgetReorderListTsx2(order,heights,gap){let[getItemTop]=this.__closure;return order.length>0?getItemTop(order,heights,gap,order.length)-gap:0;})",
  },
  getItemTop,
];
let closure_129_0;
[tmp3, tmp4] = items1;
function getListHeight(arg0, arg1, arg2) {
  let num = 0;
  if (arg0.length > 0) {
    num = require(arg0, arg1, arg2, arg0.length) - arg2;
  }
  return num;
}
let items2 = [tmp4];
getListHeight.__closure = items2;
getListHeight.__workletHash = 9401185271471;
getListHeight.__initData = tmp3;
let closure_9 = {
  code: "(function UserProfileWidgetReorderListTsx3(){let[orderShared,id,getItemTop,heights,gap]=this.__closure;const order=orderShared.get();const slot=order.indexOf(id);if(slot<0){return null;}return{top:getItemTop(order,heights.get(),gap,slot),slot:slot};})",
};
let closure_10 = {
  code: "(function UserProfileWidgetReorderListTsx4(target,previousTarget){let[isThisItemDragging,positionY,withTiming,timingStandard]=this.__closure;if(target==null||isThisItemDragging.get()){return;}if(previousTarget==null){positionY.set(target.top);return;}if(target.top===previousTarget.top){return;}positionY.set(previousTarget.slot===target.slot?target.top:withTiming(target.top,timingStandard));})",
};
let closure_11 = {
  code: "(function UserProfileWidgetReorderListTsx5(){let[orderShared,id,heights,positionY,gap,moveItem,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;var _itemHeights$id;const order=orderShared.get();const from=order.indexOf(id);if(from<0){return;}const itemHeights=heights.get();const top=positionY.get();const bottom=top+((_itemHeights$id=itemHeights[id])!==null&&_itemHeights$id!==void 0?_itemHeights$id:0);let to=0;let otherTop=0;for(let i=0;i<order.length;i++){var _itemHeights$order$i;const otherHeight=(_itemHeights$order$i=itemHeights[order[i]])!==null&&_itemHeights$order$i!==void 0?_itemHeights$order$i:0;if(i!==from){const otherCenter=otherTop+otherHeight/2;if(i<from?top>otherCenter:bottom>otherCenter){to++;}}otherTop+=otherHeight+gap;}const next=moveItem(order,from,to);if(next!==order){orderShared.set(next);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_MOVE);}})",
};
let closure_12 = {
  code: "(function UserProfileWidgetReorderListTsx6(){let[scrollOffset]=this.__closure;return scrollOffset.get();})",
};
let closure_13 = {
  code: "(function UserProfileWidgetReorderListTsx7(offset,previousOffset){let[isThisItemDragging,positionY,reslot]=this.__closure;if(previousOffset==null||!isThisItemDragging.get()){return;}positionY.set(positionY.get()+(offset-previousOffset));reslot();})",
};
let closure_14 = {
  code: "(function handleStart_UserProfileWidgetReorderListTsx8(source){let[isAnyDragActive,isThisItemDragging,activeGesture,dragStartIndex,orderShared,id,measure,scrollRef,dragViewport,scale,withTiming,DRAG_SCALE,timingStandard,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;if(isAnyDragActive.get()){return;}isAnyDragActive.set(true);isThisItemDragging.set(true);activeGesture.set(source);dragStartIndex.set(orderShared.get().indexOf(id));const viewport=measure(scrollRef);dragViewport.set(viewport==null?null:{pageY:viewport.pageY,height:viewport.height});scale.set(withTiming(DRAG_SCALE,timingStandard));scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_START);})",
};
let closure_15 = {
  code: "(function handleChange_UserProfileWidgetReorderListTsx9(source,event){let[activeGesture,positionY,reslot,autoScrollSpeed,getAutoScrollSpeed,dragViewport]=this.__closure;if(activeGesture.get()!==source){return;}positionY.set(positionY.get()+event.changeY);reslot();autoScrollSpeed.set(getAutoScrollSpeed(event.absoluteY,dragViewport.get()));})",
};
let closure_16 = {
  code: "(function UserProfileWidgetReorderListTsx10(){let[isDropping]=this.__closure;isDropping.set(false);})",
};
let closure_17 = {
  code: "(function handleFinalize_UserProfileWidgetReorderListTsx11(source){let[activeGesture,autoScrollSpeed,dragViewport,orderShared,id,isDropping,positionY,withTiming,getItemTop,heights,gap,timingStandard,_worklet_4663167795903_init_data,scale,isThisItemDragging,isAnyDragActive,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes,dragStartIndex,onMove]=this.__closure;if(activeGesture.get()!==source){return;}activeGesture.set(null);autoScrollSpeed.set(0);dragViewport.set(null);const order=orderShared.get();const slot=order.indexOf(id);if(slot>=0){isDropping.set(true);positionY.set(withTiming(getItemTop(order,heights.get(),gap,slot),timingStandard,undefined,function handleFinalize_UserProfileWidgetReorderListTsx11([_worklet_4663167795903_init_data,isDropping]){const UserProfileWidgetReorderListTsx10=function(){isDropping.set(false);};UserProfileWidgetReorderListTsx10.__closure=[isDropping];UserProfileWidgetReorderListTsx10.__workletHash=4663167795903;UserProfileWidgetReorderListTsx10.__initData=_worklet_4663167795903_init_data;return UserProfileWidgetReorderListTsx10;}([_worklet_4663167795903_init_data,isDropping])));}scale.set(withTiming(1,timingStandard));isThisItemDragging.set(false);isAnyDragActive.set(false);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_END);const from=dragStartIndex.get();if(slot>=0&&from>=0&&slot!==from){scheduleOnRN(onMove,from,slot);}})",
};
let closure_18 = { code: "(function UserProfileWidgetReorderListTsx12(_event,manager){manager.activate();})" };
let closure_19 = {
  code: "(function UserProfileWidgetReorderListTsx13(){let[handleStart]=this.__closure;handleStart('handle');})",
};
let closure_20 = {
  code: "(function UserProfileWidgetReorderListTsx14(event){let[handleChange]=this.__closure;handleChange('handle',event);})",
};
let closure_21 = {
  code: "(function UserProfileWidgetReorderListTsx15(){let[handleFinalize]=this.__closure;handleFinalize('handle');})",
};
let closure_22 = {
  code: "(function UserProfileWidgetReorderListTsx16(){let[handleStart]=this.__closure;handleStart('card');})",
};
let closure_23 = {
  code: "(function UserProfileWidgetReorderListTsx17(event){let[handleChange]=this.__closure;handleChange('card',event);})",
};
let closure_24 = {
  code: "(function UserProfileWidgetReorderListTsx18(){let[handleFinalize]=this.__closure;handleFinalize('card');})",
};
let closure_25 = {
  code: "(function UserProfileWidgetReorderListTsx19(){let[isThisItemDragging,isDropping,positionY,scale]=this.__closure;return{zIndex:isThisItemDragging.get()||isDropping.get()?10:0,transform:[{translateY:positionY.get()},{scale:scale.get()}]};})",
};
let closure_26 = {
  code: "(function UserProfileWidgetReorderListTsx20(current){let[id,height]=this.__closure;if(current[id]===height){return current;}return{...current,[id]:height};})",
};
let closure_27 = noop.memo(function ReorderableListItem(id) {
  id = id.id;
  _require = id;
  ({ index, gap } = id);
  const orderShared = id.orderShared;
  const heights = id.heights;
  noop = heights;
  const isAnyDragActive = id.isAnyDragActive;
  const scrollRef = id.scrollRef;
  jsx = scrollRef;
  const autoScrollSpeed = id.autoScrollSpeed;
  c6 = autoScrollSpeed;
  const onMove = id.onMove;
  c7 = onMove;
  let getMovedAnnouncement = id.getMovedAnnouncement;
  let callback;
  ({ count, scrollOffset, renderItem } = id);
  let tmp = c6();
  const sharedValue = require("../../../../_runtime/metro/01659__.js").useSharedValue(false);
  let obj = require("../../../../_runtime/metro/01659__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01659__.js").useSharedValue(null);
  let obj2 = require("../../../../_runtime/metro/01659__.js");
  const sharedValue2 = require("../../../../_runtime/metro/01659__.js").useSharedValue(index);
  let obj3 = require("../../../../_runtime/metro/01659__.js");
  const sharedValue3 = require("../../../../_runtime/metro/01659__.js").useSharedValue(0);
  const obj4 = require("../../../../_runtime/metro/01659__.js");
  const sharedValue4 = require("../../../../_runtime/metro/01659__.js").useSharedValue(1);
  const obj5 = require("../../../../_runtime/metro/01659__.js");
  const sharedValue5 = require("../../../../_runtime/metro/01659__.js").useSharedValue(false);
  const obj6 = require("../../../../_runtime/metro/01659__.js");
  const sharedValue6 = require("../../../../_runtime/metro/01659__.js").useSharedValue(null);
  closure_16 = noop.useRef(undefined);
  const obj7 = require("../../../../_runtime/metro/01659__.js");
  items = [sharedValue, orderShared, id, c7, heights, gap];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items;
  class UserProfileWidgetReorderListTsx3 {
    constructor() {
      value = closure_0.get();
      index = value.indexOf(closure_1);
      tmp2 = null;
      if (index >= 0) {
        obj = { top: null, slot: null };
        tmp3 = closure_2;
        tmp4 = closure_3;
        tmp5 = closure_4;
        tmp6 = value;
        tmp7 = index;
        obj.top = closure_2(value, closure_3.get(), closure_4, index);
        obj.slot = index;
        tmp2 = obj;
      }
      return tmp2;
    }
  }
  let items1 = [tmp12, tmp13, tmp14, tmp15, tmp16];
  UserProfileWidgetReorderListTsx3.__closure = items1;
  UserProfileWidgetReorderListTsx3.__workletHash = 16491116901511;
  UserProfileWidgetReorderListTsx3.__initData = tmp11;
  let items2 = [
    sharedValue1,
    sharedValue,
    sharedValue3,
    require("timing/timing").withTiming,
    require("timingPresets").timingStandard,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp17, tmp18, tmp19, tmp20, tmp21] = items2;
  class UserProfileWidgetReorderListTsx4 {
    constructor(arg0, arg1) {
      value = null == id;
      if (!value) {
        tmp2 = closure_0;
        value = closure_0.get();
      }
      if (!value) {
        tmp3 = arg1;
        if (null != arg1) {
          if (id.top !== arg1.top) {
            tmp6 = closure_1;
            if (arg1.slot === id.slot) {
              top = id.top;
            } else {
              tmp7 = closure_2;
              tmp8 = closure_3;
              top = closure_2(id.top, closure_3);
            }
            result = closure_1.set(top);
          }
        } else {
          tmp4 = closure_1;
          result1 = closure_1.set(id.top);
        }
      }
      return;
    }
  }
  let items3 = [tmp18, tmp19, tmp20, tmp21];
  UserProfileWidgetReorderListTsx4.__closure = items3;
  UserProfileWidgetReorderListTsx4.__workletHash = 2605925893373;
  UserProfileWidgetReorderListTsx4.__initData = tmp17;
  const animatedReaction = require("../../../../_runtime/metro/01659__.js").useAnimatedReaction(
    UserProfileWidgetReorderListTsx3,
    UserProfileWidgetReorderListTsx4,
  );
  let items4 = [
    sharedValue2,
    orderShared,
    id,
    heights,
    sharedValue3,
    gap,
    require("useReorderAutoScroll").moveItem,
    require("../../../../_runtime/metro/01712__.js").scheduleOnRN,
    require("HapticUtils").triggerHapticFeedback,
    require("HapticUtils").HapticFeedbackTypes,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  jsx = undefined;
  c6 = undefined;
  c7 = undefined;
  getMovedAnnouncement = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items4;
  class UserProfileWidgetReorderListTsx5 {
    constructor() {
      value = closure_0.get();
      tmp = closure_1;
      index = value.indexOf(closure_1);
      if (index >= 0) {
        tmp18 = closure_2;
        value1 = closure_2.get();
        tmp20 = closure_3;
        value2 = closure_3.get();
        num = value1[tmp];
        tmp22 = null;
        if (num == null) {
          num = 0;
        }
        num2 = 1;
        num3 = 2;
        num4 = 0;
        num5 = 0;
        num6 = 0;
        num7 = 0;
        if (0 < value.length) {
          do {
            num8 = value1[value[num4]];
            tmp4 = num4;
            tmp5 = num5;
            tmp6 = num6;
            if (num8 == null) {
              num8 = 0;
            }
            sum1 = num6;
            if (num4 !== index) {
              sum = num5 + num8 / 2;
              sum1 = num6;
              if (num4 < index ? value2 > sum : tmp3 > sum) {
                sum1 = num6 + 1;
              }
            }
            tmp9 = closure_4;
            num5 = num5 + (num8 + closure_4);
            num4 = num4 + 1;
            num6 = sum1;
            num7 = sum1;
          } while (num4 < value.length);
        }
        tmp10 = closure_5;
        tmp11 = closure_5(value, index, num7);
        if (tmp11 !== value) {
          tmp12 = closure_0;
          result = closure_0.set(tmp11);
          tmp14 = closure_6;
          tmp15 = closure_7;
          tmp16 = closure_8;
          tmp17 = closure_6(closure_7, closure_8.DRAG_AND_DROP_MOVE);
        }
      }
      return;
    }
  }
  let items5 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
  UserProfileWidgetReorderListTsx5.__closure = items5;
  UserProfileWidgetReorderListTsx5.__workletHash = 4163924591546;
  UserProfileWidgetReorderListTsx5.__initData = tmp23;
  let items6 = [id, gap, orderShared, heights, sharedValue3];
  callback = obj8.useCallback(UserProfileWidgetReorderListTsx5, items6);
  const obj9 = require("../../../../_runtime/metro/01659__.js");
  let items7 = [sharedValue3, scrollOffset];
  _require = undefined;
  [tmp34, tmp35] = items7;
  class UserProfileWidgetReorderListTsx6 {
    constructor() {
      return closure_0.get();
    }
  }
  let items8 = [tmp35];
  UserProfileWidgetReorderListTsx6.__closure = items8;
  UserProfileWidgetReorderListTsx6.__workletHash = 2725363811115;
  UserProfileWidgetReorderListTsx6.__initData = tmp34;
  let items9 = [sharedValue4, sharedValue, sharedValue3, callback];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp36, tmp37, tmp38, tmp39] = items9;
  class UserProfileWidgetReorderListTsx7 {
    constructor(arg0, arg1) {
      value = null != arg1;
      if (value) {
        tmp2 = closure_0;
        value = closure_0.get();
      }
      if (value) {
        tmp3 = id;
        tmp4 = closure_1;
        result = closure_1.set(closure_1.get() + (id - arg1));
        tmp6 = closure_2;
        tmp7 = closure_2();
      }
      return;
    }
  }
  let items10 = [tmp37, tmp38, tmp39];
  UserProfileWidgetReorderListTsx7.__closure = items10;
  UserProfileWidgetReorderListTsx7.__workletHash = 5946381343386;
  UserProfileWidgetReorderListTsx7.__initData = tmp36;
  const animatedReaction1 = require("../../../../_runtime/metro/01659__.js").useAnimatedReaction(
    UserProfileWidgetReorderListTsx6,
    UserProfileWidgetReorderListTsx7,
  );
  let items11 = [
    id,
    gap,
    callback,
    scrollRef,
    sharedValue1,
    sharedValue2,
    autoScrollSpeed,
    orderShared,
    heights,
    isAnyDragActive,
    sharedValue,
    sharedValue6,
    onMove,
    sharedValue5,
    sharedValue3,
    sharedValue4,
  ];
  const memo = obj8.useMemo(() => {
    items = [
      _undefined13,
      c4,
      sharedValue,
      sharedValue6,
      sharedValue2,
      c2,
      c0,
      _mod1659.measure,
      c5,
      sharedValue1,
      sharedValue4,
      timing_timing.withTiming,
      1.03,
      timingPresets.timingStandard,
      _mod1712.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      HapticUtils.HapticFeedbackTypes,
    ];
    c6 = undefined;
    c7 = undefined;
    [
      tmp11,
      tmp12,
      tmp13,
      tmp14,
      tmp15,
      tmp16,
      tmp17,
      tmp18,
      tmp19,
      tmp20,
      tmp21,
      tmp22,
      tmp23,
      tmp24,
      tmp25,
      tmp26,
      tmp27,
    ] = items;
    function handleStart(arg0) {
      if (!_undefined.get()) {
        const result = _undefined.set(true);
        const result1 = _undefined2.set(true);
        const result2 = _undefined3.set(arg0);
        value = _undefined5.get();
        const result3 = _undefined4.set(value.indexOf(c5));
        const tmp13 = _undefined7(c7);
        let tmp15 = null;
        if (null != tmp13) {
          ({ pageY: obj2.pageY, height: obj2.height } = tmp13);
          tmp15 = { pageY: null, height: null };
          const obj3 = { pageY: null, height: null };
        }
        const result4 = _undefined9.set(tmp15);
        const result5 = _undefined10.set(_undefined11(c11, c12));
        _undefined12(c14, _undefined14.DRAG_AND_DROP_START);
      }
    }
    let items1 = [
      tmp12,
      tmp13,
      tmp14,
      tmp15,
      tmp16,
      tmp17,
      tmp18,
      tmp19,
      tmp20,
      tmp21,
      tmp22,
      tmp23,
      tmp24,
      tmp25,
      tmp26,
      tmp27,
    ];
    handleStart.__closure = items1;
    handleStart.__workletHash = 7662574989552;
    handleStart.__initData = tmp11;
    const items2 = [
      _undefined14,
      sharedValue6,
      sharedValue3,
      callback,
      c6,
      useReorderAutoScroll.getAutoScrollSpeed,
      sharedValue1,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items2;
    function handleChange(arg0, changeY) {
      if (_undefined.get() === arg0) {
        const result = _undefined2.set(_undefined2.get() + changeY.changeY);
        _undefined3();
        const result1 = _undefined4.set(_undefined5(changeY.absoluteY, _undefined6.get()));
      }
    }
    const items3 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
    handleChange.__closure = items3;
    handleChange.__workletHash = 3076468378271;
    handleChange.__initData = tmp30;
    const items4 = [
      closure_17,
      sharedValue6,
      c6,
      sharedValue1,
      c2,
      c0,
      sharedValue5,
      sharedValue3,
      timing_timing.withTiming,
      getItemTop,
      c3,
      c1,
      timingPresets.timingStandard,
      _undefined15,
      sharedValue4,
      sharedValue,
      c4,
      _mod1712.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      HapticUtils.HapticFeedbackTypes,
      sharedValue2,
      c7,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    c9 = undefined;
    c10 = undefined;
    c11 = undefined;
    c12 = undefined;
    c13 = undefined;
    c14 = undefined;
    c15 = undefined;
    c16 = undefined;
    c17 = undefined;
    c18 = undefined;
    c19 = undefined;
    c20 = undefined;
    [
      tmp37,
      tmp38,
      tmp39,
      tmp40,
      tmp41,
      tmp42,
      tmp43,
      tmp44,
      tmp45,
      tmp46,
      tmp47,
      tmp48,
      tmp49,
      tmp50,
      tmp51,
      tmp52,
      tmp53,
      tmp54,
      tmp55,
      tmp56,
      tmp57,
      tmp58,
    ] = items4;
    function handleFinalize(arg0) {
      if (_undefined.get() === arg0) {
        let result = obj.set(null);
        const result1 = _undefined2.set(0);
        const result2 = _undefined3.set(null);
        value = _undefined4.get();
        const index = value.indexOf(c4);
        if (index >= 0) {
          const result3 = _undefined6.set(true);
          const tmp41 = _undefined9(value, _undefined10.get(), c10, index);
          items = [c12, _undefined6];
          _undefined = undefined;
          [tmp, tmp2] = items;
          class UserProfileWidgetReorderListTsx10 {
            constructor() {
              result = closure_0.set(false);
              return;
            }
          }
          const items1 = [tmp2];
          UserProfileWidgetReorderListTsx10.__closure = items1;
          UserProfileWidgetReorderListTsx10.__workletHash = 4663167795903;
          UserProfileWidgetReorderListTsx10.__initData = tmp;
          const result4 = _undefined7.set(_undefined8(tmp41, c11, undefined, UserProfileWidgetReorderListTsx10));
        }
        const result5 = _undefined12.set(_undefined8(1, c11));
        const result6 = _undefined13.set(false);
        const result7 = _undefined14.set(false);
        _undefined15(c17, _undefined16.DRAG_AND_DROP_END);
        const value2 = _undefined17.get();
        if (tmp20) {
          _undefined15(c20, value2, index);
        }
        tmp20 = index >= 0 && value2 >= 0 && index !== value2;
      }
      obj = _undefined;
    }
    const items5 = [
      tmp38,
      tmp39,
      tmp40,
      tmp41,
      tmp42,
      tmp43,
      tmp44,
      tmp45,
      tmp46,
      tmp47,
      tmp48,
      tmp49,
      tmp50,
      tmp51,
      tmp52,
      tmp53,
      tmp54,
      tmp55,
      tmp56,
      tmp57,
      tmp58,
    ];
    handleFinalize.__closure = items5;
    handleFinalize.__workletHash = 4004504548788;
    handleFinalize.__initData = tmp37;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const withRefResult = Gesture.Pan().withRef(_undefined15);
    const items6 = [_undefined16];
    [tmp60] = items6;
    class UserProfileWidgetReorderListTsx12 {
      constructor(arg0, arg1) {
        activateResult = arg1.activate();
        return;
      }
    }
    UserProfileWidgetReorderListTsx12.__workletHash = 10544241711168;
    UserProfileWidgetReorderListTsx12.__initData = tmp60;
    const manualActivationResult = Gesture.Pan().withRef(_undefined15).manualActivation(true);
    const items7 = [_undefined17, handleStart];
    c0 = undefined;
    [tmp61, tmp62] = items7;
    class UserProfileWidgetReorderListTsx13 {
      constructor() {
        tmp = closure_0("handle");
        return;
      }
    }
    const items8 = [tmp62];
    UserProfileWidgetReorderListTsx13.__closure = items8;
    UserProfileWidgetReorderListTsx13.__workletHash = 2292670321735;
    UserProfileWidgetReorderListTsx13.__initData = tmp61;
    const onTouchesDownResult = Gesture.Pan()
      .withRef(_undefined15)
      .manualActivation(true)
      .onTouchesDown(UserProfileWidgetReorderListTsx12);
    const items9 = [closure_20, handleChange];
    c0 = undefined;
    [tmp63, tmp64] = items9;
    class UserProfileWidgetReorderListTsx14 {
      constructor(arg0) {
        tmp = closure_0("handle", arg0);
        return;
      }
    }
    const items10 = [tmp64];
    UserProfileWidgetReorderListTsx14.__closure = items10;
    UserProfileWidgetReorderListTsx14.__workletHash = 3254577477068;
    UserProfileWidgetReorderListTsx14.__initData = tmp63;
    const onStartResult = Gesture.Pan()
      .withRef(_undefined15)
      .manualActivation(true)
      .onTouchesDown(UserProfileWidgetReorderListTsx12)
      .onStart(UserProfileWidgetReorderListTsx13);
    const items11 = [closure_21, handleFinalize];
    c0 = undefined;
    [tmp65, tmp66] = items11;
    class UserProfileWidgetReorderListTsx15 {
      constructor() {
        tmp = closure_0("handle");
        return;
      }
    }
    const items12 = [tmp66];
    UserProfileWidgetReorderListTsx15.__closure = items12;
    UserProfileWidgetReorderListTsx15.__workletHash = 7229531652673;
    UserProfileWidgetReorderListTsx15.__initData = tmp65;
    const onChangeResult = Gesture.Pan()
      .withRef(_undefined15)
      .manualActivation(true)
      .onTouchesDown(UserProfileWidgetReorderListTsx12)
      .onStart(UserProfileWidgetReorderListTsx13)
      .onChange(UserProfileWidgetReorderListTsx14);
    const Gesture2 = LegacyBaseButton.Gesture;
    const onFinalizeResult = Gesture.Pan()
      .withRef(_undefined15)
      .manualActivation(true)
      .onTouchesDown(UserProfileWidgetReorderListTsx12)
      .onStart(UserProfileWidgetReorderListTsx13)
      .onChange(UserProfileWidgetReorderListTsx14)
      .onFinalize(UserProfileWidgetReorderListTsx15);
    let result = Gesture2.Pan().activateAfterLongPress(100);
    let result1 = result.requireExternalGestureToFail(_undefined15);
    const items13 = [closure_22, handleStart];
    c0 = undefined;
    [tmp68, tmp69] = items13;
    class UserProfileWidgetReorderListTsx16 {
      constructor() {
        tmp = closure_0("card");
        return;
      }
    }
    const items14 = [tmp69];
    UserProfileWidgetReorderListTsx16.__closure = items14;
    UserProfileWidgetReorderListTsx16.__workletHash = 5493071504188;
    UserProfileWidgetReorderListTsx16.__initData = tmp68;
    const PanResult1 = Gesture2.Pan();
    const items15 = [closure_23, handleChange];
    c0 = undefined;
    [tmp70, tmp71] = items15;
    class UserProfileWidgetReorderListTsx17 {
      constructor(arg0) {
        tmp = closure_0("card", arg0);
        return;
      }
    }
    const items16 = [tmp71];
    UserProfileWidgetReorderListTsx17.__closure = items16;
    UserProfileWidgetReorderListTsx17.__workletHash = 8020881221937;
    UserProfileWidgetReorderListTsx17.__initData = tmp70;
    const onStartResult1 = result1.onStart(UserProfileWidgetReorderListTsx16);
    const items17 = [closure_24, handleFinalize];
    c0 = undefined;
    [tmp72, tmp73] = items17;
    class UserProfileWidgetReorderListTsx18 {
      constructor() {
        tmp = closure_0("card");
        return;
      }
    }
    const items18 = [tmp73];
    UserProfileWidgetReorderListTsx18.__closure = items18;
    UserProfileWidgetReorderListTsx18.__workletHash = 11635980027570;
    UserProfileWidgetReorderListTsx18.__initData = tmp72;
    const onChangeResult1 = result1
      .onStart(UserProfileWidgetReorderListTsx16)
      .onChange(UserProfileWidgetReorderListTsx17);
    return {
      cardGesture: result1
        .onStart(UserProfileWidgetReorderListTsx16)
        .onChange(UserProfileWidgetReorderListTsx17)
        .onFinalize(UserProfileWidgetReorderListTsx18),
      handleGesture: onFinalizeResult,
    };
  }, items11);
  ({ cardGesture, handleGesture } = memo);
  const tmp2Result = require("../../../../_runtime/metro/01659__.js");
  let items12 = [closure_25, sharedValue, sharedValue5, sharedValue3, sharedValue4];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp42, tmp43, tmp44, tmp45, tmp46] = items12;
  class UserProfileWidgetReorderListTsx19 {
    constructor() {
      if (closure_0.get()) {
        num = 10;
      } else {
        tmp = closure_1;
        num = 0;
      }
      obj = { zIndex: num, transform: null };
      obj1 = { translateY: closure_2.get() };
      items = [,];
      items[0] = obj1;
      obj4 = { scale: closure_3.get() };
      items[1] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  let items13 = [tmp43, tmp44, tmp45, tmp46];
  UserProfileWidgetReorderListTsx19.__closure = items13;
  UserProfileWidgetReorderListTsx19.__workletHash = 3625049691739;
  UserProfileWidgetReorderListTsx19.__initData = tmp42;
  let items14 = [heights, id];
  const animatedStyle = require("../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    UserProfileWidgetReorderListTsx19,
  );
  let items15 = [];
  const callback1 = obj8.useCallback((nativeEvent) => {
    items = [closure_26, c0, nativeEvent.nativeEvent.layout.height];
    c0 = undefined;
    c1 = undefined;
    [tmp, tmp2, tmp3] = items;
    class UserProfileWidgetReorderListTsx20 {
      constructor(arg0) {
        tmp3 = nativeEvent;
        if (nativeEvent[closure_0] !== closure_1) {
          obj = {};
          tmp4 = obj;
          tmp5 = nativeEvent;
          merged = Object.assign(nativeEvent);
          obj[tmp] = tmp2;
          tmp3 = obj;
        }
        return tmp3;
      }
    }
    const items1 = [tmp2, tmp3];
    UserProfileWidgetReorderListTsx20.__closure = items1;
    UserProfileWidgetReorderListTsx20.__workletHash = 1537423994978;
    UserProfileWidgetReorderListTsx20.__initData = tmp;
    _undefined4.modify(UserProfileWidgetReorderListTsx20);
  }, items14);
  if (index > 0) {
    const obj10 = { name: "moveup", label: null };
    const intl = tmp2(1113).intl;
    obj10.label = intl.string(tmp2(1113).t.eR2XSh);
    items15.push(obj10);
  }
  if (index < count - 1) {
    const obj11 = { name: "movedown", label: null };
    const intl2 = tmp2(1113).intl;
    obj11.label = intl2.string(tmp2(1113).t.wWi0DL);
    items15.push(obj11);
  }
  const obj12 = { gesture: cardGesture, children: null };
  const obj13 = {
    accessible: true,
    accessibilityActions: items15,
    onAccessibilityAction: function handleAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      if ("moveup" === actionName) {
        value = _undefined3.get();
        const index = value.indexOf(c0);
        let num2 = 1;
        if (tmp) {
          num2 = -1;
        }
        const clampResult = _mod1659.clamp(index + num2, 0, value.length - 1);
        if (!tmp7) {
          const result = _undefined3.set(useReorderAutoScroll.moveItem(value, index, clampResult));
          _undefined7(index, clampResult);
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(_undefined8(index + 1, clampResult + 1));
          const tmp4Result = useReorderAutoScroll;
        }
        tmp7 = index < 0 || index === clampResult;
      }
    },
    style: null,
    children: null,
  };
  let items16 = [tmp.item, animatedStyle];
  obj13.style = items16;
  const tmp2Result2 = require("../../../../_runtime/metro/01659__.js");
  obj13.children = <c4 onLayout={callback1}>{renderItem(id, handleGesture)}</c4>;
  obj12.children = jsx(_modDef1659.View, {
    accessible: true,
    accessibilityActions: items15,
    onAccessibilityAction: function handleAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      if ("moveup" === actionName) {
        value = _undefined3.get();
        const index = value.indexOf(c0);
        let num2 = 1;
        if (tmp) {
          num2 = -1;
        }
        const clampResult = _mod1659.clamp(index + num2, 0, value.length - 1);
        if (!tmp7) {
          const result = _undefined3.set(useReorderAutoScroll.moveItem(value, index, clampResult));
          _undefined7(index, clampResult);
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(_undefined8(index + 1, clampResult + 1));
          const tmp4Result = useReorderAutoScroll;
        }
        tmp7 = index < 0 || index === clampResult;
      }
    },
    style: null,
    children: null,
  });
  return jsx(require("LegacyBaseButton").GestureDetector, { gesture: cardGesture, children: null });
});
let closure_28 = {
  code: "(function UserProfileWidgetReorderListTsx21(){let[orderShared,heights,getListHeight,gap]=this.__closure;const order=orderShared.get();const itemHeights=heights.get();const isMeasured=order.every(function(id){return itemHeights[id]!=null;});return{height:getListHeight(order,itemHeights,gap),opacity:isMeasured?1:0};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetReorderList.tsx");

export default function UserProfileWidgetReorderList(ids) {
  ids = ids.ids;
  _require = ids;
  const gap = ids.gap;
  importDefault = gap;
  const scrollRef = ids.scrollRef;
  noop = ids.renderItem;
  let sharedValue2;
  onMove = undefined;
  getMovedAnnouncement = undefined;
  c9 = undefined;
  c10 = undefined;
  ({ onMove, getMovedAnnouncement } = ids);
  const tmp = sharedValue2();
  const sharedValue = require("../../../../_runtime/metro/01659__.js").useSharedValue(ids);
  let obj = require("../../../../_runtime/metro/01659__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01659__.js").useSharedValue({});
  const obj2 = require("../../../../_runtime/metro/01659__.js");
  sharedValue2 = require("../../../../_runtime/metro/01659__.js").useSharedValue(false);
  onMove = useStableCallbackDefault(onMove);
  getMovedAnnouncement = useStableCallbackDefault(getMovedAnnouncement);
  const obj3 = require("../../../../_runtime/metro/01659__.js");
  ({ scrollOffset: c9, autoScrollSpeed: c10 } = useReorderAutoScrollDefault(scrollRef));
  items = [ids, sharedValue2, sharedValue];
  const effect = noop.useEffect(() => {
    if (!sharedValue2.get()) {
      const result = sharedValue.set(c0);
    }
  }, items);
  const tmp7 = useReorderAutoScrollDefault(scrollRef);
  const items1 = [closure_28, sharedValue, sharedValue1, getMovedAnnouncement, gap];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items1;
  class UserProfileWidgetReorderListTsx21 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      closure_0 = value1;
      obj1 = { height: null, opacity: null };
      everyResult = value.every((item) => null != value2[item]);
      obj1.height = closure_2(value, value1, closure_3);
      num = 0;
      if (everyResult) {
        num = 1;
      }
      obj1.opacity = num;
      return obj1;
    }
  }
  const items2 = [tmp10, tmp11, tmp12, tmp13];
  UserProfileWidgetReorderListTsx21.__closure = items2;
  UserProfileWidgetReorderListTsx21.__workletHash = 5427626264657;
  UserProfileWidgetReorderListTsx21.__initData = tmp9;
  const animatedStyle = require("../../../../_runtime/metro/01659__.js").useAnimatedStyle(
    UserProfileWidgetReorderListTsx21,
  );
  const obj5 = {
    accessibilityRole: "list",
    style: null,
    children: ids.map((id, index) => (
      <closure_27
        key={id}
        id={id}
        index={index}
        count={_undefined.length}
        gap={gap}
        orderShared={sharedValue}
        heights={sharedValue1}
        isAnyDragActive={sharedValue2}
        scrollRef={scrollRef}
        scrollOffset={scrollOffset}
        autoScrollSpeed={autoScrollSpeed}
        onMove={onMove}
        getMovedAnnouncement={getMovedAnnouncement}
        renderItem={renderItem}
      />
    )),
  };
  const items3 = [tmp.list, animatedStyle];
  obj5.style = items3;
  return sharedValue1(_modDef1659.View, obj5);
}
