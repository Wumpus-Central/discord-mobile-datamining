// discord_app/design/components/DragAndDrop/native/SortableGestureDetector.native.tsx
import _mod1711 from "../../../../../_runtime/metro/01711__.js";
import NativeViewDefault from "../../../../modules/core/native/NativeView.tsx";
import LegacyBaseButton from "../../../../../_runtime/06966_LegacyBaseButton.js";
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
  code: "(function SortableGestureDetectorNativeTsx1(touch){let[measure,scrollerRef,dragRegion]=this.__closure;const layout=measure(scrollerRef);if(layout==null)return;const pageX=touch.absoluteX-touch.x;const pageY=touch.absoluteY-touch.y;dragRegion.set({top:pageY,bottom:pageY+layout.height,left:pageX,right:pageX+layout.width,height:layout.height,width:layout.width});})",
};
let closure_9 = {
  code: "(function registerItem_SortableGestureDetectorNativeTsx2(id,layout,updateLayout,disabled,recyclerKey){let[panItems]=this.__closure;panItems.current.set(id,{layout:layout,updateLayout:updateLayout,disabled:disabled,recyclerKey:recyclerKey});})",
};
let closure_10 = {
  code: "(function unregisterItem_SortableGestureDetectorNativeTsx3(id){let[panItems]=this.__closure;panItems.current.delete(id);})",
};
let closure_11 = {
  code: "(function SortableGestureDetectorNativeTsx4(absoluteX,absoluteY){let[panItems,dragSource,scrollPosition,dragRegion]=this.__closure;var _dragSource$get$id,_dragSource$get,_dragSource$get$heigh,_dragSource$get2;const listHeightAdjustment=panItems.current.has((_dragSource$get$id=(_dragSource$get=dragSource.get())===null||_dragSource$get===void 0?void 0:_dragSource$get.id)!==null&&_dragSource$get$id!==void 0?_dragSource$get$id:'')?0:(_dragSource$get$heigh=(_dragSource$get2=dragSource.get())===null||_dragSource$get2===void 0?void 0:_dragSource$get2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:0;const currentScrollPosition=scrollPosition.get();const top=Math.min(Math.max(absoluteY-dragRegion.get().top,0),dragRegion.get().bottom-20);const left=absoluteX-dragRegion.get().left;for(const[id,{layout:layout,disabled:disabled,recyclerKey:recyclerKey}]of panItems.current.entries()){if(layout.top<=top+currentScrollPosition+listHeightAdjustment&&layout.bottom>=top+currentScrollPosition+listHeightAdjustment&&layout.left<=left&&layout.right>=left){const overPercentageX=(left-layout.left)/layout.width;const overPercentageY=(top-(layout.top-currentScrollPosition))/layout.height;return{id:id,...layout,overPercentageX:overPercentageX,overPercentageY:overPercentageY,disabled:disabled,recyclerKey:recyclerKey};}}return null;})",
};
let closure_12 = {
  code: "(function SortableGestureDetectorNativeTsx5({timeSincePreviousFrame:timeSincePreviousFrame}){let[gestureState,pushScrollAccumulatedTime,MS_PER_FRAME_60FPS,pushScroll,scrollTo,scrollerRef,roundToNearestPixel,scrollPosition]=this.__closure;if(timeSincePreviousFrame==null||timeSincePreviousFrame<=0||gestureState.get().mode!=='drag'){return;}pushScrollAccumulatedTime.set(pushScrollAccumulatedTime.get()+timeSincePreviousFrame);if(pushScrollAccumulatedTime.get()<MS_PER_FRAME_60FPS){return;}const scrollSpeed=1000*pushScroll.get();const timeInSeconds=pushScrollAccumulatedTime.get()/1000;pushScrollAccumulatedTime.set(0);scrollTo(scrollerRef,0,Math.max(roundToNearestPixel(scrollPosition.get()+timeInSeconds*scrollSpeed),0),false);})",
};
let closure_13 = {
  code: "(function SortableGestureDetectorNativeTsx6(event,manager){let[updateDragRegion,gestureState,dragRegion,scheduleOnRN,handleTouchesDown]=this.__closure;var _touch$absoluteY;const touch=event.changedTouches[0];if(touch!=null){updateDragRegion(touch);}const pointerY=(_touch$absoluteY=touch===null||touch===void 0?void 0:touch.absoluteY)!==null&&_touch$absoluteY!==void 0?_touch$absoluteY:0;if(touch==null||gestureState.get().mode==='cancel'||pointerY<dragRegion.get().top||pointerY>dragRegion.get().bottom){manager.fail();}else if(event.changedTouches.length===1){scheduleOnRN(handleTouchesDown,touch.absoluteX,touch.absoluteY);}})",
};
let closure_14 = {
  code: "(function SortableGestureDetectorNativeTsx7(event,manager){let[gestureState]=this.__closure;if(gestureState.get().mode==='cancel'){manager.fail();}})",
};
let closure_15 = {
  code: "(function SortableGestureDetectorNativeTsx8({absoluteX:absoluteX,absoluteY:absoluteY}){let[longPressActivated,gestureState,scheduleOnRN,handleLongPress]=this.__closure;longPressActivated.set(true);if(gestureState.get().mode!=='cancel'){scheduleOnRN(handleLongPress,absoluteX,absoluteY);}})",
};
let closure_16 = {
  code: "(function SortableGestureDetectorNativeTsx9(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='cancel'||gestureState.get().mode==='pressed'){scheduleOnRN(handleGestureEnd,'cancel');}})",
};
let closure_17 = {
  code: "(function SortableGestureDetectorNativeTsx10(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==null||gestureState.get().mode==='cancel'){scheduleOnRN(handleGestureEnd,'cancel');}})",
};
let closure_18 = {
  code: "(function SortableGestureDetectorNativeTsx11(event){let[longPressActivated,panTouchStart]=this.__closure;const touch=event.changedTouches[0];if(event.numberOfTouches!==1||touch==null)return;longPressActivated.set(false);panTouchStart.set({x:touch.absoluteX,y:touch.absoluteY});})",
};
let closure_19 = {
  code: "(function SortableGestureDetectorNativeTsx12(event,manager){let[gestureState,longPressActivated,panTouchStart,LONG_PRESS_MAX_DISTANCE,hasContextMenu,panMinDistance,scheduleOnRN,handleDrag]=this.__closure;const touch=event.changedTouches[0];const _gestureState=gestureState.get();if(touch==null||_gestureState.mode==='cancel'){manager.fail();return;}if(!longPressActivated.get()){const start=panTouchStart.get();if(Math.hypot(touch.absoluteX-start.x,touch.absoluteY-start.y)>LONG_PRESS_MAX_DISTANCE){manager.fail();}return;}if(!(_gestureState.mode==='pressed'||_gestureState.mode==='pan'))return;const diffX=touch.absoluteX-_gestureState.initialX;const absDiffY=Math.abs(touch.absoluteY-_gestureState.absoluteY);if(hasContextMenu&&diffX>panMinDistance&&diffX>absDiffY){gestureState.set({..._gestureState,mode:'contextmenu',absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();}else if(absDiffY>panMinDistance||diffX>panMinDistance){gestureState.set({..._gestureState,mode:'drag',initialX:touch.absoluteX,initialY:touch.absoluteY,absoluteX:touch.absoluteX,absoluteY:touch.absoluteY});manager.activate();scheduleOnRN(handleDrag,touch.absoluteX,touch.absoluteY);}else{gestureState.set({..._gestureState,mode:'pan'});}})",
};
let closure_20 = {
  code: "(function SortableGestureDetectorNativeTsx13({absoluteX:absoluteX,absoluteY:absoluteY}){let[gestureState,dragRegion,listInsets,GESTURE_ACCELERATION_RANGE,scheduleOnRN,handleDrag]=this.__closure;if(gestureState.get().mode==='drag'){if(absoluteX!==gestureState.get().absoluteX||absoluteY!==gestureState.get().absoluteY){let{initialY:initialY,initialX:initialX}=gestureState.get();const minPushRange=dragRegion.get().top+listInsets.top+GESTURE_ACCELERATION_RANGE;const maxPushRange=dragRegion.get().bottom-listInsets.bottom-GESTURE_ACCELERATION_RANGE;if(initialY<minPushRange&&absoluteY>initialY){initialY=absoluteY;}else if(initialY>maxPushRange&&absoluteY<initialY){initialY=absoluteY;}gestureState.set({...gestureState.get(),absoluteX:absoluteX,absoluteY:absoluteY,initialY:initialY,initialX:initialX});scheduleOnRN(handleDrag,absoluteX,absoluteY);}}})",
};
let closure_21 = {
  code: "(function SortableGestureDetectorNativeTsx14(){let[gestureState,scheduleOnRN,handleGestureEnd]=this.__closure;if(gestureState.get().mode==='drag'){scheduleOnRN(handleGestureEnd,'drop');}else{scheduleOnRN(handleGestureEnd,'cancel');}})",
};
let closure_22 = {
  code: "(function SortableGestureDetectorNativeTsx15(){let[scheduleOnRN,handleGestureEnd]=this.__closure;scheduleOnRN(handleGestureEnd,'cancel');})",
};
let size = fn(2);
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableGestureDetector.native.tsx");

export function SortableGestureDetector(simultaneousWith) {
  simultaneousWith = simultaneousWith.simultaneousWith;
  let _require = simultaneousWith;
  const longPressGestureRef = simultaneousWith.longPressGestureRef;
  importDefault = longPressGestureRef;
  const panGestureRef = simultaneousWith.panGestureRef;
  dependencyMap = panGestureRef;
  ({ listInsets, fastListRef } = simultaneousWith);
  c3 = fastListRef;
  let num = simultaneousWith.gap;
  ({ children, renderDragPreview, style } = simultaneousWith);
  if (num === undefined) {
    num = 0;
  }
  noop = num;
  const onDragEnd = simultaneousWith.onDragEnd;
  c5 = onDragEnd;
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
  const animatedRef = require("../../../../../_runtime/metro/01658__.js").useAnimatedRef();
  let obj = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue = require("../../../../../_runtime/metro/01658__.js").useSharedValue(
    require("SortableListContext").INITIAL_GESTURE_STATE,
  );
  c6 = sharedValue;
  let obj2 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  c7 = sharedValue1;
  let obj4 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  let obj5 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue3 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(0);
  let obj6 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue4 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(false);
  let obj7 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue5 = require("../../../../../_runtime/metro/01658__.js").useSharedValue({ x: 0, y: 0 });
  const tmp9 = c3(noop.useState(null), 2);
  closure_12 = tmp9[1];
  let obj8 = require("../../../../../_runtime/metro/01658__.js");
  noop.useRef(new Map());
  const map = new Map();
  const sharedValue6 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(null);
  const obj10 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue7 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(null);
  const rect = { top: 0, bottom: 0 };
  let merged = Object.assign(listInsets);
  let tmp15 = "drag" === sharedValue.get().mode;
  closure_17 = tmp15;
  const obj11 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue8 = require("../../../../../_runtime/metro/01658__.js").useSharedValue(false);
  ref = noop.useRef(-1);
  c20 = false;
  const obj13 = require("../../../../../_runtime/metro/01658__.js");
  const sharedValue9 = require("../../../../../_runtime/metro/01658__.js").useSharedValue({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    height: 0,
    width: 0,
  });
  items = [fastListRef, tmp15];
  const effect = noop.useEffect(() => {
    if (null != _undefined4) {
      const current = _undefined4.current;
      if (current != null) {
        current.setDisableRecycling(closure_17);
      }
    }
  }, items);
  let items1 = [sharedValue2, require("../../../../../_runtime/metro/01658__.js").measure, animatedRef, sharedValue9];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp19, tmp20, tmp21, tmp22] = items1;
  class SortableGestureDetectorNativeTsx1 {
    constructor(arg0) {
      size = closure_0(closure_1);
      if (null != size) {
        tmp = simultaneousWith;
        diff = simultaneousWith.absoluteX - simultaneousWith.x;
        diff1 = simultaneousWith.absoluteY - simultaneousWith.y;
        tmp4 = closure_2;
        size1 = { top: null, bottom: null, left: null, right: null, height: null, width: null };
        size1.top = diff1;
        size1.bottom = diff1 + size.height;
        size1.left = diff;
        size1.right = diff + size.width;
        ({ height: obj.height, width: obj.width } = size);
        result = closure_2.set(size1);
      }
      return;
    }
  }
  let items2 = [tmp20, tmp21, tmp22];
  SortableGestureDetectorNativeTsx1.__closure = items2;
  SortableGestureDetectorNativeTsx1.__workletHash = 14905090338589;
  SortableGestureDetectorNativeTsx1.__initData = tmp19;
  let items3 = [sharedValue9, animatedRef];
  callback = noop.useCallback(SortableGestureDetectorNativeTsx1, items3);
  let items4 = [sharedValue3, ref];
  [tmp24, tmp25] = items4;
  registerItem = function registerItem(arg0, layout, updateLayout, disabled, recyclerKey) {
    const current = _undefined.current;
    const result = current.set(arg0, { layout, updateLayout, disabled, recyclerKey });
  };
  let items5 = [tmp25];
  registerItem.__closure = items5;
  registerItem.__workletHash = 8272586481137;
  registerItem.__initData = tmp24;
  let items6 = [sharedValue4, ref];
  _require = undefined;
  [tmp26, tmp27] = items6;
  unregisterItem = function unregisterItem(arg0) {
    const current = _undefined.current;
    current.delete(arg0);
  };
  let items7 = [tmp27];
  unregisterItem.__closure = items7;
  unregisterItem.__workletHash = 14005351669045;
  unregisterItem.__initData = tmp26;
  let items8 = [sharedValue5, ref, sharedValue6, sharedValue1, sharedValue9];
  closure_129_0 = undefined;
  closure_129_1 = undefined;
  closure_129_2 = undefined;
  closure_129_3 = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32] = items8;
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
      bound = Math.max(arg1 - closure_3.get().top, 0);
      bound1 = Math.min(bound, closure_3.get().bottom - 20);
      diff = simultaneousWith - closure_3.get().left;
      current2 = tmp.current;
      entries = current2.entries();
      obj2 = entries[Symbol.iterator]();
      while (obj2 !== undefined) {
        tmp10 = closure_3;
        tmp11 = closure_3(tmp9, 2);
        layout = tmp11[1].layout;
        size = layout;
        if (layout.top <= bound1 + value2 + num) {
          tmp15 = layout;
          if (size.bottom >= bound1 + value2 + num) {
            tmp16 = layout;
            if (size.left <= diff) {
              tmp17 = layout;
              if (size.right >= diff) {
                tmp18 = layout;
                obj1 = { id: null };
                obj1.id = tmp12;
                tmp21 = obj1;
                tmp22 = size;
                result = (diff - size.left) / size.width;
                result1 = (bound1 - (size.top - value2)) / size.height;
                merged = Object.assign(layout);
                obj1.overPercentageX = result;
                obj1.overPercentageY = result1;
                obj1.disabled = tmp13;
                obj1.recyclerKey = tmp14;
                tmp24 = obj2;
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
  let items9 = [tmp29, tmp30, tmp31, tmp32];
  SortableGestureDetectorNativeTsx4.__closure = items9;
  SortableGestureDetectorNativeTsx4.__workletHash = 7544733881628;
  SortableGestureDetectorNativeTsx4.__initData = tmp28;
  let items10 = [sharedValue9, sharedValue6, sharedValue1];
  callback1 = obj9.useCallback(SortableGestureDetectorNativeTsx4, items10);
  const obj14 = require("../../../../../_runtime/metro/01658__.js");
  let items11 = [
    closure_12,
    sharedValue,
    sharedValue3,
    16.666666666666668,
    sharedValue2,
    require("../../../../../_runtime/metro/01658__.js").scrollTo,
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
  frameCallback = require("../../../../../_runtime/metro/01658__.js").useFrameCallback(
    SortableGestureDetectorNativeTsx5,
    false,
  );
  let items13 = [sharedValue1, sharedValue8];
  let items14 = [sharedValue, callback1];
  const callback2 = obj9.useCallback((nativeEvent) => {
    if (null != nativeEvent.nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      const contentOffset = nativeEvent.contentOffset;
      ({ layoutMeasurement, contentSize } = nativeEvent);
      if (scrollPosition.get() !== contentOffset.y) {
        let result = scrollPosition.set(contentOffset.y);
        if (!tmp) {
          const result1 = sharedValue8.set(true);
          const _clearTimeout = clearTimeout;
          clearTimeout(ref.current);
          const _setTimeout = setTimeout;
          ref.current = setTimeout(() => {
            const result = sharedValue8.set(false);
          }, 100);
        }
        tmp = 0 === contentOffset.y || layoutMeasurement.height + contentOffset.y >= contentSize.height;
      }
    }
  }, items13);
  callback3 = obj9.useCallback((arg0, arg1) => {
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
  let items15 = [sharedValue, sharedValue6, sharedValue7, sharedValue1, callback1];
  callback4 = obj9.useCallback((initialX, initialY) => {
    const tmp = callback1(initialX, initialY);
    if (null != tmp) {
      const obj2 = { mode: "pressed", initialY, initialX, absoluteY: initialY, absoluteX: initialX };
      const result = gestureState.set(obj2);
      closure_12(tmp.id);
      const result1 = sharedValue6.set(tmp);
      const result2 = sharedValue7.set(null);
      if (!tmp.disabled) {
        const obj4 = {};
        const merged = Object.assign(tmp);
        obj4.state = "self";
        obj4.pageY = tmp.top - scrollPosition.get();
        const result3 = sharedValue7.set(obj4);
      }
      SortableHaptics.longPressHaptic();
    } else {
      const obj = {};
      const merged1 = Object.assign(gestureState.get());
      obj.mode = null;
      const result4 = gestureState.set(obj);
    }
  }, items15);
  let items16 = [sharedValue6, sharedValue7];
  callback5 = obj9.useCallback(() => {
    let result = sharedValue6.set(null);
    const result1 = sharedValue7.set(null);
    closure_12(null);
    const animationFrame = requestAnimationFrame(() => {
      while (tmp !== undefined) {
        let tmp4 = c3(tmp2, 2);
        [tmp5, obj] = tmp4;
        let current = ref.current;
        let obj2 = {};
        let updateLayoutResult = obj.updateLayout();
        let merged = Object.assign(obj);
        obj2.layout = updateLayoutResult;
        let result = current.set(tmp5, obj2);
        continue;
      }
      tmp = ref.current[Symbol.iterator]();
    });
  }, items16);
  let items17 = [sharedValue2, sharedValue3, frameCallback, sharedValue, sharedValue6, sharedValue7, onDragEnd];
  callback6 = obj9.useCallback((arg0) => {
    const result = sharedValue2.set(0);
    const result1 = sharedValue3.set(0);
    if (frameCallback.isActive) {
      frameCallback.setActive(false);
    }
    if ("drop" === arg0) {
      if (null != sharedValue6.get()) {
        if (null != sharedValue7.get()) {
          value = sharedValue7.get();
          state = undefined;
          if (value != null) {
            state = value.state;
          }
          if ("self" !== state) {
            const value8 = sharedValue7.get();
            let state1;
            if (value8 != null) {
              state1 = value8.state;
            }
            if ("disabled" !== state1) {
              if (c5 != null) {
                const value9 = sharedValue6.get();
                let id;
                if (value9 != null) {
                  id = value9.id;
                }
                const obj4 = { canceled: false, id, targetId: null, targetPosition: null };
                const value10 = sharedValue7.get();
                let id1;
                if (value10 != null) {
                  id1 = value10.id;
                }
                obj4.targetId = id1;
                const value11 = sharedValue7.get();
                state2 = undefined;
                if (value11 != null) {
                  state2 = value11.state;
                }
                obj4.targetPosition = state2;
                tmp14(obj4);
              }
              SortableHaptics.dragAndDropHaptic("end");
            }
            const value12 = gestureState.get();
            if (null != value12.mode) {
              const obj5 = {};
              const merged = Object.assign(value12);
              obj5.mode = null;
              const result2 = gestureState.set(obj5);
            }
          }
        }
      }
    }
    if (c5 != null) {
      const value13 = sharedValue6.get();
      let id2;
      if (value13 != null) {
        id2 = value13.id;
      }
      const obj8 = { canceled: true, id: id2, targetId: null, targetPosition: "self" };
      const value14 = sharedValue6.get();
      let id3;
      if (value14 != null) {
        id3 = value14.id;
      }
      obj8.targetId = id3;
      tmp9(obj8);
    }
  }, items17);
  let items18 = [
    sharedValue8,
    sharedValue1,
    sharedValue9,
    sharedValue6,
    sharedValue7,
    sharedValue,
    sharedValue2,
    sharedValue3,
    frameCallback,
    callback1,
    ,
  ];
  ({ top: arr19[10], bottom: arr19[11] } = rect);
  callback7 = obj9.useCallback((arg0, arg1) => {
    if (null != sharedValue6.get()) {
      value = gestureState.get();
      const sum = sharedValue9.get().top + rect.top + scrollPosition;
      const diff = sharedValue9.get().bottom - rect.bottom - scrollPosition;
      if (arg1 < sum) {
        const _Math4 = Math;
        const _Math5 = Math;
        const _Math6 = Math;
        let num2 = -1 * Math.max(Math.min(Math.min(value.initialY, sum) - arg1, scrollPosition) / scrollPosition, 0);
      } else {
        num2 = 0;
        if (arg1 > diff) {
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          num2 = Math.max(Math.min(arg1 - Math.max(value.initialY, diff), scrollPosition) / scrollPosition, 0);
        }
      }
      const result = sharedValue2.set(num2);
      let isActive = 0 === num2;
      if (isActive) {
        if (frameCallback.isActive) {
          const result1 = sharedValue3.set(0);
          frameCallback.setActive(false);
        }
        const tmp13 = callback1(arg0, arg1);
        if (null != tmp13) {
          if (!tmp13.disabled) {
            if (!sharedValue8.get()) {
              const value4 = sharedValue6.get();
              let id;
              if (value4 != null) {
                id = value4.id;
              }
              if (id === tmp13.id) {
                const obj4 = {};
                const merged = Object.assign(tmp13);
                obj4.state = "self";
                obj4.pageY = tmp13.top - scrollPosition.get();
                const result2 = sharedValue7.set(obj4);
              } else {
                let str = "after";
                if (tmp13.overPercentageY < 0.5) {
                  str = "before";
                }
                const value5 = sharedValue7.get();
                let id1;
                if (value5 != null) {
                  id1 = value5.id;
                }
                let tmp19 = id1 === tmp13.id;
                if (tmp19) {
                  const value6 = sharedValue7.get();
                  state = undefined;
                  if (value6 != null) {
                    state = value6.state;
                  }
                  tmp19 = state === str;
                }
                if (!tmp19) {
                  const obj6 = {};
                  const merged1 = Object.assign(tmp13);
                  obj6.state = str;
                  obj6.pageY = tmp13.top - scrollPosition.get();
                  const result3 = sharedValue7.set(obj6);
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
  let items19 = [
    0,
    sharedValue,
    sharedValue9,
    simultaneousWith,
    longPressGestureRef,
    panGestureRef,
    sharedValue4,
    sharedValue5,
    false,
  ];
  ({ top: arr20[9], bottom: arr20[10] } = rect);
  items19[11] = callback;
  items19[12] = callback3;
  items19[13] = callback4;
  items19[14] = callback6;
  items19[15] = callback7;
  const items20 = [num, sharedValue, sharedValue9, sharedValue6, sharedValue7, sharedValue8, sharedValue1, callback5];
  const memo = obj9.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const LongPressResult = Gesture.LongPress();
    let result = Gesture.LongPress().maxDistance(10).shouldCancelWhenOutside(false);
    items = [closure_13, callback, c6, sharedValue9, _mod1711.scheduleOnRN, callback3];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10] = items;
    class SortableGestureDetectorNativeTsx6 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        if (null != first) {
          tmp2 = closure_0;
          tmp3 = closure_0(first);
        }
        num = undefined;
        if (first != null) {
          num = first.absoluteY;
        }
        if (num == null) {
          num = 0;
        }
        if (null != first) {
          tmp4 = closure_1;
          str = "cancel";
          if ("cancel" !== closure_1.get().mode) {
            obj = closure_2;
            if (num >= closure_2.get().top) {
              if (num <= obj.get().bottom) {
                num2 = 1;
                if (1 === arg0.changedTouches.length) {
                  tmp5 = closure_3;
                  tmp6 = closure_4;
                  tmp7 = closure_3(closure_4, first.absoluteX, first.absoluteY);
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
    SortableGestureDetectorNativeTsx6.__workletHash = 11530963810278;
    SortableGestureDetectorNativeTsx6.__initData = tmp5;
    const maxDistanceResult = Gesture.LongPress().maxDistance(10);
    const items2 = [closure_14, c6];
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
    const items4 = [closure_15, sharedValue4, c6, _mod1711.scheduleOnRN, callback4];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp14, tmp15, tmp16, tmp17, tmp18] = items4;
    class SortableGestureDetectorNativeTsx8 {
      constructor(arg0) {
        ({ absoluteX, absoluteY } = arg0);
        result = closure_0.set(true);
        if ("cancel" !== closure_1.get().mode) {
          tmp2 = closure_2;
          tmp3 = closure_3;
          tmp4 = closure_2(closure_3, absoluteX, absoluteY);
        }
        return;
      }
    }
    const items5 = [tmp15, tmp16, tmp17, tmp18];
    SortableGestureDetectorNativeTsx8.__closure = items5;
    SortableGestureDetectorNativeTsx8.__workletHash = 13124831529002;
    SortableGestureDetectorNativeTsx8.__initData = tmp14;
    const onTouchesMoveResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7);
    const items6 = [closure_16, c6, _mod1711.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp20, tmp21, tmp22, tmp23] = items6;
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
    const items7 = [tmp21, tmp22, tmp23];
    SortableGestureDetectorNativeTsx9.__closure = items7;
    SortableGestureDetectorNativeTsx9.__workletHash = 17547561387269;
    SortableGestureDetectorNativeTsx9.__initData = tmp20;
    const onStartResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7)
      .onStart(SortableGestureDetectorNativeTsx8);
    const items8 = [closure_17, c6, _mod1711.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp24, tmp25, tmp26, tmp27] = items8;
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
    const items9 = [tmp25, tmp26, tmp27];
    SortableGestureDetectorNativeTsx10.__closure = items9;
    SortableGestureDetectorNativeTsx10.__workletHash = 1784417729117;
    SortableGestureDetectorNativeTsx10.__initData = tmp24;
    const onTouchesCancelledResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7)
      .onStart(SortableGestureDetectorNativeTsx8)
      .onEnd(SortableGestureDetectorNativeTsx9)
      .onTouchesCancelled(SortableGestureDetectorNativeTsx10);
    const Gesture2 = LegacyBaseButton.Gesture;
    const onEndResult = result
      .onTouchesDown(SortableGestureDetectorNativeTsx6)
      .onTouchesMove(SortableGestureDetectorNativeTsx7)
      .onStart(SortableGestureDetectorNativeTsx8)
      .onEnd(SortableGestureDetectorNativeTsx9);
    const PanResult = Gesture2.Pan();
    let result1 = Gesture2.Pan().manualActivation(true).shouldCancelWhenOutside(false);
    if (null != c0) {
      let result2 = onTouchesCancelledResult.simultaneousWithExternalGesture(tmp28);
      const result3 = result1.simultaneousWithExternalGesture(tmp28);
    }
    if (null != c1) {
      onTouchesCancelledResult.withRef(tmp31);
    }
    if (null != c2) {
      result1.withRef(tmp33);
    }
    const items10 = [closure_18, sharedValue4, sharedValue5];
    c0 = undefined;
    c1 = undefined;
    [tmp36, tmp37, tmp38] = items10;
    class SortableGestureDetectorNativeTsx11 {
      constructor(arg0) {
        first = arg0.changedTouches[0];
        tmp2 = 1 === arg0.numberOfTouches;
        if (tmp2) {
          tmp3 = null;
          tmp2 = null != first;
        }
        if (tmp2) {
          tmp4 = closure_0;
          flag = false;
          result = closure_0.set(false);
          tmp6 = closure_1;
          point = { x: null, y: null };
          ({ absoluteX: obj.x, absoluteY: obj.y } = first);
          result1 = closure_1.set(point);
        }
        return;
      }
    }
    const items11 = [tmp37, tmp38];
    SortableGestureDetectorNativeTsx11.__closure = items11;
    SortableGestureDetectorNativeTsx11.__workletHash = 4116305436394;
    SortableGestureDetectorNativeTsx11.__initData = tmp36;
    const manualActivationResult = Gesture2.Pan().manualActivation(true);
    const items12 = [closure_19, c6, sharedValue4, sharedValue5, 10, c20, 0, _mod1711.scheduleOnRN, callback7];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48] = items12;
    class SortableGestureDetectorNativeTsx12 {
      constructor(arg0, arg1) {
        first = arg0.changedTouches[0];
        obj = closure_0;
        value = closure_0.get();
        if (null != first) {
          str = "cancel";
          if ("cancel" !== value.mode) {
            tmp4 = closure_1;
            if (closure_1.get()) {
              str2 = "pressed";
              if ("pressed" === value.mode) {
                diff = first.absoluteX - value.initialX;
                tmp9 = globalThis;
                _Math2 = Math;
                absolute = Math.abs(first.absoluteY - value.absoluteY);
                tmp11 = closure_4;
                if (closure_4) {
                  tmp12 = closure_5;
                  if (diff > closure_5) {
                    if (diff > absolute) {
                      obj1 = {};
                      tmp25 = obj1;
                      tmp26 = value;
                      merged = Object.assign(value);
                      str6 = "contextmenu";
                      obj1.mode = "contextmenu";
                      ({ absoluteX: obj4.absoluteX, absoluteY: obj4.absoluteY } = first);
                      result = obj.set(obj1);
                      activateResult = arg1.activate();
                    }
                  }
                }
                if (absolute <= closure_5) {
                  if (diff <= closure_5) {
                    obj5 = {};
                    tmp13 = obj5;
                    tmp14 = value;
                    merged1 = Object.assign(value);
                    str4 = "pan";
                    obj5.mode = "pan";
                    result1 = obj.set(obj5);
                  }
                }
                obj6 = {};
                tmp17 = obj6;
                tmp18 = value;
                merged2 = Object.assign(value);
                str5 = "drag";
                obj6.mode = "drag";
                ({
                  absoluteX: obj3.initialX,
                  absoluteY: obj3.initialY,
                  absoluteX: obj3.absoluteX,
                  absoluteY: obj3.absoluteY,
                } = first);
                result2 = obj.set(obj6);
                activateResult1 = arg1.activate();
                tmp22 = closure_6;
                tmp23 = closure_7;
                tmp24 = closure_6(closure_7, first.absoluteX, first.absoluteY);
              } else {
                str3 = "pan";
              }
            } else {
              tmp5 = closure_2;
              point = closure_2.get();
              tmp6 = globalThis;
              _Math = Math;
              tmp7 = closure_3;
              if (Math.hypot(first.absoluteX - point.x, first.absoluteY - point.y) > closure_3) {
                failResult = arg1.fail();
              }
            }
          }
          return;
        }
        failResult1 = arg1.fail();
        return;
      }
    }
    const items13 = [tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48];
    SortableGestureDetectorNativeTsx12.__closure = items13;
    SortableGestureDetectorNativeTsx12.__workletHash = 6773232173290;
    SortableGestureDetectorNativeTsx12.__initData = tmp40;
    const onTouchesDownResult1 = result1.onTouchesDown(SortableGestureDetectorNativeTsx11);
    const items14 = [closure_20, c6, sharedValue9, rect, c7, _mod1711.scheduleOnRN, callback7];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55] = items14;
    class SortableGestureDetectorNativeTsx13 {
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
    const items15 = [tmp50, tmp51, tmp52, tmp53, tmp54, tmp55];
    SortableGestureDetectorNativeTsx13.__closure = items15;
    SortableGestureDetectorNativeTsx13.__workletHash = 12628612558100;
    SortableGestureDetectorNativeTsx13.__initData = tmp49;
    const onTouchesMoveResult1 = result1
      .onTouchesDown(SortableGestureDetectorNativeTsx11)
      .onTouchesMove(SortableGestureDetectorNativeTsx12);
    const items16 = [closure_21, c6, _mod1711.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp56, tmp57, tmp58, tmp59] = items16;
    class SortableGestureDetectorNativeTsx14 {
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
    const items17 = [tmp57, tmp58, tmp59];
    SortableGestureDetectorNativeTsx14.__closure = items17;
    SortableGestureDetectorNativeTsx14.__workletHash = 13541090406092;
    SortableGestureDetectorNativeTsx14.__initData = tmp56;
    const onUpdateResult = result1
      .onTouchesDown(SortableGestureDetectorNativeTsx11)
      .onTouchesMove(SortableGestureDetectorNativeTsx12)
      .onUpdate(SortableGestureDetectorNativeTsx13);
    const items18 = [closure_22, _mod1711.scheduleOnRN, callback6];
    c0 = undefined;
    c1 = undefined;
    [tmp60, tmp61, tmp62] = items18;
    class SortableGestureDetectorNativeTsx15 {
      constructor() {
        tmp = closure_0(closure_1, "cancel");
        return;
      }
    }
    const items19 = [tmp61, tmp62];
    SortableGestureDetectorNativeTsx15.__closure = items19;
    SortableGestureDetectorNativeTsx15.__workletHash = 12966068397900;
    SortableGestureDetectorNativeTsx15.__initData = tmp60;
    result1
      .onTouchesDown(SortableGestureDetectorNativeTsx11)
      .onTouchesMove(SortableGestureDetectorNativeTsx12)
      .onUpdate(SortableGestureDetectorNativeTsx13)
      .onEnd(SortableGestureDetectorNativeTsx14)
      .onTouchesCancelled(SortableGestureDetectorNativeTsx15);
    const Gesture3 = LegacyBaseButton.Gesture;
    return Gesture3.Simultaneous(onTouchesCancelledResult, result1);
  }, items19);
  const memo1 = obj9.useMemo(
    () => ({
      gap,
      gestureState,
      dragRegion: sharedValue9,
      dragSource: sharedValue6,
      dropTarget: sharedValue7,
      isScrolling: sharedValue8,
      scrollPosition,
      handleGestureEndCleanup: callback5,
      registerItem,
      unregisterItem,
    }),
    items20,
  );
  let obj3 = { value: memo1, children: null };
  const obj12 = { gesture: memo, children: null };
  const obj15 = { style: null, collapsable: false, children: null };
  const items21 = [{ position: "relative" }, style];
  obj15.style = items21;
  const tmpResult = require("../../../../../_runtime/metro/01658__.js");
  const items22 = [children({ scrollerRef: animatedRef, onScroll: callback2 })];
  const tmp34Result = NativeViewDefault;
  items22[1] = c5(require("SortableDragPreview").SortableDragPreview, { children: renderDragPreview(tmp9[0]) });
  obj15.children = items22;
  obj12.children = c6(tmp34Result, obj15);
  obj3.children = c5(require("LegacyBaseButton").GestureDetector, obj12);
  return c5(require("SortableListContext").SortableListContext.Provider, obj3);
}
