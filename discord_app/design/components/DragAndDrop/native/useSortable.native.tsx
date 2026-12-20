// discord_app/design/components/DragAndDrop/native/useSortable.native.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef2277 from "../../../intl/Mana.messages.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const TRANSITION_PHYSICS = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_5 = { mass: 0.5, damping: 500, stiffness: 200 };
let closure_6 = { top: 0, bottom: 0, left: 0, right: 0, height: 0, width: 0 };
let closure_7 = {
  code: "(function useSortableNativeTsx1(){let[sizeInitialized,disabled,dragDisabled,dragSource,id,dropTarget,itemLayout,gap,withSpring,OPACITY_SPRING_PHYSICS]=this.__closure;var _dragSource,_dropTarget,_target$state,_dragSource$get$heigh,_dragSource2;if(!sizeInitialized.get()||disabled||dragDisabled)return{opacity:disabled?0.7:1,height:'auto',top:0};const isDragSource=((_dragSource=dragSource)===null||_dragSource===void 0||(_dragSource=_dragSource.get())===null||_dragSource===void 0?void 0:_dragSource.id)===id;const target=(_dropTarget=dropTarget)===null||_dropTarget===void 0?void 0:_dropTarget.get();const isDropTarget=(target===null||target===void 0?void 0:target.id)===id;const dropState=(_target$state=target===null||target===void 0?void 0:target.state)!==null&&_target$state!==void 0?_target$state:'self';const itemHeight=itemLayout.get().height;const itemWidth=itemLayout.get().width;const dragSourceHeight=(_dragSource$get$heigh=(_dragSource2=dragSource)===null||_dragSource2===void 0||(_dragSource2=_dragSource2.get())===null||_dragSource2===void 0?void 0:_dragSource2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:itemHeight;const collapse=isDragSource&&dropState!=='self';const grow=isDropTarget&&dropState!=='self'&&dropState!=='drop-into';const targetHeight=collapse?0:grow?itemHeight+dragSourceHeight+gap:itemHeight;return{opacity:isDragSource?withSpring(0,OPACITY_SPRING_PHYSICS,'animate-always'):1,height:isDragSource||isDropTarget?targetHeight:itemHeight,width:itemWidth,top:grow&&dropState==='before'?dragSourceHeight+gap:0,marginBottom:collapse?0:gap};})",
};
let closure_8 = {
  code: "(function useSortableNativeTsx2(values){let[gestureState,isScrolling,sharedId,id,withSpring,TRANSITION_PHYSICS]=this.__closure;var _gestureState,_isScrolling;const isDragging=((_gestureState=gestureState)===null||_gestureState===void 0?void 0:_gestureState.get().mode)==='drag';const shouldAnimate=isDragging&&((_isScrolling=isScrolling)===null||_isScrolling===void 0?void 0:_isScrolling.get())===false&&sharedId.get()===id;return{animations:{originY:shouldAnimate?withSpring(values.targetOriginY,TRANSITION_PHYSICS,'animate-always'):values.targetOriginY,height:shouldAnimate?withSpring(values.targetHeight,TRANSITION_PHYSICS,'animate-always'):values.targetHeight,width:shouldAnimate?withSpring(values.targetWidth,TRANSITION_PHYSICS,'animate-always'):values.targetWidth},initialValues:{originY:values.currentOriginY,height:values.currentHeight,width:values.currentWidth}};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/useSortable.native.tsx");

export { TRANSITION_PHYSICS };
export function useSortable(id, accessibilityLabel) {
  _require = id;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const sortableListContext = require("SortableListContext").useSortableListContext();
  const registerItem = sortableListContext.registerItem;
  const unregisterItem = sortableListContext.unregisterItem;
  const moveItem = sortableListContext.moveItem;
  noop = moveItem;
  const gestureState = sortableListContext.gestureState;
  const dropTarget = sortableListContext.dropTarget;
  c5 = dropTarget;
  const isScrolling = sortableListContext.isScrolling;
  const disabled = obj.disabled;
  c6 = disabled;
  const dragDisabled = obj.dragDisabled;
  c7 = dragDisabled;
  const recyclerKey = obj.recyclerKey;
  ({ gap, dragSource } = sortableListContext);
  let ref = noop.useRef(accessibilityLabel);
  ref.current = accessibilityLabel;
  const getAccessibilityLabel = noop.useCallback(() => _undefined5.current, []);
  let obj2 = require("SortableListContext");
  const tmp = _require;
  const animatedRef = require("../../../../../_runtime/metro/01661__.js").useAnimatedRef();
  let obj4 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue = require("../../../../../_runtime/metro/01661__.js").useSharedValue(false);
  const obj5 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(id);
  const obj6 = require("../../../../../_runtime/metro/01661__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01661__.js").useSharedValue(c6);
  ref = noop.useRef(c6);
  const obj7 = require("../../../../../_runtime/metro/01661__.js");
  items = [
    c7,
    sharedValue,
    disabled,
    dragDisabled,
    dragSource,
    id,
    dropTarget,
    sharedValue2,
    gap,
    require("spring/spring").withSpring,
    c5,
  ];
  _require = undefined;
  c4 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items;
  function useSortableNativeTsx1() {
    if (_undefined.get()) {
      if (!c1) {
        if (!c2) {
          let id;
          if (_undefined3 != null) {
            value = _undefined3.get();
            if (value != null) {
              id = value.id;
            }
          }
          let value3;
          if (_undefined4 != null) {
            value3 = _undefined4.get();
          }
          let id1;
          if (value3 != null) {
            id1 = value3.id;
          }
          let str;
          if (value3 != null) {
            str = value3.state;
          }
          if (str == null) {
            str = "self";
          }
          let height = _undefined4.get().height;
          let height1;
          if (_undefined3 != null) {
            const value4 = _undefined3.get();
            if (value4 != null) {
              height1 = value4.height;
            }
          }
          if (height1 == null) {
            height1 = height;
          }
          let tmp13 = tmp12;
          if (id === c4) {
            tmp13 = "self" !== str;
          }
          let tmp15 = tmp14;
          if (id1 === c4) {
            tmp15 = "self" !== str;
          }
          if (tmp15) {
            tmp15 = "drop-into" !== str;
          }
          let num2 = 0;
          if (!tmp13) {
            let sum = height;
            if (tmp15) {
              sum = height + height1 + c7;
            }
            num2 = sum;
          }
          let num3 = 1;
          if (id === c4) {
            num3 = recyclerKey(0, c9, "animate-always");
          }
          const size = { opacity: num3, height: null, width: null, top: null, marginBottom: null };
          if (id === c4) {
            height = num2;
          }
          size.height = height;
          size.width = _undefined4.get().width;
          let num4 = 0;
          if (tmp15) {
            num4 = 0;
            if ("before" === str) {
              num4 = height1 + c7;
            }
          }
          size.top = num4;
          let num5 = 0;
          if (!tmp13) {
            num5 = c7;
          }
          size.marginBottom = num5;
          return size;
        }
      }
    }
    let opacity = 1;
    if (c1) {
      opacity = 0.7;
    }
    return { opacity, height: "auto", top: 0 };
  }
  const items1 = [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
  useSortableNativeTsx1.__closure = items1;
  useSortableNativeTsx1.__workletHash = 11794252154947;
  useSortableNativeTsx1.__initData = tmp10;
  const animatedStyle = require("../../../../../_runtime/metro/01661__.js").useAnimatedStyle(useSortableNativeTsx1);
  const items2 = [sharedValue2, sharedValue];
  const callback1 = obj3.useCallback((arg0) => {
    const current = ref.current;
    let top = arg0.y;
    if (top == null) {
      top = current.top;
    }
    let left = arg0.x;
    if (left == null) {
      left = current.left;
    }
    let height = arg0.height;
    if (height == null) {
      height = current.height;
    }
    let width = arg0.width;
    if (width == null) {
      width = current.width;
    }
    const size = { top, bottom: top + height, left, right: left + width, height, width };
    if (!tmp2) {
      const result = sharedValue.set(true);
    }
    ref.current = size;
    const result1 = sharedValue2.set(size);
    return size;
  }, items2);
  const items3 = [animatedRef, callback1];
  const callback2 = obj3.useCallback(() => {
    const obj = {};
    const current = animatedRef.current;
    if (current != null) {
      current.measure((x, y) => {
        obj.x = x;
        obj.y = y;
      });
    }
    return callback1(obj);
  }, items3);
  const items4 = [
    getAccessibilityLabel,
    id,
    sharedValue1,
    disabled,
    dragDisabled,
    recyclerKey,
    gestureState,
    dropTarget,
    registerItem,
    unregisterItem,
    callback1,
    callback2,
  ];
  const callback3 = obj3.useCallback((arg0) => {
    let mode;
    if (c4 != null) {
      mode = c4.get().mode;
    }
    let mode1;
    if (c4 != null) {
      mode1 = c4.get().mode;
    }
    let tmp3 = null == mode1;
    if (tmp3) {
      value = undefined;
      if (_undefined4 != null) {
        value = _undefined4.get();
      }
      tmp3 = null != value;
    }
    if ("drag" !== mode) {
      if (!tmp3) {
        let tmp5 = null != sharedValue1.get();
        if (tmp5) {
          tmp5 = sharedValue1.get() !== c0;
        }
        if (tmp5) {
          _undefined2(sharedValue1.get());
          const result = sharedValue1.set(c0);
        }
        const obj4 = {
          layout: callback1(arg0),
          updateLayout: callback2,
          disabled: null,
          recyclerKey: null,
          getAccessibilityLabel: null,
        };
        let tmp17 = true === c6;
        if (!tmp17) {
          tmp17 = true === c7;
        }
        obj4.disabled = tmp17;
        obj4.recyclerKey = recyclerKey;
        obj4.getAccessibilityLabel = getAccessibilityLabel;
        _undefined2(c0, obj4);
      }
    }
  }, items4);
  const items5 = [callback3];
  const callback4 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const point = { x: layout.x, y: layout.y };
    callback3(point);
  }, items5);
  const items6 = [callback3];
  const callback5 = obj3.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const size = { width: layout.width, height: layout.height };
    callback3(size);
  }, items6);
  const items7 = [c8, gestureState, isScrolling, sharedValue1, id, tmp(5838).withSpring, c4];
  _require = undefined;
  c1 = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items7;
  function useSortableNativeTsx2(originY) {
    let mode;
    if (_undefined != null) {
      mode = _undefined.get().mode;
    }
    let tmp2 = "drag" === mode;
    if (tmp2) {
      value = undefined;
      if (_undefined2 != null) {
        value = _undefined2.get();
      }
      tmp2 = false === value;
    }
    if (tmp2) {
      tmp2 = _undefined2.get() === c3;
    }
    if (tmp2) {
      let targetOriginY = _undefined3(originY.targetOriginY, c5, "animate-always");
    } else {
      targetOriginY = originY.targetOriginY;
    }
    const size = { originY: targetOriginY, height: null, width: null };
    if (tmp2) {
      let targetHeight = _undefined3(originY.targetHeight, c5, "animate-always");
    } else {
      targetHeight = originY.targetHeight;
    }
    size.height = targetHeight;
    if (tmp2) {
      let targetWidth = _undefined3(originY.targetWidth, c5, "animate-always");
    } else {
      targetWidth = originY.targetWidth;
    }
    size.width = targetWidth;
    return {
      animations: size,
      initialValues: { originY: originY.currentOriginY, height: originY.currentHeight, width: originY.currentWidth },
    };
  }
  const items8 = [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33];
  useSortableNativeTsx2.__closure = items8;
  useSortableNativeTsx2.__workletHash = 2616028836554;
  useSortableNativeTsx2.__initData = tmp27;
  const items9 = [id, sharedValue1, gestureState, isScrolling];
  const callback6 = obj3.useCallback(useSortableNativeTsx2, items9);
  const effect = obj3.useEffect(
    () => () => {
      _undefined2(_undefined);
    },
    [],
  );
  const items10 = [animatedRef, animatedStyle, callback6, callback4];
  const items11 = [id, disabled, dragDisabled, moveItem];
  const memo = obj3.useMemo(
    () => ({ ref: animatedRef, style: animatedStyle, layout: callback6, onLayout: callback4 }),
    items10,
  );
  const memo1 = obj3.useMemo(() => {
    if (!c6) {
      if (!c7) {
        let obj = { accessibilityHint: null, accessibilityActions: null, onAccessibilityAction: null };
        const intl = util.intl;
        obj.accessibilityHint = intl.string(_modDef2277.IdLbJn);
        const obj2 = { name: "move-up", label: null };
        const intl2 = util.intl;
        obj2.label = intl2.string(_modDef2277.mRmvIb);
        items = [obj2];
        const obj3 = { name: "move-down", label: null };
        const intl3 = util.intl;
        obj3.label = intl3.string(_modDef2277.xjVHBb);
        items[1] = obj3;
        obj.accessibilityActions = items;
        obj.onAccessibilityAction = function onAccessibilityAction(nativeEvent) {
          const actionName = nativeEvent.nativeEvent.actionName;
          if ("move-up" === actionName) {
            _undefined3(_undefined, "up");
          } else if ("move-down" === actionName) {
            _undefined3(_undefined, "down");
          }
        };
      }
      return obj;
    }
    obj = {
      accessibilityHint: "fileBytes",
      accessibilityActions: "AnalyticEvents",
      onAccessibilityAction: "AnalyticEvents",
    };
  }, items11);
  const accessibilityHint = memo1.accessibilityHint;
  const accessibilityActions = memo1.accessibilityActions;
  const onAccessibilityAction = memo1.onAccessibilityAction;
  const obj9 = { animatedWrapperProps: memo, itemProps: null };
  const items12 = [callback5, disabled, accessibilityHint, accessibilityActions, onAccessibilityAction];
  obj9.itemProps = noop.useMemo(
    () => ({
      onLayout: callback5,
      disabled: true === c6,
      accessibilityHint,
      accessibilityActions,
      onAccessibilityAction,
    }),
    items12,
  );
  return obj9;
}
