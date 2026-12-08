// discord_app/modules/user_profile/native/UserProfileWidgetGameReorderGrid.tsx
import util from "../../../intl/index.native.tsx";
import _mod1658 from "../../../../_runtime/metro/01658__.js";
import _mod1711 from "../../../../_runtime/metro/01711__.js";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../design/animation/reanimated/timing/timingPresets.tsx";
import LegacyBaseButton from "../../../../_runtime/06970_LegacyBaseButton.js";
import useGameNameAndCoverImageDefault from "../../games/hooks/useGameNameAndCoverImage.tsx";
import useReorderAutoScroll from "useReorderAutoScroll.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const _modDef1658 = tmp2(1658);
require = fn;
const View = fn(17).View;
let jsx = fn(21).jsx;
const createStyles = fn(5189);
let closure_6 = createStyles.createStyles({
  grid: { position: "relative", width: "100%" },
  tile: { position: "absolute" },
  unmeasured: { opacity: 0 },
});
let items = [
  {
    code: "(function getSlotOffset_UserProfileWidgetGameReorderGridTsx1(index,columns,itemWidth,itemHeight,gap){return{x:index%columns*(itemWidth+gap),y:Math.floor(index/columns)*(itemHeight+gap)};})",
  },
];
[tmp2] = items;
function getSlotOffset(arg0, arg1, arg2, arg3, arg4) {
  const point = { x: (arg0 % arg1) * (arg2 + arg4), y: Math.floor(arg0 / arg1) * (arg3 + arg4) };
  return point;
}
getSlotOffset.__workletHash = 11422838438734;
getSlotOffset.__initData = tmp2;
let closure_8 = {
  code: '(function UserProfileWidgetGameReorderGridTsx2(){let[orderShared,gameId,getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;const slot=orderShared.get().indexOf(gameId);if(slot<0){return null;}const offset=getSlotOffset(slot,columns,itemWidth,itemHeight,gap);return{x:offset.x,y:offset.y,layoutKey:columns+":"+itemWidth+":"+itemHeight};})',
};
let closure_9 = {
  code: "(function UserProfileWidgetGameReorderGridTsx3(target,previousTarget){let[isThisTileDragging,positionX,positionY,withTiming,timingStandard]=this.__closure;if(target==null||isThisTileDragging.get()){return;}if(previousTarget==null||previousTarget.layoutKey!==target.layoutKey){positionX.set(target.x);positionY.set(target.y);return;}if(target.x!==previousTarget.x){positionX.set(withTiming(target.x,timingStandard));}if(target.y!==previousTarget.y){positionY.set(withTiming(target.y,timingStandard));}})",
};
let closure_10 = {
  code: "(function UserProfileWidgetGameReorderGridTsx4(){let[orderShared,clamp,positionX,itemWidth,gap,columns,positionY,itemHeight,moveItem,gameId,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;const order=orderShared.get();const column=clamp(Math.floor((positionX.get()+itemWidth/2)/(itemWidth+gap)),0,columns-1);const row=Math.max(Math.floor((positionY.get()+itemHeight/2)/(itemHeight+gap)),0);const to=clamp(row*columns+column,0,order.length-1);const next=moveItem(order,order.indexOf(gameId),to);if(next!==order){orderShared.set(next);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_MOVE);}})",
};
let closure_11 = {
  code: "(function UserProfileWidgetGameReorderGridTsx5(){let[scrollOffset]=this.__closure;return scrollOffset.get();})",
};
const constants = {
  code: "(function UserProfileWidgetGameReorderGridTsx6(offset,previousOffset){let[isThisTileDragging,positionY,reslot]=this.__closure;if(previousOffset==null||!isThisTileDragging.get()){return;}positionY.set(positionY.get()+(offset-previousOffset));reslot();})",
};
let closure_13 = {
  code: "(function handleStart_UserProfileWidgetGameReorderGridTsx7(source){let[isAnyDragActive,isThisTileDragging,activeGesture,dragStartIndex,orderShared,gameId,dragOrigin,positionX,positionY,measure,scrollRef,dragViewport,scale,withTiming,DRAG_SCALE,timingStandard,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;if(isAnyDragActive.get()){return;}isAnyDragActive.set(true);isThisTileDragging.set(true);activeGesture.set(source);dragStartIndex.set(orderShared.get().indexOf(gameId));dragOrigin.set({x:positionX.get(),y:positionY.get()});const viewport=measure(scrollRef);dragViewport.set(viewport==null?null:{pageY:viewport.pageY,height:viewport.height});scale.set(withTiming(DRAG_SCALE,timingStandard));scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_START);})",
};
let closure_14 = {
  code: "(function handleChange_UserProfileWidgetGameReorderGridTsx8(source,event){let[activeGesture,positionX,positionY,reslot,autoScrollSpeed,getAutoScrollSpeed,dragViewport]=this.__closure;if(activeGesture.get()!==source){return;}positionX.set(positionX.get()+event.changeX);positionY.set(positionY.get()+event.changeY);reslot();autoScrollSpeed.set(getAutoScrollSpeed(event.absoluteY,dragViewport.get()));})",
};
let closure_15 = {
  code: "(function handleFinalize_UserProfileWidgetGameReorderGridTsx9(source){let[activeGesture,autoScrollSpeed,dragViewport,orderShared,gameId,getSlotOffset,columns,itemWidth,itemHeight,gap,positionX,withTiming,timingStandard,positionY,scale,isThisTileDragging,isAnyDragActive,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes,dragStartIndex,onCommitOrder]=this.__closure;if(activeGesture.get()!==source){return;}activeGesture.set(null);autoScrollSpeed.set(0);dragViewport.set(null);const order=orderShared.get();const slot=order.indexOf(gameId);if(slot>=0){const target=getSlotOffset(slot,columns,itemWidth,itemHeight,gap);positionX.set(withTiming(target.x,timingStandard));positionY.set(withTiming(target.y,timingStandard));}scale.set(withTiming(1,timingStandard));isThisTileDragging.set(false);isAnyDragActive.set(false);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_END);if(slot>=0&&slot!==dragStartIndex.get()){scheduleOnRN(onCommitOrder,order);}})",
};
let closure_16 = { code: "(function UserProfileWidgetGameReorderGridTsx10(_event,manager){manager.activate();})" };
let closure_17 = {
  code: "(function UserProfileWidgetGameReorderGridTsx11(){let[handleStart]=this.__closure;handleStart('handle');})",
};
let closure_18 = {
  code: "(function UserProfileWidgetGameReorderGridTsx12(event){let[handleChange]=this.__closure;handleChange('handle',event);})",
};
let closure_19 = {
  code: "(function UserProfileWidgetGameReorderGridTsx13(){let[handleFinalize]=this.__closure;handleFinalize('handle');})",
};
let closure_20 = {
  code: "(function UserProfileWidgetGameReorderGridTsx14(){let[handleStart]=this.__closure;handleStart('cover');})",
};
let closure_21 = {
  code: "(function UserProfileWidgetGameReorderGridTsx15(event){let[handleChange]=this.__closure;handleChange('cover',event);})",
};
let closure_22 = {
  code: "(function UserProfileWidgetGameReorderGridTsx16(){let[handleFinalize]=this.__closure;handleFinalize('cover');})",
};
let closure_23 = {
  code: "(function UserProfileWidgetGameReorderGridTsx17(){let[isThisTileDragging,dragOrigin,positionX,positionY,scale]=this.__closure;const dragging=isThisTileDragging.get();const origin=dragOrigin.get();return{zIndex:dragging?10:0,left:dragging?origin.x:positionX.get(),top:dragging?origin.y:positionY.get(),transform:dragging?[{translateX:positionX.get()-origin.x},{translateY:positionY.get()-origin.y},{scale:scale.get()}]:[{scale:scale.get()}]};})",
};
let closure_24 = noop.memo(function ReorderableGameTile(gameId) {
  gameId = gameId.gameId;
  _require = gameId;
  ({ index, columns } = gameId);
  importDefault = columns;
  const itemWidth = gameId.itemWidth;
  dependencyMap = itemWidth;
  const itemHeight = gameId.itemHeight;
  noop = itemHeight;
  const gap = gameId.gap;
  c4 = gap;
  const orderShared = gameId.orderShared;
  jsx = orderShared;
  const isDragActive = gameId.isDragActive;
  c6 = isDragActive;
  const scrollRef = gameId.scrollRef;
  c7 = scrollRef;
  const autoScrollSpeed = gameId.autoScrollSpeed;
  c8 = autoScrollSpeed;
  const onCommitOrder = gameId.onCommitOrder;
  c9 = onCommitOrder;
  let sharedValue4;
  let sharedValue5;
  let sharedValue6;
  let sharedValue7;
  let callback;
  ({ count, scrollOffset, renderGame } = gameId);
  let tmp = c6();
  const tmp4 = useGameNameAndCoverImageDefault(gameId);
  let gameName = tmp4.gameName;
  const sharedValue = require("../../../../_runtime/metro/01658__.js").useSharedValue(false);
  c10 = sharedValue;
  let obj = require("../../../../_runtime/metro/01658__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01658__.js").useSharedValue(null);
  c11 = sharedValue1;
  c12 = noop.useRef(undefined);
  let obj2 = require("../../../../_runtime/metro/01658__.js");
  const sharedValue2 = require("../../../../_runtime/metro/01658__.js").useSharedValue(null);
  let obj4 = require("../../../../_runtime/metro/01658__.js");
  const sharedValue3 = require("../../../../_runtime/metro/01658__.js").useSharedValue(index);
  if (typeof c7 === "function") {
    let point = { x: (index % columns) * (itemWidth + gap), y: null };
    const _Math = Math;
    point.y = Math.floor(index / columns) * (itemHeight + gap);
    sharedValue4 = tmp5(1658).useSharedValue(point.x);
    const tmp5Result = tmp5(1658);
    sharedValue5 = tmp5(1658).useSharedValue(point.y);
    const tmp5Result7 = tmp5(1658);
    sharedValue6 = tmp5(1658).useSharedValue(point);
    const tmp5Result8 = tmp5(1658);
    sharedValue7 = tmp5(1658).useSharedValue(1);
    const tmp5Result9 = tmp5(1658);
    items = [c8, orderShared, gameId, tmp10, columns, itemWidth, itemHeight, gap];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    noop = undefined;
    c4 = undefined;
    jsx = undefined;
    c6 = undefined;
    [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items;
    class UserProfileWidgetGameReorderGridTsx2 {
      constructor() {
        value = closure_0.get();
        index = value.indexOf(closure_1);
        if (index < 0) {
          tmp16 = null;
          return null;
        } else {
          tmp2 = closure_2;
          tmp3 = closure_3;
          tmp4 = closure_4;
          tmp5 = closure_5;
          tmp6 = closure_6;
          tmp7 = index;
          tmp8 = closure_3;
          tmp9 = closure_4;
          tmp10 = closure_5;
          tmp11 = closure_2(index, closure_3, closure_4, closure_5, closure_6);
          point = { x: null, y: null, layoutKey: null };
          ({ x: obj.x, y: obj.y } = tmp11);
          tmp12 = globalThis;
          _HermesInternal = HermesInternal;
          str = ":";
          str2 = "";
          tmp13 = closure_3;
          str3 = ":";
          tmp14 = closure_4;
          str4 = ":";
          tmp15 = closure_5;
          point.layoutKey = "" + closure_3 + ":" + closure_4 + ":" + closure_5;
          return point;
        }
      }
    }
    let items1 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25];
    UserProfileWidgetGameReorderGridTsx2.__closure = items1;
    UserProfileWidgetGameReorderGridTsx2.__workletHash = 9447519573608;
    UserProfileWidgetGameReorderGridTsx2.__initData = tmp18;
    let items2 = [c9, sharedValue, sharedValue4, sharedValue5, tmp5(5737).withTiming, tmp5(6642).timingStandard];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    noop = undefined;
    c4 = undefined;
    [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items2;
    class UserProfileWidgetGameReorderGridTsx3 {
      constructor(arg0, arg1) {
        if (null != gameId) {
          tmp14 = closure_0;
          if (!closure_0.get()) {
            tmp = arg1;
            if (null != arg1) {
              if (arg1.layoutKey === gameId.layoutKey) {
                if (gameId.x !== arg1.x) {
                  tmp2 = closure_1;
                  tmp3 = closure_3;
                  tmp4 = closure_4;
                  result = closure_1.set(closure_3(gameId.x, closure_4));
                }
                if (gameId.y !== arg1.y) {
                  tmp6 = closure_2;
                  tmp7 = closure_3;
                  tmp8 = closure_4;
                  result1 = closure_2.set(closure_3(gameId.y, closure_4));
                }
              }
            }
            tmp10 = closure_1;
            result2 = closure_1.set(gameId.x);
            tmp12 = closure_2;
            result3 = closure_2.set(gameId.y);
            return;
          }
        }
        return;
      }
    }
    let items3 = [tmp29, tmp30, tmp31, tmp32, tmp33];
    UserProfileWidgetGameReorderGridTsx3.__closure = items3;
    UserProfileWidgetGameReorderGridTsx3.__workletHash = 9299530621583;
    UserProfileWidgetGameReorderGridTsx3.__initData = tmp28;
    const animatedReaction = tmp5(1658).useAnimatedReaction(
      UserProfileWidgetGameReorderGridTsx2,
      UserProfileWidgetGameReorderGridTsx3,
    );
    let items4 = [
      c10,
      orderShared,
      tmp5(1658).clamp,
      sharedValue4,
      itemWidth,
      gap,
      columns,
      sharedValue5,
      itemHeight,
      tmp5(14923).moveItem,
      gameId,
      tmp5(1711).scheduleOnRN,
      tmp5(5622).triggerHapticFeedback,
      tmp5(5622).HapticFeedbackTypes,
    ];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    noop = undefined;
    c4 = undefined;
    jsx = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    c9 = undefined;
    c10 = undefined;
    c11 = undefined;
    c12 = undefined;
    [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items4;
    class UserProfileWidgetGameReorderGridTsx4 {
      constructor() {
        obj = closure_0;
        value = closure_0.get();
        tmp = closure_1(Math.floor((closure_2.get() + closure_3 / 2) / (closure_3 + closure_4)), 0, closure_5 - 1);
        tmp2 = closure_1(
          Math.max(Math.floor((closure_6.get() + closure_7 / 2) / (closure_7 + closure_4)), 0) * closure_5 + tmp,
          0,
          value.length - 1,
        );
        tmp3 = closure_8(value, value.indexOf(closure_9), tmp2);
        if (tmp3 !== value) {
          result = obj.set(tmp3);
          tmp5 = closure_10;
          tmp6 = closure_11;
          tmp7 = closure_12;
          tmp8 = closure_10(closure_11, closure_12.DRAG_AND_DROP_MOVE);
        }
        return;
      }
    }
    let items5 = [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50];
    UserProfileWidgetGameReorderGridTsx4.__closure = items5;
    UserProfileWidgetGameReorderGridTsx4.__workletHash = 11450212419518;
    UserProfileWidgetGameReorderGridTsx4.__initData = tmp37;
    let items6 = [gameId, orderShared, columns, itemWidth, itemHeight, gap, sharedValue4, sharedValue5];
    callback = obj3.useCallback(UserProfileWidgetGameReorderGridTsx4, items6);
    const tmp5Result10 = tmp5(1658);
    let items7 = [c11, scrollOffset];
    _require = undefined;
    [tmp54, tmp55] = items7;
    class UserProfileWidgetGameReorderGridTsx5 {
      constructor() {
        return closure_0.get();
      }
    }
    let items8 = [tmp55];
    UserProfileWidgetGameReorderGridTsx5.__closure = items8;
    UserProfileWidgetGameReorderGridTsx5.__workletHash = 9580492300252;
    UserProfileWidgetGameReorderGridTsx5.__initData = tmp54;
    let items9 = [c12, sharedValue, sharedValue5, callback];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    [tmp58, tmp59, tmp60, tmp61] = items9;
    class UserProfileWidgetGameReorderGridTsx6 {
      constructor(arg0, arg1) {
        value = null != arg1;
        if (value) {
          tmp2 = closure_0;
          value = closure_0.get();
        }
        if (value) {
          tmp3 = gameId;
          tmp4 = closure_1;
          result = closure_1.set(closure_1.get() + (gameId - arg1));
          tmp6 = closure_2;
          tmp7 = closure_2();
        }
        return;
      }
    }
    let items10 = [tmp59, tmp60, tmp61];
    UserProfileWidgetGameReorderGridTsx6.__closure = items10;
    UserProfileWidgetGameReorderGridTsx6.__workletHash = 15095168592687;
    UserProfileWidgetGameReorderGridTsx6.__initData = tmp58;
    const animatedReaction1 = tmp5(1658).useAnimatedReaction(
      UserProfileWidgetGameReorderGridTsx5,
      UserProfileWidgetGameReorderGridTsx6,
    );
    let items11 = [
      callback,
      scrollRef,
      sharedValue2,
      sharedValue3,
      autoScrollSpeed,
      gameId,
      columns,
      itemWidth,
      itemHeight,
      gap,
      orderShared,
      isDragActive,
      onCommitOrder,
      sharedValue,
      sharedValue1,
      sharedValue7,
      sharedValue4,
      sharedValue5,
      sharedValue6,
    ];
    const memo = obj3.useMemo(() => {
      items = [
        _undefined14,
        c6,
        c10,
        c11,
        sharedValue3,
        c5,
        c0,
        sharedValue6,
        sharedValue4,
        sharedValue5,
        _mod1658.measure,
        c7,
        sharedValue2,
        sharedValue7,
        timing_timing.withTiming,
        1.03,
        timingPresets.timingStandard,
        _mod1711.scheduleOnRN,
        HapticUtils.triggerHapticFeedback,
        HapticUtils.HapticFeedbackTypes,
      ];
      c8 = undefined;
      c9 = undefined;
      c10 = undefined;
      c11 = undefined;
      [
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
        tmp28,
        tmp29,
        tmp30,
        tmp31,
        tmp32,
      ] = items;
      function handleStart(arg0) {
        if (!_undefined.get()) {
          const result = _undefined.set(true);
          const result1 = _undefined2.set(true);
          const result2 = _undefined3.set(arg0);
          value = _undefined5.get();
          const result3 = _undefined4.set(value.indexOf(c5));
          const point = { x: _undefined8.get(), y: _undefined9.get() };
          const result4 = _undefined7.set(point);
          const tmp17 = _undefined10(c10);
          let tmp19 = null;
          if (null != tmp17) {
            ({ pageY: obj3.pageY, height: obj3.height } = tmp17);
            tmp19 = { pageY: null, height: null };
            const obj2 = { pageY: null, height: null };
          }
          const result5 = _undefined12.set(tmp19);
          const result6 = _undefined13.set(_undefined14(c14, c15));
          _undefined17(c17, _undefined19.DRAG_AND_DROP_START);
        }
      }
      const items1 = [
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
        tmp28,
        tmp29,
        tmp30,
        tmp31,
        tmp32,
      ];
      handleStart.__closure = items1;
      handleStart.__workletHash = 4576782141658;
      handleStart.__initData = tmp13;
      const items2 = [
        _undefined15,
        c11,
        sharedValue4,
        sharedValue5,
        callback,
        c8,
        useReorderAutoScroll.getAutoScrollSpeed,
        sharedValue2,
      ];
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      c5 = undefined;
      c6 = undefined;
      [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41] = items2;
      function handleChange(arg0, changeX) {
        if (_undefined.get() === arg0) {
          const result = _undefined2.set(_undefined2.get() + changeX.changeX);
          const result1 = _undefined3.set(_undefined3.get() + changeX.changeY);
          _undefined4();
          const result2 = _undefined5.set(_undefined6(changeX.absoluteY, _undefined7.get()));
        }
      }
      const items3 = [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41];
      handleChange.__closure = items3;
      handleChange.__workletHash = 4939437818335;
      handleChange.__initData = tmp34;
      const items4 = [
        _undefined16,
        c11,
        c8,
        sharedValue2,
        c5,
        c0,
        getSlotOffset,
        c1,
        c2,
        c3,
        c4,
        sharedValue4,
        timing_timing.withTiming,
        timingPresets.timingStandard,
        sharedValue5,
        sharedValue7,
        c10,
        c6,
        _mod1711.scheduleOnRN,
        HapticUtils.triggerHapticFeedback,
        HapticUtils.HapticFeedbackTypes,
        sharedValue3,
        c9,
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
      c21 = undefined;
      [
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
        tmp59,
        tmp60,
        tmp61,
        tmp62,
        tmp63,
        tmp64,
      ] = items4;
      function handleFinalize(arg0) {
        if (_undefined.get() === arg0) {
          const result = _undefined.set(null);
          const result1 = _undefined2.set(0);
          const result2 = _undefined3.set(null);
          value = _undefined4.get();
          const index = value.indexOf(c4);
          if (index >= 0) {
            const point = _undefined6(index, c6, c7, c8, c9);
            const result3 = _undefined11.set(_undefined12(point.x, c12));
            const result4 = _undefined14.set(_undefined12(point.y, c12));
          }
          const result5 = _undefined15.set(_undefined12(1, c12));
          const result6 = _undefined16.set(false);
          const result7 = _undefined17.set(false);
          _undefined18(c18, _undefined20.DRAG_AND_DROP_END);
          let tmp25 = index >= 0;
          if (tmp25) {
            tmp25 = index !== _undefined21.get();
          }
          if (tmp25) {
            _undefined18(c21, value);
          }
        }
      }
      const items5 = [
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
        tmp59,
        tmp60,
        tmp61,
        tmp62,
        tmp63,
        tmp64,
      ];
      handleFinalize.__closure = items5;
      handleFinalize.__workletHash = 651546060776;
      handleFinalize.__initData = tmp42;
      const Gesture = LegacyBaseButton.Gesture;
      const PanResult = Gesture.Pan();
      const tmp65 = c12;
      const withRefResult = Gesture.Pan().withRef(c12);
      const items6 = [_undefined17];
      [tmp66] = items6;
      class UserProfileWidgetGameReorderGridTsx10 {
        constructor(arg0, arg1) {
          activateResult = arg1.activate();
          return;
        }
      }
      UserProfileWidgetGameReorderGridTsx10.__workletHash = 5547944430678;
      UserProfileWidgetGameReorderGridTsx10.__initData = tmp66;
      const manualActivationResult = Gesture.Pan().withRef(c12).manualActivation(true);
      const items7 = [_undefined18, handleStart];
      c0 = undefined;
      [tmp67, tmp68] = items7;
      class UserProfileWidgetGameReorderGridTsx11 {
        constructor() {
          tmp = closure_0("handle");
          return;
        }
      }
      const items8 = [tmp68];
      UserProfileWidgetGameReorderGridTsx11.__closure = items8;
      UserProfileWidgetGameReorderGridTsx11.__workletHash = 9813868869329;
      UserProfileWidgetGameReorderGridTsx11.__initData = tmp67;
      const onTouchesDownResult = Gesture.Pan()
        .withRef(c12)
        .manualActivation(true)
        .onTouchesDown(UserProfileWidgetGameReorderGridTsx10);
      const items9 = [_undefined19, handleChange];
      c0 = undefined;
      [tmp69, tmp70] = items9;
      class UserProfileWidgetGameReorderGridTsx12 {
        constructor(arg0) {
          tmp = closure_0("handle", arg0);
          return;
        }
      }
      const items10 = [tmp70];
      UserProfileWidgetGameReorderGridTsx12.__closure = items10;
      UserProfileWidgetGameReorderGridTsx12.__workletHash = 12447368564446;
      UserProfileWidgetGameReorderGridTsx12.__initData = tmp69;
      const onStartResult = Gesture.Pan()
        .withRef(c12)
        .manualActivation(true)
        .onTouchesDown(UserProfileWidgetGameReorderGridTsx10)
        .onStart(UserProfileWidgetGameReorderGridTsx11);
      const items11 = [_undefined20, handleFinalize];
      c0 = undefined;
      [tmp71, tmp72] = items11;
      class UserProfileWidgetGameReorderGridTsx13 {
        constructor() {
          tmp = closure_0("handle");
          return;
        }
      }
      const items12 = [tmp72];
      UserProfileWidgetGameReorderGridTsx13.__closure = items12;
      UserProfileWidgetGameReorderGridTsx13.__workletHash = 10286079723219;
      UserProfileWidgetGameReorderGridTsx13.__initData = tmp71;
      const onChangeResult = Gesture.Pan()
        .withRef(c12)
        .manualActivation(true)
        .onTouchesDown(UserProfileWidgetGameReorderGridTsx10)
        .onStart(UserProfileWidgetGameReorderGridTsx11)
        .onChange(UserProfileWidgetGameReorderGridTsx12);
      const Gesture2 = LegacyBaseButton.Gesture;
      const onFinalizeResult = Gesture.Pan()
        .withRef(c12)
        .manualActivation(true)
        .onTouchesDown(UserProfileWidgetGameReorderGridTsx10)
        .onStart(UserProfileWidgetGameReorderGridTsx11)
        .onChange(UserProfileWidgetGameReorderGridTsx12)
        .onFinalize(UserProfileWidgetGameReorderGridTsx13);
      let result = Gesture2.Pan().activateAfterLongPress(100);
      let result1 = result.requireExternalGestureToFail(tmp65);
      const items13 = [_undefined21, handleStart];
      c0 = undefined;
      [tmp74, tmp75] = items13;
      class UserProfileWidgetGameReorderGridTsx14 {
        constructor() {
          tmp = closure_0("cover");
          return;
        }
      }
      const items14 = [tmp75];
      UserProfileWidgetGameReorderGridTsx14.__closure = items14;
      UserProfileWidgetGameReorderGridTsx14.__workletHash = 10214830378899;
      UserProfileWidgetGameReorderGridTsx14.__initData = tmp74;
      const PanResult1 = Gesture2.Pan();
      const items15 = [closure_21, handleChange];
      c0 = undefined;
      [tmp76, tmp77] = items15;
      class UserProfileWidgetGameReorderGridTsx15 {
        constructor(arg0) {
          tmp = closure_0("cover", arg0);
          return;
        }
      }
      const items16 = [tmp77];
      UserProfileWidgetGameReorderGridTsx15.__closure = items16;
      UserProfileWidgetGameReorderGridTsx15.__workletHash = 3828360208702;
      UserProfileWidgetGameReorderGridTsx15.__initData = tmp76;
      const onStartResult1 = result1.onStart(UserProfileWidgetGameReorderGridTsx14);
      const items17 = [closure_22, handleFinalize];
      c0 = undefined;
      [tmp78, tmp79] = items17;
      class UserProfileWidgetGameReorderGridTsx16 {
        constructor() {
          tmp = closure_0("cover");
          return;
        }
      }
      const items18 = [tmp79];
      UserProfileWidgetGameReorderGridTsx16.__closure = items18;
      UserProfileWidgetGameReorderGridTsx16.__workletHash = 9475470708625;
      UserProfileWidgetGameReorderGridTsx16.__initData = tmp78;
      const onChangeResult1 = result1
        .onStart(UserProfileWidgetGameReorderGridTsx14)
        .onChange(UserProfileWidgetGameReorderGridTsx15);
      return {
        coverGesture: result1
          .onStart(UserProfileWidgetGameReorderGridTsx14)
          .onChange(UserProfileWidgetGameReorderGridTsx15)
          .onFinalize(UserProfileWidgetGameReorderGridTsx16),
        handleGesture: onFinalizeResult,
      };
    }, items11);
    ({ coverGesture, handleGesture } = memo);
    const tmp5Result11 = tmp5(1658);
    let items12 = [closure_23, sharedValue, sharedValue6, sharedValue4, sharedValue5, sharedValue7];
    _require = undefined;
    importDefault = undefined;
    dependencyMap = undefined;
    noop = undefined;
    c4 = undefined;
    [tmp66, tmp67, tmp68, tmp69, tmp70, tmp71] = items12;
    class UserProfileWidgetGameReorderGridTsx17 {
      constructor() {
        value = closure_0.get();
        point = closure_1.get();
        num = 0;
        if (value) {
          num = 10;
        }
        rect = { zIndex: num, left: null, top: null, transform: null };
        if (value) {
          x = point.x;
        } else {
          tmp2 = closure_2;
          x = closure_2.get();
        }
        rect.left = x;
        if (value) {
          y = point.y;
        } else {
          tmp3 = closure_3;
          y = closure_3.get();
        }
        rect.top = y;
        if (value) {
          obj1 = { translateX: null };
          tmp5 = closure_2;
          obj1.translateX = closure_2.get() - point.x;
          items = [, ,];
          items[0] = obj1;
          obj6 = { translateY: null };
          tmp6 = closure_3;
          obj6.translateY = closure_3.get() - point.y;
          items[1] = obj6;
          obj7 = { scale: null };
          tmp7 = closure_4;
          obj7.scale = closure_4.get();
          items[2] = obj7;
          items1 = items;
        } else {
          obj8 = { scale: null };
          tmp4 = closure_4;
          obj8.scale = closure_4.get();
          items1 = [];
          items1[0] = obj8;
        }
        rect.transform = items1;
        return rect;
      }
    }
    let items13 = [tmp67, tmp68, tmp69, tmp70, tmp71];
    UserProfileWidgetGameReorderGridTsx17.__closure = items13;
    UserProfileWidgetGameReorderGridTsx17.__workletHash = 4868178849326;
    UserProfileWidgetGameReorderGridTsx17.__initData = tmp66;
    let items14 = [];
    const animatedStyle = tmp5(1658).useAnimatedStyle(UserProfileWidgetGameReorderGridTsx17);
    if (index > 0) {
      const obj6 = { name: "moveup", label: null };
      let intl = tmp5(1113).intl;
      obj6.label = intl.string(tmp5(1113).t.eR2XSh);
      items14.push(obj6);
    }
    if (index < count - 1) {
      const obj7 = { name: "movedown", label: null };
      const intl2 = tmp5(1113).intl;
      obj7.label = intl2.string(tmp5(1113).t.wWi0DL);
      items14.push(obj7);
    }
    const obj8 = { gesture: coverGesture, children: null };
    if (tmp4.isLoading) {
      const intl3 = tmp5(1113).intl;
      gameName = intl3.string(tmp5(1113).t.ZTNur7);
    }
    const obj9 = {
      accessible: true,
      accessibilityLabel: gameName,
      accessibilityActions: items14,
      onAccessibilityAction: function handleAccessibilityAction(nativeEvent) {
        const actionName = nativeEvent.nativeEvent.actionName;
        if ("moveup" === actionName) {
          value = _undefined6.get();
          const index = value.indexOf(c0);
          let num2 = 1;
          if (tmp) {
            num2 = -1;
          }
          const clampResult = _mod1658.clamp(index + num2, 0, value.length - 1);
          if (index >= 0) {
            if (index !== clampResult) {
              const moveItemResult = useReorderAutoScroll.moveItem(value, index, clampResult);
              const result = _undefined6.set(moveItemResult);
              _undefined9(moveItemResult);
              const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
              const intl = util.intl;
              const obj3 = { from: index + 1, to: clampResult + 1 };
              AccessibilityAnnouncer.announce(intl.formatToPlainString(util.t.ndXhdC, obj3));
              const tmp4Result = useReorderAutoScroll;
            }
          }
        }
      },
      style: null,
      children: null,
    };
    let items15 = [tmp.tile, , ,];
    const obj10 = { width: itemWidth };
    items15[1] = obj10;
    if (itemHeight > 0) {
      const obj11 = { height: itemHeight };
      let unmeasured = obj11;
    } else {
      unmeasured = tmp.unmeasured;
    }
    items15[2] = unmeasured;
    items15[3] = animatedStyle;
    obj9.style = items15;
    const obj12 = { "aria-hidden": true, children: renderGame(gameId, handleGesture) };
    obj9.children = jsx(c4, obj12);
    obj8.children = jsx(_modDef1658.View, obj9);
    return jsx(tmp5(6970).GestureDetector, obj8);
  } else {
    throw new TypeError("Trying to call a non-function");
  }
  const obj5 = require("../../../../_runtime/metro/01658__.js");
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetGameReorderGrid.tsx");

export default function UserProfileWidgetGameReorderGrid(gameIds) {
  gameIds = gameIds.gameIds;
  const columns = gameIds.columns;
  ({ itemWidth: dependencyMap, itemHeight } = gameIds);
  const gap = gameIds.gap;
  const scrollRef = gameIds.scrollRef;
  const renderGame = gameIds.renderGame;
  c10 = undefined;
  c11 = undefined;
  const tmp = renderGame();
  const sharedValue = gameIds(1658).useSharedValue(gameIds);
  const obj = gameIds(1658);
  const sharedValue1 = gameIds(1658).useSharedValue(false);
  const onCommitOrder = columns(7291)(gameIds.onCommitOrder);
  items = [gameIds, sharedValue1, sharedValue];
  const effect = itemHeight.useEffect(() => {
    if (!sharedValue1.get()) {
      const result = sharedValue.set(gameIds);
    }
  }, items);
  const obj2 = gameIds(1658);
  ({ scrollOffset: c10, autoScrollSpeed: c11 } = columns(14923)(scrollRef));
  const rounded = Math.ceil(gameIds.length / columns);
  let num = 0;
  if (rounded > 0) {
    num = rounded * itemHeight + (rounded - 1) * gap;
  }
  const obj3 = {
    accessibilityRole: "list",
    style: null,
    children: gameIds.map((gameId, index) => (
      <closure_24
        key={gameId}
        gameId={gameId}
        index={index}
        count={gameIds.length}
        columns={columns}
        itemWidth={itemWidth}
        itemHeight={itemHeight}
        gap={gap}
        orderShared={sharedValue}
        isDragActive={sharedValue1}
        scrollRef={scrollRef}
        scrollOffset={scrollOffset}
        autoScrollSpeed={autoScrollSpeed}
        onCommitOrder={onCommitOrder}
        renderGame={renderGame}
      />
    )),
  };
  const items1 = [tmp.grid, { height: num }];
  obj3.style = items1;
  return scrollRef(gap, obj3);
}
