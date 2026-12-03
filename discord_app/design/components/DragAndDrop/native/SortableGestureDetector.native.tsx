// discord_app/design/components/DragAndDrop/native/SortableGestureDetector.native.tsx
import _mod1709 from "../../../../../_runtime/metro/01709__.js";
import LegacyBaseButton from "../../../../../_runtime/06923_LegacyBaseButton.js";
import roundToNearestPixelDefault from "../../../../modules/voice_panel/native/utils/roundToNearestPixel.tsx";
import SortableHaptics from "SortableHaptics.native.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let c7 = 160;
let closure_8 = {
  code: "(function SortableGestureDetectorNativeTsx1(touch){let[measure,scrollerRef,dragRegion]=this.__closure;const layout=measure(scrollerRef);if(layout==null)return;const pageX=touch!=null?touch.absoluteX-touch.x:layout.pageX;const pageY=touch!=null?touch.absoluteY-touch.y:layout.pageY;dragRegion.set({top:pageY,bottom:pageY+layout.height,left:pageX,right:pageX+layout.width,height:layout.height,width:layout.width});})",
};
let closure_9 = {
  code: "(function registerItem_SortableGestureDetectorNativeTsx2(id,layout,disabled,recyclerKey){let[panItems]=this.__closure;panItems.current.set(id,{layout:layout,disabled:disabled,recyclerKey:recyclerKey});})",
};
let closure_10 = {
  code: "(function unregisterItem_SortableGestureDetectorNativeTsx3(id){let[panItems]=this.__closure;panItems.current.delete(id);})",
};
let closure_11 = {
  code: "(function SortableGestureDetectorNativeTsx4(absoluteX,absoluteY){let[panItems,dragSource,scrollPosition,dragRegion]=this.__closure;var _dragSource$get$id,_dragSource$get,_dragSource$get$heigh,_dragSource$get2;const listHeightAdjustment=panItems.current.has((_dragSource$get$id=(_dragSource$get=dragSource.get())===null||_dragSource$get===void 0?void 0:_dragSource$get.id)!==null&&_dragSource$get$id!==void 0?_dragSource$get$id:'')?0:(_dragSource$get$heigh=(_dragSource$get2=dragSource.get())===null||_dragSource$get2===void 0?void 0:_dragSource$get2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:0;const currentScrollPosition=scrollPosition.get();const top=absoluteY-dragRegion.get().top;const left=absoluteX-dragRegion.get().left;for(const[id,{layout:layout,disabled:disabled,recyclerKey:recyclerKey}]of panItems.current.entries()){if(layout.top<=top+currentScrollPosition+listHeightAdjustment&&layout.bottom>=top+currentScrollPosition+listHeightAdjustment&&layout.left<=left&&layout.right>=left){const overPercentageX=(left-layout.left)/layout.width;const overPercentageY=(top-(layout.top-currentScrollPosition))/layout.height;return{id:id,...layout,overPercentageX:overPercentageX,overPercentageY:overPercentageY,disabled:disabled,recyclerKey:recyclerKey};}}return null;})",
};
let closure_12 = {
  code: "(function SortableGestureDetectorNativeTsx5({timeSincePreviousFrame:timeSincePreviousFrame}){let[gestureState,pushScrollAccumulatedTime,MS_PER_FRAME_60FPS,pushScroll,scrollTo,scrollerRef,roundToNearestPixel,scrollPosition]=this.__closure;if(timeSincePreviousFrame==null||timeSincePreviousFrame<=0||gestureState.get().mode!=='drag'){return;}pushScrollAccumulatedTime.set(pushScrollAccumulatedTime.get()+timeSincePreviousFrame);if(pushScrollAccumulatedTime.get()<MS_PER_FRAME_60FPS){return;}const scrollSpeed=1000*pushScroll.get();const timeInSeconds=pushScrollAccumulatedTime.get()/1000;pushScrollAccumulatedTime.set(0);scrollTo(scrollerRef,0,Math.max(roundToNearestPixel(scrollPosition.get()+timeInSeconds*scrollSpeed),0),false);})",
};
let closure_13 = {
  code: "(function SortableGestureDetectorNativeTsx6(event,manager){let[updateDragRegion,gestureState,dragRegion,scheduleOnRN,handleTouchesDown]=this.__closure;var _touch$absoluteY;const touch=event.changedTouches[0];updateDragRegion(touch);const pointerY=(_touch$absoluteY=touch===null||touch===void 0?void 0:touch.absoluteY)!==null&&_touch$absoluteY!==void 0?_touch$absoluteY:0;if(touch==null||gestureState.get().mode==='cancel'||pointerY<dragRegion.get().top||pointerY>dragRegion.get().bottom){manager.fail();}else if(event.changedTouches.length===1){scheduleOnRN(handleTouchesDown,touch.absoluteX,touch.absoluteY);}})",
};
let closure_14 = {
  code: "(function SortableGestureDetectorNativeTsx7(event,manager){let[gestureState]=this.__closure;if(gestureState.get().mode==='cancel'){manager.fail();}})",
};
let closure_15 = {
  code: "(function SortableGestureDetectorNativeTsx8({absoluteX:absoluteX,absoluteY:absoluteY}){let[gestureState,scheduleOnRN,handleLongPress]=this.__closure;if(gestureState.get().mode!=='cancel'){scheduleOnRN(handleLongPress,absoluteX,absoluteY);}})",
};
let closure_16 = {
  code: "(function SortableGestureDetectorNativeTsx9(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='cancel'||gestureState.get().mode==='pressed'){scheduleOnRN(handleGestureEnd,'cancel');}})",
};
let closure_17 = {
  code: "(function SortableGestureDetectorNativeTsx10(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==null||gestureState.get().mode==='cancel'){scheduleOnRN(handleGestureEnd,'cancel');}})",
};
let closure_18 = {
  code: "(function SortableGestureDetectorNativeTsx11(event,manager){let[gestureState,hasContextMenu,PAN_MINIMUM_DISTANCE,scheduleOnRN,handleDrag]=this.__closure;const touch=event.changedTouches[0];const _gestureState=gestureState.get();if(touch==null||_gestureState.mode==='cancel'){manager.fail();return;}if(_gestureState.mode!=='pressed')return;const diffX=touch.absoluteX-_gestureState.initialX;const absDiffY=Math.abs(touch.absoluteY-_gestureState.absoluteY);if(hasContextMenu&&diffX>PAN_MINIMUM_DISTANCE&&diffX>absDiffY){gestureState.set({..._gestureState,mode:'contextmenu',absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();}else if(absDiffY>PAN_MINIMUM_DISTANCE||diffX>PAN_MINIMUM_DISTANCE){gestureState.set({..._gestureState,mode:'drag',initialX:touch.absoluteX,initialY:touch.absoluteY,absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();scheduleOnRN(handleDrag,touch.absoluteX,touch.absoluteY);}})",
};
let closure_19 = {
  code: "(function SortableGestureDetectorNativeTsx12({absoluteX:absoluteX,absoluteY:absoluteY}){let[gestureState,dragRegion,listInsets,GESTURE_ACCELERATION_RANGE,scheduleOnRN,handleDrag]=this.__closure;if(gestureState.get().mode==='drag'){if(absoluteX!==gestureState.get().absoluteX||absoluteY!==gestureState.get().absoluteY){let{initialY:initialY,initialX:initialX}=gestureState.get();const minPushRange=dragRegion.get().top+listInsets.top+GESTURE_ACCELERATION_RANGE;const maxPushRange=dragRegion.get().bottom-listInsets.bottom-GESTURE_ACCELERATION_RANGE;if(initialY<minPushRange&&absoluteY>initialY){initialY=absoluteY;}else if(initialY>maxPushRange&&absoluteY<initialY){initialY=absoluteY;}gestureState.set({...gestureState.get(),absoluteX:absoluteX,absoluteY:absoluteY,initialY:initialY,initialX:initialX});scheduleOnRN(handleDrag,absoluteX,absoluteY);}}})",
};
let closure_20 = {
  code: "(function SortableGestureDetectorNativeTsx13(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='drag'){scheduleOnRN(handleGestureEnd,'drop');}else{scheduleOnRN(handleGestureEnd,'cancel');}})",
};
let closure_21 = {
  code: "(function SortableGestureDetectorNativeTsx14(){let[scheduleOnRN,handleGestureEnd]=this.__closure;scheduleOnRN(handleGestureEnd,'cancel');})",
};
let size = fn(2);
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableGestureDetector.native.tsx");

export function SortableGestureDetector(simultaneousWith) {
  simultaneousWith = simultaneousWith.simultaneousWith;
  let _require = simultaneousWith;
  ({ listInsets, fastListRef } = simultaneousWith);
  const onDragEnd = simultaneousWith.onDragEnd;
  c8 = undefined;
  let callback;
  let registerItem;
  let unregisterItem;
  let callback1;
  let frameCallback;
  let callback3;
  let callback4;
  let callback5;
  let callback6;
  let callback7;
  ({ children, renderDragPreview } = simultaneousWith);
  const animatedRef = require("../../../../../_runtime/metro/01656__.js").useAnimatedRef();
  c3 = animatedRef;
  let obj = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue = require("../../../../../_runtime/metro/01656__.js").useSharedValue(
    require("SortableListContext").INITIAL_GESTURE_STATE,
  );
  noop = sharedValue;
  let obj2 = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01656__.js").useSharedValue(0);
  c5 = sharedValue1;
  let obj4 = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01656__.js").useSharedValue(0);
  c6 = sharedValue2;
  let obj5 = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue3 = require("../../../../../_runtime/metro/01656__.js").useSharedValue(0);
  c7 = sharedValue3;
  let obj6 = require("../../../../../_runtime/metro/01656__.js");
  noop.useRef(new Map());
  const map = new Map();
  [tmp10, c8] = c3(noop.useState(null), 2);
  const tmp9 = c3(noop.useState(null), 2);
  const sharedValue4 = require("../../../../../_runtime/metro/01656__.js").useSharedValue(null);
  let obj8 = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue5 = require("../../../../../_runtime/metro/01656__.js").useSharedValue(null);
  let obj9 = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue6 = require("../../../../../_runtime/metro/01656__.js").useSharedValue(null);
  const rect = { top: 0, bottom: 0 };
  let merged = Object.assign(listInsets);
  c13 = false;
  let tmp15 = "drag" === sharedValue.get().mode;
  closure_14 = tmp15;
  const obj10 = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue7 = require("../../../../../_runtime/metro/01656__.js").useSharedValue(false);
  ref = noop.useRef(-1);
  const obj12 = require("../../../../../_runtime/metro/01656__.js");
  const sharedValue8 = require("../../../../../_runtime/metro/01656__.js").useSharedValue({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    height: 0,
    width: 0,
  });
  items = [fastListRef, tmp15];
  const effect = noop.useEffect(() => {
    if (null != _undefined2) {
      const current = _undefined2.current;
      if (current != null) {
        current.setDisableRecycling(closure_14);
      }
    }
  }, items);
  let items1 = [c8, require("../../../../../_runtime/metro/01656__.js").measure, animatedRef, sharedValue8];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp19, tmp20, tmp21, tmp22] = items1;
  class SortableGestureDetectorNativeTsx1 {
    constructor(arg0) {
      width = closure_0(closure_1);
      if (null == width) {
        return;
      } else {
        set = simultaneousWith;
        if (null != simultaneousWith) {
          pageX = set.absoluteX - set.x;
        } else {
          pageX = width.pageX;
        }
        if (null != set) {
          pageY = set.absoluteY - set.y;
        } else {
          pageY = width.pageY;
        }
        tmp = closure_2;
        set = closure_2.set;
        size = { top: null, bottom: null, left: null, right: null, height: null, width: null };
        size.top = pageY;
        size.bottom = pageY + width.height;
        size.left = pageX;
        size.right = pageX + width.width;
        ({ height: obj.height, width } = width);
        size.width = width;
        result = set(size);
      }
      return;
    }
  }
  let items2 = [tmp20, tmp21, tmp22];
  SortableGestureDetectorNativeTsx1.__closure = items2;
  SortableGestureDetectorNativeTsx1.__workletHash = 14483296439452;
  SortableGestureDetectorNativeTsx1.__initData = tmp19;
  let items3 = [sharedValue8, animatedRef];
  callback = noop.useCallback(SortableGestureDetectorNativeTsx1, items3);
  const effect1 = obj7.useEffect(() => {
    _mod1709.scheduleOnUI(callback);
  });
  let items4 = [sharedValue4, ref];
  [tmp25, tmp26] = items4;
  registerItem = function registerItem(arg0, layout, disabled, recyclerKey) {
    const current = _undefined.current;
    const result = current.set(arg0, { layout, disabled, recyclerKey });
  };
  let items5 = [tmp26];
  registerItem.__closure = items5;
  registerItem.__workletHash = 9545515542400;
  registerItem.__initData = tmp25;
  let items6 = [sharedValue5, ref];
  _require = undefined;
  [tmp27, tmp28] = items6;
  unregisterItem = function unregisterItem(arg0) {
    const current = _undefined.current;
    current.delete(arg0);
  };
  let items7 = [tmp28];
  unregisterItem.__closure = items7;
  unregisterItem.__workletHash = 14005351669045;
  unregisterItem.__initData = tmp27;
  let items8 = [sharedValue6, ref, sharedValue4, sharedValue1, sharedValue8];
  closure_129_0 = undefined;
  closure_129_1 = undefined;
  closure_129_2 = undefined;
  closure_129_3 = undefined;
  [tmp29, tmp30, tmp31, tmp32, tmp33] = items8;
  class SortableGestureDetectorNativeTsx4 {
    constructor(arg0, arg1) {
      current = closure_0.current;
      obj = closure_1;
      tmp = closure_0;
      value = closure_1.get();
      str = undefined;
      if (value != null) {
        str = value.id;
      }
      if (str == null) {
        str = "";
      }
      num = 0;
      if (!current.has(str)) {
        value1 = obj.get();
        num2 = undefined;
        if (value1 != null) {
          num2 = value1.height;
        }
        if (num2 == null) {
          num2 = 0;
        }
        num = num2;
      }
      value2 = closure_2.get();
      diff = arg1 - closure_3.get().top;
      diff1 = simultaneousWith - closure_3.get().left;
      current2 = tmp.current;
      entries = current2.entries();
      obj2 = entries[Symbol.iterator]();
      while (obj2 !== undefined) {
        tmp9 = closure_3;
        tmp10 = closure_3(tmp8, 2);
        layout = tmp10[1].layout;
        size = layout;
        if (layout.top <= diff + value2 + num) {
          tmp14 = layout;
          if (size.bottom >= diff + value2 + num) {
            tmp15 = layout;
            if (size.left <= diff1) {
              tmp16 = layout;
              if (size.right >= diff1) {
                tmp17 = layout;
                obj1 = { id: null };
                obj1.id = tmp11;
                tmp20 = obj1;
                tmp21 = size;
                result = (diff1 - size.left) / size.width;
                result1 = (diff - (size.top - value2)) / size.height;
                merged = Object.assign(layout);
                obj1.overPercentageX = result;
                obj1.overPercentageY = result1;
                obj1.disabled = tmp12;
                obj1.recyclerKey = tmp13;
                tmp23 = obj2;
                obj2.return();
                return obj1;
              }
            }
          }
        }
        continue;
      }
      return null;
    }
  }
  let items9 = [tmp30, tmp31, tmp32, tmp33];
  SortableGestureDetectorNativeTsx4.__closure = items9;
  SortableGestureDetectorNativeTsx4.__workletHash = 5777862941261;
  SortableGestureDetectorNativeTsx4.__initData = tmp29;
  let items10 = [sharedValue8, sharedValue4, sharedValue1];
  callback1 = obj7.useCallback(SortableGestureDetectorNativeTsx4, items10);
  const obj13 = require("../../../../../_runtime/metro/01656__.js");
  let items11 = [
    rect,
    sharedValue,
    sharedValue3,
    16.666666666666668,
    sharedValue2,
    require("../../../../../_runtime/metro/01656__.js").scrollTo,
    animatedRef,
    roundToNearestPixelDefault,
    sharedValue1,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43] = items11;
  class SortableGestureDetectorNativeTsx5 {
    constructor(arg0) {
      timeSincePreviousFrame = simultaneousWith.timeSincePreviousFrame;
      if (null != timeSincePreviousFrame) {
        num3 = 0;
        if (timeSincePreviousFrame > 0) {
          tmp12 = closure_0;
          str = "drag";
          if ("drag" === closure_0.get().mode) {
            obj = closure_1;
            result = closure_1.set(closure_1.get() + timeSincePreviousFrame);
            tmp14 = closure_2;
            if (closure_1.get() >= closure_2) {
              tmp = closure_3;
              num = 1000;
              result1 = 1000 * closure_3.get();
              result2 = obj.get() / 1000;
              result3 = obj.set(0);
              tmp5 = closure_4;
              tmp6 = closure_5;
              tmp7 = globalThis;
              _Math = Math;
              tmp8 = closure_6;
              tmp9 = closure_7;
              flag = false;
              tmp10 = closure_5;
              num2 = 0;
              tmp11 = closure_4(closure_5, 0, Math.max(closure_6(closure_7.get() + result2 * result1), 0), false);
            }
          }
        }
      }
      return;
    }
  }
  let items12 = [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43];
  SortableGestureDetectorNativeTsx5.__closure = items12;
  SortableGestureDetectorNativeTsx5.__workletHash = 3244843828194;
  SortableGestureDetectorNativeTsx5.__initData = tmp35;
  frameCallback = require("../../../../../_runtime/metro/01656__.js").useFrameCallback(
    SortableGestureDetectorNativeTsx5,
    false,
  );
  let items13 = [sharedValue1, sharedValue7];
  let items14 = [sharedValue, callback1];
  const callback2 = obj7.useCallback((nativeEvent) => {
    if (null != nativeEvent.nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      const contentOffset = nativeEvent.contentOffset;
      ({ layoutMeasurement, contentSize } = nativeEvent);
      if (scrollPosition.get() !== contentOffset.y) {
        let result = scrollPosition.set(contentOffset.y);
        if (!tmp) {
          const result1 = sharedValue7.set(true);
          const _clearTimeout = clearTimeout;
          clearTimeout(ref.current);
          const _setTimeout = setTimeout;
          ref.current = setTimeout(() => {
            const result = sharedValue7.set(false);
          }, 1000);
        }
        tmp = contentOffset.y < 50 || layoutMeasurement.height + contentOffset.y + 50 >= contentSize.height;
      }
    }
  }, items13);
  callback3 = obj7.useCallback((arg0, arg1) => {
    const tmp = callback1(arg0, arg1);
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    if (null == id) {
      if (null == gestureState.get().mode) {
        const obj2 = {};
        const merged = Object.assign(gestureState.get());
        obj2.mode = "cancel";
        const result = gestureState.set(obj2);
      }
    }
  }, items14);
  let items15 = [sharedValue, sharedValue4, sharedValue5, sharedValue6, sharedValue1, callback1];
  callback4 = obj7.useCallback((initialX, initialY) => {
    const tmp = callback1(initialX, initialY);
    if (null != tmp) {
      const obj2 = { mode: "pressed", initialY, initialX, absoluteY: initialY, absoluteX: initialX };
      const result = gestureState.set(obj2);
      _undefined7(tmp.id);
      const result1 = sharedValue4.set(tmp);
      const result2 = sharedValue5.set(null);
      if (!tmp.disabled) {
        const obj3 = {};
        const merged = Object.assign(tmp);
        obj3.state = "self";
        obj3.pageY = tmp.top - scrollPosition.get();
        const result3 = sharedValue6.set(obj3);
      }
      SortableHaptics.longPressHaptic();
    } else {
      const obj = {};
      const merged1 = Object.assign(gestureState.get());
      obj.mode = null;
      const result4 = gestureState.set(obj);
    }
  }, items15);
  let items16 = [sharedValue4, sharedValue6];
  callback5 = obj7.useCallback(() => {
    _undefined7(null);
    const result = sharedValue6.set(null);
    const result1 = sharedValue4.set(null);
  }, items16);
  let items17 = [
    sharedValue2,
    sharedValue3,
    frameCallback,
    sharedValue,
    sharedValue4,
    sharedValue5,
    sharedValue6,
    onDragEnd,
    callback5,
  ];
  callback6 = obj7.useCallback((arg0) => {
    const result = _undefined5.set(0);
    const result1 = _undefined6.set(0);
    if (frameCallback.isActive) {
      frameCallback.setActive(false);
    }
    if ("cancel" === arg0) {
      if (c2 != null) {
        value = sharedValue4.get();
        let id;
        if (value != null) {
          id = value.id;
        }
        const obj2 = { canceled: true, id, targetId: null, targetPosition: "self" };
        const value8 = sharedValue5.get();
        let id1;
        if (value8 != null) {
          id1 = value8.id;
        }
        obj2.targetId = id1;
        tmp4(obj2);
      }
      callback5();
    }
    if ("drop" === arg0) {
      if (null != sharedValue4.get()) {
        if (null != sharedValue5.get()) {
          const value9 = sharedValue5.get();
          state = undefined;
          if (value9 != null) {
            state = value9.state;
          }
          if ("self" !== state) {
            const value10 = sharedValue5.get();
            let state1;
            if (value10 != null) {
              state1 = value10.state;
            }
            if ("disabled" !== state1) {
              if (c2 != null) {
                const value11 = sharedValue4.get();
                let id2;
                if (value11 != null) {
                  id2 = value11.id;
                }
                const obj5 = { canceled: false, id: id2, targetId: null, targetPosition: null };
                const value12 = sharedValue6.get();
                let id3;
                if (value12 != null) {
                  id3 = value12.id;
                }
                obj5.targetId = id3;
                const value13 = sharedValue6.get();
                state2 = undefined;
                if (value13 != null) {
                  state2 = value13.state;
                }
                obj5.targetPosition = state2;
                tmp21(obj5);
              }
              SortableHaptics.dragAndDropHaptic("end");
            }
            const result2 = sharedValue5.set(null);
            const value14 = gestureState.get();
            if (null != value14.mode) {
              const obj9 = {};
              const merged = Object.assign(value14);
              obj9.mode = null;
              const result3 = gestureState.set(obj9);
            }
          }
        }
      }
    }
    callback5();
  }, items17);
  const items18 = [
    sharedValue7,
    sharedValue1,
    sharedValue8,
    sharedValue4,
    sharedValue5,
    sharedValue6,
    sharedValue,
    sharedValue2,
    sharedValue3,
    frameCallback,
    callback1,
    ,
  ];
  ({ top: arr19[11], bottom: arr19[12] } = rect);
  callback7 = obj7.useCallback((arg0, arg1) => {
    if (null != sharedValue4.get()) {
      value = gestureState.get();
      const sum = sharedValue8.get().top + rect.top + _undefined6;
      const diff = sharedValue8.get().bottom - rect.bottom - _undefined6;
      if (arg1 < sum) {
        const _Math4 = Math;
        const _Math5 = Math;
        const _Math6 = Math;
        let num2 = -1 * Math.max(Math.min(Math.min(value.initialY, sum) - arg1, _undefined6) / _undefined6, 0);
      } else {
        num2 = 0;
        if (arg1 > diff) {
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          num2 = Math.max(Math.min(arg1 - Math.max(value.initialY, diff), _undefined6) / _undefined6, 0);
        }
      }
      const result = _undefined5.set(num2);
      let isActive = 0 === num2;
      if (isActive) {
        if (frameCallback.isActive) {
          const result1 = _undefined6.set(0);
          frameCallback.setActive(false);
        }
        const tmp13 = callback1(arg0, arg1);
        if (null != tmp13) {
          if (!tmp13.disabled) {
            if (!sharedValue7.get()) {
              const value4 = sharedValue4.get();
              let id;
              if (value4 != null) {
                id = value4.id;
              }
              if (id === tmp13.id) {
                const obj4 = {};
                const merged = Object.assign(tmp13);
                obj4.state = "self";
                obj4.pageY = tmp13.top - scrollPosition.get();
                const result2 = sharedValue5.set(obj4);
                const obj5 = {};
                const merged1 = Object.assign(tmp13);
                obj5.state = "self";
                obj5.pageY = tmp13.top - scrollPosition.get();
                const result3 = sharedValue6.set(obj5);
              } else {
                let str = "after";
                if (tmp13.overPercentageY < 0.5) {
                  str = "before";
                }
                const value5 = sharedValue5.get();
                let id1;
                if (value5 != null) {
                  id1 = value5.id;
                }
                let tmp19 = id1 === tmp13.id;
                if (tmp19) {
                  const value6 = sharedValue5.get();
                  state = undefined;
                  if (value6 != null) {
                    state = value6.state;
                  }
                  tmp19 = state === str;
                }
                if (!tmp19) {
                  const obj7 = {};
                  const merged2 = Object.assign(tmp13);
                  obj7.state = str;
                  obj7.pageY = tmp13.top - scrollPosition.get();
                  const result4 = sharedValue5.set(obj7);
                  const obj8 = {};
                  const merged3 = Object.assign(tmp13);
                  obj8.state = str;
                  obj8.pageY = tmp13.top - scrollPosition.get();
                  const result5 = sharedValue6.set(obj8);
                  SortableHaptics.dragAndDropHaptic("move");
                }
              }
            }
          }
        }
      }
      if (!isActive) {
        isActive = frameCallback.isActive;
      }
      if (!isActive) {
        frameCallback.setActive(true);
      }
    }
  }, items18);
  const items19 = [sharedValue, sharedValue8, animatedRef, simultaneousWith, false, , , , , , ,];
  ({ top: arr20[5], bottom: arr20[6] } = rect);
  items19[7] = callback;
  items19[8] = callback3;
  items19[9] = callback4;
  items19[10] = callback6;
  items19[11] = callback7;
  const items20 = [
    sharedValue,
    sharedValue8,
    sharedValue4,
    sharedValue5,
    sharedValue6,
    sharedValue7,
    sharedValue1,
    callback5,
  ];
  const memo = obj7.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    let result = Gesture.LongPress().shouldCancelWhenOutside(false);
    items = [closure_13, callback, c4, sharedValue8, _mod1709.scheduleOnRN, callback3];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10] = items;
    class SortableGestureDetectorNativeTsx6 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        tmp2 = closure_0(first);
        num = undefined;
        if (first != null) {
          num = first.absoluteY;
        }
        if (num == null) {
          num = 0;
        }
        if (null != first) {
          tmp3 = closure_1;
          str = "cancel";
          if ("cancel" !== closure_1.get().mode) {
            obj = closure_2;
            if (num >= closure_2.get().top) {
              if (num <= obj.get().bottom) {
                num2 = 1;
                if (1 === arg0.changedTouches.length) {
                  tmp4 = closure_3;
                  tmp5 = closure_4;
                  tmp6 = closure_3(closure_4, first.absoluteX, first.absoluteY);
                }
              }
              return;
            }
          }
        }
        failResult = arg1.fail();
        return;
      }
    }
    const items1 = [tmp6, tmp7, tmp8, tmp9, tmp10];
    SortableGestureDetectorNativeTsx6.__closure = items1;
    SortableGestureDetectorNativeTsx6.__workletHash = 15706167839212;
    SortableGestureDetectorNativeTsx6.__initData = tmp5;
    const LongPressResult = Gesture.LongPress();
    const items2 = [closure_14, c4];
    c0 = undefined;
    [tmp11, tmp12] = items2;
    class SortableGestureDetectorNativeTsx7 {
      constructor(arg0, arg1) {
        if ("cancel" === closure_0.get().mode) {
          tmp = arg1;
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items3 = [tmp12];
    SortableGestureDetectorNativeTsx7.__closure = items3;
    SortableGestureDetectorNativeTsx7.__workletHash = 8709142786002;
    SortableGestureDetectorNativeTsx7.__initData = tmp11;
    const onTouchesDownResult = result.onTouchesDown(SortableGestureDetectorNativeTsx6);
    const items4 = [closure_15, c4, _mod1709.scheduleOnRN, callback4];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp13, tmp14, tmp15, tmp16] = items4;
    class SortableGestureDetectorNativeTsx8 {
      constructor(arg0) {
        ({ absoluteX, absoluteY } = arg0);
        if ("cancel" !== closure_0.get().mode) {
          tmp = closure_1;
          tmp2 = closure_2;
          tmp3 = closure_1(closure_2, absoluteX, absoluteY);
        }
        return;
      }
    }
    const items5 = [tmp14, tmp15, tmp16];
    SortableGestureDetectorNativeTsx8.__closure = items5;
    SortableGestureDetectorNativeTsx8.__workletHash = 2243613451686;
    SortableGestureDetectorNativeTsx8.__initData = tmp13;
    const onTouchesMoveResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7);
    const items6 = [closure_16, c4, _mod1709.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp18, tmp19, tmp20, tmp21] = items6;
    class SortableGestureDetectorNativeTsx9 {
      constructor() {
        obj = closure_0;
        tmp = "cancel" !== closure_0.get().mode;
        if (tmp) {
          str = "pressed";
          tmp = "pressed" !== obj.get().mode;
        }
        if (!tmp) {
          tmp2 = closure_1;
          tmp3 = closure_2;
          tmp4 = closure_1(closure_2, "cancel");
        }
        return;
      }
    }
    const items7 = [tmp19, tmp20, tmp21];
    SortableGestureDetectorNativeTsx9.__closure = items7;
    SortableGestureDetectorNativeTsx9.__workletHash = 17547561387269;
    SortableGestureDetectorNativeTsx9.__initData = tmp18;
    const onStartResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7)
      .onStart(SortableGestureDetectorNativeTsx8);
    const items8 = [closure_17, c4, _mod1709.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp22, tmp23, tmp24, tmp25] = items8;
    class SortableGestureDetectorNativeTsx10 {
      constructor() {
        obj = closure_0;
        tmp = null != closure_0.get().mode;
        if (tmp) {
          str = "cancel";
          tmp = "cancel" !== obj.get().mode;
        }
        if (!tmp) {
          tmp2 = closure_1;
          tmp3 = closure_2;
          str2 = "cancel";
          tmp4 = closure_1(closure_2, "cancel");
        }
        return;
      }
    }
    const items9 = [tmp23, tmp24, tmp25];
    SortableGestureDetectorNativeTsx10.__closure = items9;
    SortableGestureDetectorNativeTsx10.__workletHash = 1784417729117;
    SortableGestureDetectorNativeTsx10.__initData = tmp22;
    const onEndResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7)
      .onStart(SortableGestureDetectorNativeTsx8)
      .onEnd(SortableGestureDetectorNativeTsx9);
    const Gesture2 = LegacyBaseButton.Gesture;
    const onTouchesCancelledResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7)
      .onStart(SortableGestureDetectorNativeTsx8)
      .onEnd(SortableGestureDetectorNativeTsx9)
      .onTouchesCancelled(SortableGestureDetectorNativeTsx10);
    const PanResult = Gesture2.Pan();
    let result1 = Gesture2.Pan().manualActivation(true).shouldCancelWhenOutside(false);
    if (null != c0) {
      const result2 = result1.simultaneousWithExternalGesture(c3, tmp27);
    } else {
      const result3 = result1.simultaneousWithExternalGesture(c3);
    }
    const items10 = [closure_18, c4, c13, 10, _mod1709.scheduleOnRN, callback7];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38] = items10;
    class SortableGestureDetectorNativeTsx11 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        obj = closure_0;
        value = closure_0.get();
        if (null != first) {
          str = "cancel";
          if ("cancel" !== value.mode) {
            str2 = "pressed";
            if ("pressed" === value.mode) {
              diff = first.absoluteX - value.initialX;
              tmp20 = globalThis;
              _Math = Math;
              absolute = Math.abs(first.absoluteY - value.absoluteY);
              tmp22 = closure_1;
              if (closure_1) {
                tmp4 = closure_2;
                if (diff > closure_2) {
                  if (diff > absolute) {
                    obj1 = {};
                    tmp14 = obj1;
                    tmp15 = value;
                    merged = Object.assign(value);
                    str4 = "contextmenu";
                    obj1.mode = "contextmenu";
                    ({ absoluteX: obj3.absoluteX, absoluteY: obj3.absoluteY } = first);
                    result = obj.set(obj1);
                    activateResult = arg1.activate();
                  }
                }
              }
              tmp5 = absolute > closure_2 || diff > closure_2;
              if (tmp5) {
                obj4 = {};
                tmp6 = obj4;
                tmp7 = value;
                merged1 = Object.assign(value);
                str3 = "drag";
                obj4.mode = "drag";
                ({
                  absoluteX: obj2.initialX,
                  absoluteY: obj2.initialY,
                  absoluteX: obj2.absoluteX,
                  absoluteY: obj2.absoluteY,
                } = first);
                result1 = obj.set(obj4);
                activateResult1 = arg1.activate();
                tmp11 = closure_3;
                tmp12 = closure_4;
                tmp13 = closure_3(closure_4, first.absoluteX, first.absoluteY);
              }
            }
          }
          return;
        }
        failResult = arg1.fail();
        return;
      }
    }
    const items11 = [tmp34, tmp35, tmp36, tmp37, tmp38];
    SortableGestureDetectorNativeTsx11.__closure = items11;
    SortableGestureDetectorNativeTsx11.__workletHash = 12782722641674;
    SortableGestureDetectorNativeTsx11.__initData = tmp33;
    const manualActivationResult = Gesture2.Pan().manualActivation(true);
    const items12 = [closure_19, c4, sharedValue8, rect, c7, _mod1709.scheduleOnRN, callback7];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45] = items12;
    class SortableGestureDetectorNativeTsx12 {
      constructor(arg0) {
        ({ absoluteX, absoluteY } = arg0);
        obj = closure_0;
        if ("drag" === closure_0.get().mode) {
          if (absoluteX !== obj.get().absoluteX) {
            value = obj.get();
            initialY = value.initialY;
            tmp2 = closure_1;
            tmp3 = closure_2;
            tmp4 = closure_3;
            sum = closure_1.get().top + closure_2.top + closure_3;
            tmp7 = initialY < sum;
            diff = closure_1.get().bottom - closure_2.bottom - closure_3;
            if (tmp7) {
              tmp7 = absoluteY > initialY;
            }
            if (!tmp7) {
              tmp8 = initialY > diff && absoluteY < initialY;
              tmp7 = tmp8;
            }
            if (tmp7) {
              initialY = absoluteY;
            }
            obj1 = {};
            tmp9 = obj1;
            merged = Object.assign(obj.get());
            obj1.absoluteX = absoluteX;
            obj1.absoluteY = absoluteY;
            obj1.initialY = initialY;
            obj1.initialX = value.initialX;
            result = obj.set(obj1);
            tmp12 = closure_4;
            tmp13 = closure_5;
            tmp14 = closure_4(closure_5, absoluteX, absoluteY);
          }
        }
        return;
      }
    }
    const items13 = [tmp40, tmp41, tmp42, tmp43, tmp44, tmp45];
    SortableGestureDetectorNativeTsx12.__closure = items13;
    SortableGestureDetectorNativeTsx12.__workletHash = 11381897992437;
    SortableGestureDetectorNativeTsx12.__initData = tmp39;
    const onTouchesMoveResult1 = result1.onTouchesMove(SortableGestureDetectorNativeTsx11);
    const items14 = [closure_20, c4, _mod1709.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp46, tmp47, tmp48, tmp49] = items14;
    class SortableGestureDetectorNativeTsx13 {
      constructor() {
        if ("drag" === closure_0.get().mode) {
          tmp4 = closure_1;
          tmp5 = closure_2;
          str2 = "drop";
          tmp6 = closure_1(closure_2, "drop");
        } else {
          tmp = closure_1;
          tmp2 = closure_2;
          str = "cancel";
          tmp3 = closure_1(closure_2, "cancel");
        }
        return;
      }
    }
    const items15 = [tmp47, tmp48, tmp49];
    SortableGestureDetectorNativeTsx13.__closure = items15;
    SortableGestureDetectorNativeTsx13.__workletHash = 10795125621483;
    SortableGestureDetectorNativeTsx13.__initData = tmp46;
    const onUpdateResult = result1
      .onTouchesMove(SortableGestureDetectorNativeTsx11)
      .onUpdate(SortableGestureDetectorNativeTsx12);
    const items16 = [closure_21, _mod1709.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    [tmp50, tmp51, tmp52] = items16;
    class SortableGestureDetectorNativeTsx14 {
      constructor() {
        tmp = closure_0(closure_1, "cancel");
        return;
      }
    }
    const items17 = [tmp51, tmp52];
    SortableGestureDetectorNativeTsx14.__closure = items17;
    SortableGestureDetectorNativeTsx14.__workletHash = 11715566646573;
    SortableGestureDetectorNativeTsx14.__initData = tmp50;
    result1
      .onTouchesMove(SortableGestureDetectorNativeTsx11)
      .onUpdate(SortableGestureDetectorNativeTsx12)
      .onEnd(SortableGestureDetectorNativeTsx13)
      .onTouchesCancelled(SortableGestureDetectorNativeTsx14);
    const Gesture3 = LegacyBaseButton.Gesture;
    return Gesture3.Simultaneous(onTouchesCancelledResult, result1);
  }, items19);
  const memo1 = obj7.useMemo(
    () => ({
      gestureState,
      dragRegion: sharedValue8,
      dragSource: sharedValue4,
      dropTarget: sharedValue5,
      dropPosition: sharedValue6,
      isScrolling: sharedValue7,
      scrollPosition,
      handleGestureEndCleanup: callback5,
      registerItem,
      unregisterItem,
    }),
    items20,
  );
  let obj3 = { value: memo1, children: null };
  const tmpResult = require("../../../../../_runtime/metro/01656__.js");
  const items21 = [
    c5(require("LegacyBaseButton").GestureDetector, {
      gesture: memo,
      children: children({ scrollerRef: animatedRef, onScroll: callback2 }),
    }),
  ];
  const obj11 = { gesture: memo, children: children({ scrollerRef: animatedRef, onScroll: callback2 }) };
  items21[1] = c5(require("SortableDragPreview").SortableDragPreview, { children: renderDragPreview(tmp10) });
  obj3.children = items21;
  return c6(require("SortableListContext").SortableListContext.Provider, obj3);
}
