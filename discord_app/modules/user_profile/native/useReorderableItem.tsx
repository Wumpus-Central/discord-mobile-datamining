// discord_app/modules/user_profile/native/useReorderableItem.tsx
import _mod1661 from "../../../../_runtime/metro/01661__.js";
import _mod1714 from "../../../../_runtime/metro/01714__.js";
import AccessibilityAnnouncer2 from "../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import HapticUtils from "../../haptics/HapticUtils.native.tsx";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../design/animation/reanimated/timing/timingPresets.tsx";
import LegacyBaseButton from "../../../../_runtime/07109_LegacyBaseButton.js";
import ReorderUtils from "ReorderUtils.tsx";
import useReorderAutoScroll from "useReorderAutoScroll.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
let closure_3 = { x: 0, y: 0 };
let closure_4 = {
  code: "(function useReorderableItemTsx1(){let[orderShared,id,moveItem,getSlotForPosition,positionX,positionY,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;const order=orderShared.get();const from=order.indexOf(id);if(from<0){return;}const next=moveItem(order,from,getSlotForPosition(positionX.get(),positionY.get(),order,from));if(next!==order){orderShared.set(next);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_MOVE);}})",
};
let closure_5 = {
  code: "(function useReorderableItemTsx2(){let[scrollOffset]=this.__closure;return scrollOffset.get();})",
};
let closure_6 = {
  code: "(function useReorderableItemTsx3(offset,previousOffset){let[isDragging,positionY,reslot]=this.__closure;if(previousOffset==null||!isDragging.get()){return;}positionY.set(positionY.get()+(offset-previousOffset));reslot();})",
};
let closure_7 = {
  code: "(function useReorderableItemTsx4(){let[isDropping,isDragging,orderShared,id,getOffsetForSlot,axes,positionX,positionY]=this.__closure;if(!isDropping.get()||isDragging.get()){return false;}const order=orderShared.get();const slot=order.indexOf(id);if(slot<0){return true;}const target=getOffsetForSlot(slot,order);return(axes!=='xy'||positionX.get()===target.x)&&positionY.get()===target.y;})",
};
let closure_8 = {
  code: "(function useReorderableItemTsx5(hasSettled){let[isDropping]=this.__closure;if(hasSettled){isDropping.set(false);}})",
};
let closure_9 = {
  code: "(function handleStart_useReorderableItemTsx6(source){let[isAnyDragActive,isDragging,activeGesture,dragStartIndex,orderShared,id,dragOrigin,positionX,positionY,measure,scrollRef,dragViewport,liftScale,scale,withTiming,timingStandard,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes]=this.__closure;if(isAnyDragActive.get()){return;}isAnyDragActive.set(true);isDragging.set(true);activeGesture.set(source);dragStartIndex.set(orderShared.get().indexOf(id));dragOrigin.set({x:positionX.get(),y:positionY.get()});const viewport=measure(scrollRef);dragViewport.set(viewport==null?null:{pageY:viewport.pageY,height:viewport.height});if(liftScale!=null){scale.set(withTiming(liftScale,timingStandard));}scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_START);})",
};
let closure_10 = {
  code: "(function handleChange_useReorderableItemTsx7(source,event){let[activeGesture,axes,positionX,positionY,reslot,autoScrollSpeed,getAutoScrollSpeed,dragViewport]=this.__closure;if(activeGesture.get()!==source){return;}if(axes==='xy'){positionX.set(positionX.get()+event.changeX);}positionY.set(positionY.get()+event.changeY);reslot();autoScrollSpeed.set(getAutoScrollSpeed(event.absoluteY,dragViewport.get()));})",
};
let closure_11 = {
  code: "(function handleFinalize_useReorderableItemTsx8(source,success){let[activeGesture,autoScrollSpeed,dragViewport,dragStartIndex,orderShared,id,moveItem,getOffsetForSlot,isDropping,axes,positionX,withTiming,timingStandard,positionY,liftScale,scale,isDragging,isAnyDragActive,scheduleOnRN,triggerHapticFeedback,HapticFeedbackTypes,onCommitOrder,onMove]=this.__closure;if(activeGesture.get()!==source){return;}activeGesture.set(null);autoScrollSpeed.set(0);dragViewport.set(null);const from=dragStartIndex.get();let order=orderShared.get();let slot=order.indexOf(id);if(!success&&slot>=0&&from>=0&&slot!==from){order=moveItem(order,slot,from);orderShared.set(order);slot=from;}if(slot>=0){const target=getOffsetForSlot(slot,order);isDropping.set(true);if(axes==='xy'){positionX.set(withTiming(target.x,timingStandard));}positionY.set(withTiming(target.y,timingStandard));}if(liftScale!=null){scale.set(withTiming(1,timingStandard));}isDragging.set(false);isAnyDragActive.set(false);scheduleOnRN(triggerHapticFeedback,HapticFeedbackTypes.DRAG_AND_DROP_END);if(!success||slot<0||slot===from){return;}if(onCommitOrder!=null){scheduleOnRN(onCommitOrder,order,{id:id,fromIndex:from,toIndex:slot});}else if(onMove!=null&&from>=0){scheduleOnRN(onMove,from,slot);}})",
};
let closure_12 = { code: "(function useReorderableItemTsx9(_event,manager){manager.activate();})" };
let closure_13 = {
  code: "(function useReorderableItemTsx10(){let[handleStart]=this.__closure;handleStart('handle');})",
};
let closure_14 = {
  code: "(function useReorderableItemTsx11(event){let[handleChange]=this.__closure;handleChange('handle',event);})",
};
let closure_15 = {
  code: "(function useReorderableItemTsx12(_event,success){let[handleFinalize]=this.__closure;handleFinalize('handle',success);})",
};
let closure_16 = { code: "(function useReorderableItemTsx13(){let[handleStart]=this.__closure;handleStart('hold');})" };
let closure_17 = {
  code: "(function useReorderableItemTsx14(event){let[handleChange]=this.__closure;handleChange('hold',event);})",
};
let closure_18 = {
  code: "(function useReorderableItemTsx15(_event,success){let[handleFinalize]=this.__closure;handleFinalize('hold',success);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/useReorderableItem.tsx");

export default function useReorderableItem(id) {
  id = id.id;
  _require = id;
  ({ index, axes } = id);
  dependencyMap = axes;
  const liftScale = id.liftScale;
  noop = liftScale;
  let initialOffset = id.initialOffset;
  if (initialOffset === undefined) {
    initialOffset = c3;
  }
  const orderShared = id.orderShared;
  const isAnyDragActive = id.isAnyDragActive;
  c4 = isAnyDragActive;
  const scrollRef = id.scrollRef;
  const autoScrollSpeed = id.autoScrollSpeed;
  const getOffsetForSlot = id.getOffsetForSlot;
  ({ getSlotForPosition, getMovedAnnouncement: c8, onCommitOrder } = id);
  const onMove = id.onMove;
  const sharedValue = require("../../../../_runtime/metro/01661__.js").useSharedValue(false);
  const obj = require("../../../../_runtime/metro/01661__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01661__.js").useSharedValue(false);
  let obj2 = require("../../../../_runtime/metro/01661__.js");
  const sharedValue2 = require("../../../../_runtime/metro/01661__.js").useSharedValue(null);
  closure_14 = noop.useRef(undefined);
  let obj3 = require("../../../../_runtime/metro/01661__.js");
  const obj4 = noop;
  const sharedValue3 = require("../../../../_runtime/metro/01661__.js").useSharedValue(null);
  const obj5 = require("../../../../_runtime/metro/01661__.js");
  const sharedValue4 = require("../../../../_runtime/metro/01661__.js").useSharedValue(index);
  const obj6 = require("../../../../_runtime/metro/01661__.js");
  const sharedValue5 = require("../../../../_runtime/metro/01661__.js").useSharedValue(initialOffset.x);
  const obj7 = require("../../../../_runtime/metro/01661__.js");
  const sharedValue6 = require("../../../../_runtime/metro/01661__.js").useSharedValue(initialOffset.y);
  const obj8 = require("../../../../_runtime/metro/01661__.js");
  const sharedValue7 = require("../../../../_runtime/metro/01661__.js").useSharedValue(initialOffset);
  const obj9 = require("../../../../_runtime/metro/01661__.js");
  const sharedValue8 = require("../../../../_runtime/metro/01661__.js").useSharedValue(1);
  items = [
    c4,
    orderShared,
    id,
    require("ReorderUtils").moveItem,
    getSlotForPosition,
    sharedValue5,
    sharedValue6,
    require("../../../../_runtime/metro/01714__.js").scheduleOnRN,
    require("HapticUtils").triggerHapticFeedback,
    require("HapticUtils").HapticFeedbackTypes,
  ];
  _require = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21] = items;
  function useReorderableItemTsx1() {
    value = _undefined.get();
    const index = value.indexOf(c1);
    if (index >= 0) {
      const value2 = _undefined5.get();
      const tmp9 = _undefined3(value, index, _undefined4(value2, _undefined6.get(), value, index));
      if (tmp9 !== value) {
        const result = _undefined.set(tmp9);
        _undefined7(c7, _undefined9.DRAG_AND_DROP_MOVE);
      }
    }
  }
  let items1 = [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21];
  useReorderableItemTsx1.__closure = items1;
  useReorderableItemTsx1.__workletHash = 1422835521762;
  useReorderableItemTsx1.__initData = tmp12;
  let items2 = [id, orderShared, getSlotForPosition, sharedValue5, sharedValue6];
  const callback = noop.useCallback(useReorderableItemTsx1, items2);
  const obj10 = require("../../../../_runtime/metro/01661__.js");
  let items3 = [c5, id.scrollOffset];
  [tmp23, tmp24] = items3;
  function useReorderableItemTsx2() {
    return _undefined.get();
  }
  let items4 = [tmp24];
  useReorderableItemTsx2.__closure = items4;
  useReorderableItemTsx2.__workletHash = 16456828748263;
  useReorderableItemTsx2.__initData = tmp23;
  let items5 = [c6, sharedValue, sharedValue6, callback];
  _require = undefined;
  [tmp25, tmp26, tmp27, tmp28] = items5;
  function useReorderableItemTsx3(arg0, arg1) {
    value = null != arg1;
    if (value) {
      value = _undefined.get();
    }
    if (value) {
      const result = _undefined2.set(_undefined2.get() + (arg0 - arg1));
      _undefined3();
    }
  }
  let items6 = [tmp26, tmp27, tmp28];
  useReorderableItemTsx3.__closure = items6;
  useReorderableItemTsx3.__workletHash = 7441261886422;
  useReorderableItemTsx3.__initData = tmp25;
  const animatedReaction = require("../../../../_runtime/metro/01661__.js").useAnimatedReaction(
    useReorderableItemTsx2,
    useReorderableItemTsx3,
  );
  const tmpResult = require("../../../../_runtime/metro/01661__.js");
  let items7 = [c7, sharedValue1, sharedValue, orderShared, id, getOffsetForSlot, axes, sharedValue5, sharedValue6];
  dependencyMap = undefined;
  noop = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38] = items7;
  function useReorderableItemTsx4() {
    if (_undefined.get()) {
      if (!_undefined2.get()) {
        value = _undefined3.get();
        const index = value.indexOf(c3);
        if (index < 0) {
          return true;
        } else {
          const point = _undefined5(index, value);
          let tmp7 = "xy" !== c5;
          if (!tmp7) {
            tmp7 = _undefined7.get() === point.x;
          }
          if (tmp7) {
            tmp7 = _undefined8.get() === point.y;
          }
          return tmp7;
        }
      }
    }
    return false;
  }
  let items8 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38];
  useReorderableItemTsx4.__closure = items8;
  useReorderableItemTsx4.__workletHash = 15749295697030;
  useReorderableItemTsx4.__initData = tmp30;
  let items9 = [c8, sharedValue1];
  _require = undefined;
  [tmp39, tmp40] = items9;
  function useReorderableItemTsx5(arg0) {
    if (arg0) {
      const result = _undefined.set(false);
    }
  }
  let items10 = [tmp40];
  useReorderableItemTsx5.__closure = items10;
  useReorderableItemTsx5.__workletHash = 16996935127499;
  useReorderableItemTsx5.__initData = tmp39;
  const animatedReaction1 = require("../../../../_runtime/metro/01661__.js").useAnimatedReaction(
    useReorderableItemTsx4,
    useReorderableItemTsx5,
  );
  let items11 = [
    id,
    axes,
    liftScale,
    callback,
    scrollRef,
    getOffsetForSlot,
    onCommitOrder,
    onMove,
    orderShared,
    isAnyDragActive,
    sharedValue,
    sharedValue1,
    sharedValue2,
    sharedValue3,
    sharedValue4,
    sharedValue7,
    autoScrollSpeed,
    sharedValue5,
    sharedValue6,
    sharedValue8,
  ];
  const memo = obj4.useMemo(() => {
    items = [
      _undefined10,
      c4,
      sharedValue,
      sharedValue2,
      sharedValue4,
      c3,
      c0,
      sharedValue7,
      sharedValue5,
      sharedValue6,
      _mod1661.measure,
      c5,
      sharedValue3,
      c2,
      sharedValue8,
      timing_timing.withTiming,
      timingPresets.timingStandard,
      _mod1714.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      HapticUtils.HapticFeedbackTypes,
    ];
    c1 = undefined;
    c6 = undefined;
    [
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
      tmp33,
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
        let tmp20 = null;
        if (null != tmp17) {
          ({ pageY: obj3.pageY, height: obj3.height } = tmp17);
          tmp20 = { pageY: null, height: null };
          const obj2 = { pageY: null, height: null };
        }
        const result5 = _undefined12.set(tmp20);
        if (null != c12) {
          const result6 = _undefined13.set(_undefined14(tmp22, c15));
        }
        _undefined16(c17, _undefined18.DRAG_AND_DROP_START);
      }
    }
    const items1 = [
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
      tmp33,
    ];
    handleStart.__closure = items1;
    handleStart.__workletHash = 6899182636775;
    handleStart.__initData = tmp14;
    const items2 = [
      _undefined11,
      sharedValue2,
      c1,
      sharedValue5,
      sharedValue6,
      callback,
      c6,
      useReorderAutoScroll.getAutoScrollSpeed,
      sharedValue3,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44] = items2;
    function handleChange(arg0, changeX) {
      if (_undefined.get() === arg0) {
        if ("xy" === c1) {
          const result = _undefined3.set(_undefined3.get() + changeX.changeX);
        }
        const result1 = _undefined4.set(_undefined4.get() + changeX.changeY);
        _undefined5();
        const result2 = _undefined6.set(_undefined7(changeX.absoluteY, _undefined8.get()));
      }
    }
    const items3 = [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44];
    handleChange.__closure = items3;
    handleChange.__workletHash = 13368674456596;
    handleChange.__initData = tmp36;
    const items4 = [
      _undefined12,
      sharedValue2,
      c6,
      sharedValue3,
      sharedValue4,
      c3,
      c0,
      ReorderUtils.moveItem,
      c7,
      sharedValue1,
      c1,
      sharedValue5,
      timing_timing.withTiming,
      timingPresets.timingStandard,
      sharedValue6,
      c2,
      sharedValue8,
      sharedValue,
      c4,
      _mod1714.scheduleOnRN,
      HapticUtils.triggerHapticFeedback,
      HapticUtils.HapticFeedbackTypes,
      onCommitOrder,
      onMove,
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
    c22 = undefined;
    [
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
      tmp65,
      tmp66,
      tmp67,
      tmp68,
    ] = items4;
    function handleFinalize(arg0, arg1) {
      if (_undefined.get() === arg0) {
        const result = _undefined.set(null);
        const result1 = _undefined2.set(0);
        const result2 = _undefined3.set(null);
        value = _undefined4.get();
        const value2 = _undefined5.get();
        const index = value2.indexOf(id);
        let tmp = !arg1;
        if (!arg1) {
          tmp = index >= 0;
        }
        if (tmp) {
          tmp = value >= 0;
        }
        if (tmp) {
          tmp = index !== value;
        }
        let tmp2 = index;
        let tmp3 = value2;
        if (tmp) {
          const tmp5 = _undefined7(value2, index, value);
          const result3 = _undefined5.set(tmp5);
          tmp2 = value;
          tmp3 = tmp5;
        }
        if (tmp2 >= 0) {
          const point = _undefined8(tmp2, tmp3);
          const result4 = _undefined9.set(true);
          if ("xy" === c9) {
            const result5 = _undefined11.set(_undefined12(point.x, c12));
          }
          const result6 = _undefined13.set(_undefined12(point.y, c12));
        }
        if (null != c14) {
          const result7 = _undefined15.set(_undefined12(1, c12));
        }
        const result8 = _undefined16.set(false);
        const result9 = _undefined17.set(false);
        _undefined18(c19, _undefined19.DRAG_AND_DROP_END);
        let tmp32 = !arg1;
        if (arg1) {
          tmp32 = tmp2 < 0;
        }
        if (!tmp32) {
          tmp32 = tmp2 === value;
        }
        if (!tmp32) {
          if (null != c21) {
            const obj2 = { id, fromIndex: value, toIndex: tmp2 };
            _undefined18(tmp33, tmp3, obj2);
          } else {
            let tmp35 = null != c22;
            if (tmp35) {
              tmp35 = value >= 0;
            }
            if (tmp35) {
              _undefined18(c22, value, tmp2);
            }
          }
        }
      }
    }
    const items5 = [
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
      tmp65,
      tmp66,
      tmp67,
      tmp68,
    ];
    handleFinalize.__closure = items5;
    handleFinalize.__workletHash = 12769904275426;
    handleFinalize.__initData = tmp45;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const withRefResult = Gesture.Pan().withRef(_undefined14);
    const items6 = [closure_12];
    [tmp70] = items6;
    function useReorderableItemTsx9(arg0, activate) {
      activate.activate();
    }
    useReorderableItemTsx9.__workletHash = 15849234009874;
    useReorderableItemTsx9.__initData = tmp70;
    const manualActivationResult = Gesture.Pan().withRef(_undefined14).manualActivation(true);
    const items7 = [_undefined13, handleStart];
    [tmp71, tmp72] = items7;
    function useReorderableItemTsx10() {
      _undefined("handle");
    }
    const items8 = [tmp72];
    useReorderableItemTsx10.__closure = items8;
    useReorderableItemTsx10.__workletHash = 9347857162828;
    useReorderableItemTsx10.__initData = tmp71;
    const onTouchesDownResult = Gesture.Pan()
      .withRef(_undefined14)
      .manualActivation(true)
      .onTouchesDown(useReorderableItemTsx9);
    const items9 = [_undefined14, handleChange];
    [tmp73, tmp74] = items9;
    function useReorderableItemTsx11(arg0) {
      _undefined("handle", arg0);
    }
    const items10 = [tmp74];
    useReorderableItemTsx11.__closure = items10;
    useReorderableItemTsx11.__workletHash = 11147393260993;
    useReorderableItemTsx11.__initData = tmp73;
    const onStartResult = Gesture.Pan()
      .withRef(_undefined14)
      .manualActivation(true)
      .onTouchesDown(useReorderableItemTsx9)
      .onStart(useReorderableItemTsx10);
    const items11 = [_undefined15, handleFinalize];
    [tmp75, tmp76] = items11;
    function useReorderableItemTsx12(arg0, arg1) {
      _undefined("handle", arg1);
    }
    const items12 = [tmp76];
    useReorderableItemTsx12.__closure = items12;
    useReorderableItemTsx12.__workletHash = 665458889789;
    useReorderableItemTsx12.__initData = tmp75;
    const onChangeResult = Gesture.Pan()
      .withRef(_undefined14)
      .manualActivation(true)
      .onTouchesDown(useReorderableItemTsx9)
      .onStart(useReorderableItemTsx10)
      .onChange(useReorderableItemTsx11);
    const Gesture2 = LegacyBaseButton.Gesture;
    const onFinalizeResult = Gesture.Pan()
      .withRef(_undefined14)
      .manualActivation(true)
      .onTouchesDown(useReorderableItemTsx9)
      .onStart(useReorderableItemTsx10)
      .onChange(useReorderableItemTsx11)
      .onFinalize(useReorderableItemTsx12);
    let result = Gesture2.Pan().activateAfterLongPress(100);
    let result1 = result.requireExternalGestureToFail(_undefined14);
    const items13 = [_undefined16, handleStart];
    [tmp78, tmp79] = items13;
    function useReorderableItemTsx13() {
      _undefined("hold");
    }
    const items14 = [tmp79];
    useReorderableItemTsx13.__closure = items14;
    useReorderableItemTsx13.__workletHash = 7532063149770;
    useReorderableItemTsx13.__initData = tmp78;
    const PanResult1 = Gesture2.Pan();
    const items15 = [_undefined17, handleChange];
    [tmp80, tmp81] = items15;
    function useReorderableItemTsx14(arg0) {
      _undefined("hold", arg0);
    }
    const items16 = [tmp81];
    useReorderableItemTsx14.__closure = items16;
    useReorderableItemTsx14.__workletHash = 48266534433;
    useReorderableItemTsx14.__initData = tmp80;
    const onStartResult1 = result1.onStart(useReorderableItemTsx13);
    const items17 = [_undefined18, handleFinalize];
    c0 = undefined;
    [tmp82, tmp83] = items17;
    function useReorderableItemTsx15(arg0, arg1) {
      _undefined("hold", arg1);
    }
    const items18 = [tmp83];
    useReorderableItemTsx15.__closure = items18;
    useReorderableItemTsx15.__workletHash = 10722522343999;
    useReorderableItemTsx15.__initData = tmp82;
    const onChangeResult1 = result1.onStart(useReorderableItemTsx13).onChange(useReorderableItemTsx14);
    return {
      holdGesture: result1
        .onStart(useReorderableItemTsx13)
        .onChange(useReorderableItemTsx14)
        .onFinalize(useReorderableItemTsx15),
      handleGesture: onFinalizeResult,
    };
  }, items11);
  let items12 = [];
  ({ holdGesture, handleGesture } = memo);
  if (index > 0) {
    const obj11 = { name: "moveup", label: null };
    const intl = tmp(1114).intl;
    obj11.label = intl.string(tmp(1114).t.eR2XSh);
    items12.push(obj11);
  }
  if (index < id.count - 1) {
    const obj12 = { name: "movedown", label: null };
    const intl2 = tmp(1114).intl;
    obj12.label = intl2.string(tmp(1114).t.wWi0DL);
    items12.push(obj12);
  }
  return {
    holdGesture,
    handleGesture,
    isDragging: sharedValue,
    isDropping: sharedValue1,
    positionX: sharedValue5,
    positionY: sharedValue6,
    dragOrigin: sharedValue7,
    scale: sharedValue8,
    accessibilityActions: items12,
    onAccessibilityAction: function handleAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      if ("moveup" === actionName) {
        value = _undefined4.get();
        const index = value.indexOf(id);
        let num2 = 1;
        if (tmp) {
          num2 = -1;
        }
        const clampResult = _mod1661.clamp(index + num2, 0, value.length - 1);
        if (index >= 0) {
          if (index !== clampResult) {
            const tmp4Result = ReorderUtils;
            const result = _undefined4.set(ReorderUtils.moveItem(value, index, clampResult));
            if (null != onCommitOrder) {
              const obj3 = { id, fromIndex: index, toIndex: clampResult };
            } else if (onMove != null) {
              onMove(index, clampResult);
            }
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            AccessibilityAnnouncer.announce(_undefined9(index + 1, clampResult + 1));
            const moveItemResult = ReorderUtils.moveItem(value, index, clampResult);
          }
        }
      }
    },
  };
}
