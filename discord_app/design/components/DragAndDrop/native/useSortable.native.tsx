// discord_app/design/components/DragAndDrop/native/useSortable.native.tsx
import _mod1656 from "../../../../../_runtime/metro/01656__.js";
import spring_spring from "../../../animation/reanimated/spring/spring.tsx";
import SortableListContext from "SortableListContext.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const TRANSITION_PHYSICS = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_4 = {
  code: "(function useSortableNativeTsx1(){let[sizeInitialized,disabled,dragDisabled,dragSource,id,dropTarget,dropPosition,itemLayout]=this.__closure;var _dragSource,_dropTarget$get,_dropTarget,_dropPosition,_target$state,_dragSource$get$heigh,_dragSource2;if(!sizeInitialized.get()||disabled||dragDisabled)return{opacity:disabled?0.7:1,height:'auto',top:0};const isDragSource=((_dragSource=dragSource)===null||_dragSource===void 0||(_dragSource=_dragSource.get())===null||_dragSource===void 0?void 0:_dragSource.id)===id;const target=(_dropTarget$get=(_dropTarget=dropTarget)===null||_dropTarget===void 0?void 0:_dropTarget.get())!==null&&_dropTarget$get!==void 0?_dropTarget$get:(_dropPosition=dropPosition)===null||_dropPosition===void 0?void 0:_dropPosition.get();const isDropTarget=(target===null||target===void 0?void 0:target.id)===id;const dropState=(_target$state=target===null||target===void 0?void 0:target.state)!==null&&_target$state!==void 0?_target$state:'self';const itemHeight=itemLayout.get().height;const dragSourceHeight=(_dragSource$get$heigh=(_dragSource2=dragSource)===null||_dragSource2===void 0||(_dragSource2=_dragSource2.get())===null||_dragSource2===void 0?void 0:_dragSource2.height)!==null&&_dragSource$get$heigh!==void 0?_dragSource$get$heigh:itemHeight;const collapse=isDragSource&&dropState!=='self';const grow=isDropTarget&&dropState!=='self'&&dropState!=='drop-into';const targetHeight=collapse?0:grow?itemHeight+dragSourceHeight:itemHeight;return{opacity:isDragSource?0:1,height:isDragSource||isDropTarget?targetHeight:itemHeight,top:grow&&dropState==='before'?dragSourceHeight:0};})",
};
let closure_5 = {
  code: "(function useSortableNativeTsx2(values){let[gestureState,isScrolling,sharedId,id,withSpring,TRANSITION_PHYSICS]=this.__closure;var _gestureState,_isScrolling;const shouldAnimate=((_gestureState=gestureState)===null||_gestureState===void 0?void 0:_gestureState.get().mode)==='drag'&&((_isScrolling=isScrolling)===null||_isScrolling===void 0?void 0:_isScrolling.get())===false&&sharedId.get()===id;return{animations:{originY:shouldAnimate?withSpring(values.targetOriginY,TRANSITION_PHYSICS,'animate-always'):values.targetOriginY,height:shouldAnimate?withSpring(values.targetHeight,TRANSITION_PHYSICS,'animate-always'):values.targetHeight},initialValues:{originY:values.currentOriginY,height:values.currentHeight}};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/useSortable.native.tsx");

export { TRANSITION_PHYSICS };
export function useSortable(point) {
  c0 = point;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const sortableListContext = SortableListContext.useSortableListContext();
  const registerItem = sortableListContext.registerItem;
  const unregisterItem = sortableListContext.unregisterItem;
  const gestureState = sortableListContext.gestureState;
  ({ isScrolling, dropPosition } = sortableListContext);
  const disabled = obj.disabled;
  const dragDisabled = obj.dragDisabled;
  const recyclerKey = obj.recyclerKey;
  ({ dragSource, dropTarget } = sortableListContext);
  const sharedValue = _mod1656.useSharedValue(false);
  const sharedValue1 = _mod1656.useSharedValue(point);
  const sharedValue2 = _mod1656.useSharedValue({ top: 0, bottom: 0, left: 0, right: 0, height: 0, width: 0 });
  items = [_undefined3, sharedValue, disabled, dragDisabled, dragSource, point, dropTarget, dropPosition, sharedValue2];
  c6 = undefined;
  c7 = undefined;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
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
          let value4;
          if (_undefined4 != null) {
            value4 = _undefined4.get();
          }
          if (value4 == null) {
            let value5;
            if (_undefined5 != null) {
              value5 = _undefined5.get();
            }
            value4 = value5;
          }
          let id1;
          if (value4 != null) {
            id1 = value4.id;
          }
          let str;
          if (value4 != null) {
            str = value4.state;
          }
          if (str == null) {
            str = "self";
          }
          const height = _undefined4.get().height;
          let height1;
          if (_undefined3 != null) {
            const value6 = _undefined3.get();
            if (value6 != null) {
              height1 = value6.height;
            }
          }
          if (height1 == null) {
            height1 = height;
          }
          let tmp14 = tmp13;
          if (id1 === c4) {
            tmp14 = "self" !== str;
          }
          if (tmp14) {
            tmp14 = "drop-into" !== str;
          }
          let num = 1;
          if (id === c4) {
            num = 0;
          }
          const obj4 = { opacity: num, height: null, top: null };
          if (id === c4) {
            if (!tmp15) {
              let sum = height;
              if (tmp14) {
                sum = height + height1;
              }
              let num2 = sum;
            } else {
              num2 = 0;
            }
            let tmp16 = num2;
          } else {
            tmp16 = height;
          }
          obj4.height = tmp16;
          let num3 = 0;
          if (tmp14) {
            num3 = 0;
            if ("before" === str) {
              num3 = height1;
            }
          }
          obj4.top = num3;
          return obj4;
        }
      }
    }
    let opacity = 1;
    if (c1) {
      opacity = 0.7;
    }
    return { opacity, height: "auto", top: 0 };
  }
  const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  useSortableNativeTsx1.__closure = items1;
  useSortableNativeTsx1.__workletHash = 13191199423404;
  useSortableNativeTsx1.__initData = tmp7;
  const animatedStyle = _mod1656.useAnimatedStyle(useSortableNativeTsx1);
  const items2 = [
    point,
    sharedValue1,
    disabled,
    dragDisabled,
    recyclerKey,
    registerItem,
    unregisterItem,
    sharedValue,
    sharedValue2,
    gestureState,
    dropPosition,
  ];
  const onLayout = noop.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    if (_undefined3 != null) {
      const mode = _undefined3.get().mode;
    }
    let mode1;
    if (_undefined3 != null) {
      mode1 = _undefined3.get().mode;
    }
    if (null != mode1) {
      if (null != layout) {
        let tmp4 = null != sharedValue1.get();
        if (tmp4) {
          tmp4 = sharedValue1.get() !== c0;
        }
        if (tmp4) {
          _undefined2(sharedValue1.get());
          const result = sharedValue1.set(c0);
        }
        if ("drag" === mode) {
          const size = sharedValue2.get();
          const obj4 = {};
          const merged = Object.assign(size);
          obj4.top = layout.y;
          obj4.bottom = layout.y + size.height;
          obj4.left = layout.x;
          obj4.right = layout.x + size.width;
          let size1 = obj4;
        } else {
          size1 = {
            top: layout.y,
            bottom: layout.y + layout.height,
            left: layout.x,
            right: layout.x + layout.width,
            height: null,
            width: null,
          };
          ({ height: obj3.height, width: obj3.width } = layout);
        }
        const result1 = sharedValue.set(true);
        const result2 = sharedValue2.set(size1);
        let tmp20 = true === c5;
        if (!tmp20) {
          tmp20 = true === c6;
        }
        _undefined2(c0, size1, tmp20, c7);
      }
    } else {
      value = undefined;
      if (_undefined32 != null) {
        value = _undefined32.get();
      }
    }
  }, items2);
  const items3 = [_undefined4, gestureState, isScrolling, sharedValue1, point, spring_spring.withSpring, obj];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items3;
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
    const obj3 = { originY: targetOriginY, height: null };
    if (tmp2) {
      let targetHeight = _undefined3(originY.targetHeight, c5, "animate-always");
    } else {
      targetHeight = originY.targetHeight;
    }
    obj3.height = targetHeight;
    return { animations: obj3, initialValues: { originY: originY.currentOriginY, height: originY.currentHeight } };
  }
  const items4 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
  useSortableNativeTsx2.__closure = items4;
  useSortableNativeTsx2.__workletHash = 5793199617865;
  useSortableNativeTsx2.__initData = tmp18;
  const items5 = [point, sharedValue1, gestureState, isScrolling];
  const callback1 = noop.useCallback(useSortableNativeTsx2, items5);
  const effect = noop.useEffect(
    () => () => {
      _undefined2(_undefined);
    },
    [],
  );
  const obj8 = { animatedWrapperProps: null };
  const items6 = [animatedStyle, callback1, onLayout];
  obj8.animatedWrapperProps = noop.useMemo(() => ({ style: animatedStyle, layout: callback1, onLayout }), items6);
  return obj8;
}
