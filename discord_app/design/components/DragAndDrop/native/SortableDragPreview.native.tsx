// discord_app/design/components/DragAndDrop/native/SortableDragPreview.native.tsx
import _mod1659 from "../../../../../_runtime/metro/01659__.js";
import _mod1712 from "../../../../../_runtime/metro/01712__.js";
import spring_spring from "../../../animation/reanimated/spring/spring.tsx";
import SortableListContext from "SortableListContext.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const _modDef1659 = _mod1659;

require = fn;
const jsx = fn(21).jsx;
let closure_4 = { mass: 0.5, damping: 80, stiffness: 320 };
let closure_5 = { mass: 0.5, damping: 500, stiffness: 200 };
let closure_6 = {
  code: "(function SortableDragPreviewNativeTsx1(finished){let[scheduleOnRN,handleGestureEndCleanup]=this.__closure;if(finished){scheduleOnRN(handleGestureEndCleanup);}})",
};
let closure_7 = {
  code: "(function SortableDragPreviewNativeTsx2(){let[gestureState,dragRegion,dragSource,dropTarget,lastLayout,scrollPosition,gap,withSpring,DRAG_SPRING_PHYSICS,_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup,OPACITY_SPRING_PHYSICS]=this.__closure;var _gestureState2,_dragRegion2,_dragSource$get,_dragSource2,_dropTarget$get,_dropTarget2;const _gestureState=(_gestureState2=gestureState)===null||_gestureState2===void 0?void 0:_gestureState2.get();const _dragRegion=(_dragRegion2=dragRegion)===null||_dragRegion2===void 0?void 0:_dragRegion2.get();const _dragSource=(_dragSource$get=(_dragSource2=dragSource)===null||_dragSource2===void 0?void 0:_dragSource2.get())!==null&&_dragSource$get!==void 0?_dragSource$get:null;const _dropTarget=(_dropTarget$get=(_dropTarget2=dropTarget)===null||_dropTarget2===void 0?void 0:_dropTarget2.get())!==null&&_dropTarget$get!==void 0?_dropTarget$get:null;if(_gestureState==null||_dragRegion==null)return{display:'none'};let top;let left;let opacity=1;const isDropping=_gestureState.mode==null||_gestureState.mode==='cancel';if(_dragSource==null||_dropTarget==null){top=lastLayout.get().top;left=lastLayout.get().left;opacity=_dropTarget==null?0:1;}else if(isDropping){var _scrollPosition$get,_scrollPosition;const sourceIsAbove=_dragSource.id!==_dropTarget.id&&_dragSource.top<_dropTarget.top;top=_dropTarget.top-((_scrollPosition$get=(_scrollPosition=scrollPosition)===null||_scrollPosition===void 0?void 0:_scrollPosition.get())!==null&&_scrollPosition$get!==void 0?_scrollPosition$get:0)-(sourceIsAbove?_dragSource.height:0)+(_dropTarget.state==='after'?_dropTarget.height:_dropTarget.state==='before'&&sourceIsAbove?-1*gap:0);top=Math.max(top,0);left=_dropTarget.left;left=Math.max(Math.min(left,_dragRegion.right-_dragSource.width),0);}else{top=_gestureState.absoluteY-_dragRegion.top-_dragSource.overPercentageY*_dragSource.height;top=Math.max(top,0);left=_gestureState.absoluteX-_dragRegion.left-_dragSource.overPercentageX*_dragSource.width;left=Math.max(Math.min(left,_dragRegion.right-_dragSource.width),0);}const prevLayout=lastLayout.get();if(prevLayout.top!==top||prevLayout.left!==left||_dragSource!=null&&prevLayout.height!==_dragSource.height||_dragSource!=null&&prevLayout.width!==_dragSource.width){var _dragSource$height,_dragSource$width;lastLayout.set({top:top,left:left,height:(_dragSource$height=_dragSource===null||_dragSource===void 0?void 0:_dragSource.height)!==null&&_dragSource$height!==void 0?_dragSource$height:prevLayout.height,width:(_dragSource$width=_dragSource===null||_dragSource===void 0?void 0:_dragSource.width)!==null&&_dragSource$width!==void 0?_dragSource$width:prevLayout.width});}const isAnimatingDrop=isDropping&&_dragSource!=null&&_dropTarget!=null;return{position:'absolute',top:isAnimatingDrop?withSpring(top,DRAG_SPRING_PHYSICS,'animate-always',function SortableDragPreviewNativeTsx1Factory([_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup]){const SortableDragPreviewNativeTsx1=function(finished){if(finished){scheduleOnRN(handleGestureEndCleanup);}};SortableDragPreviewNativeTsx1.__closure=[scheduleOnRN,handleGestureEndCleanup];SortableDragPreviewNativeTsx1.__workletHash=13847044292604;SortableDragPreviewNativeTsx1.__initData=_worklet_13847044292604_init_data;return SortableDragPreviewNativeTsx1;}([_worklet_13847044292604_init_data,scheduleOnRN,handleGestureEndCleanup])):top,left:isAnimatingDrop?withSpring(left,DRAG_SPRING_PHYSICS,'animate-always'):left,height:lastLayout.get().height,width:lastLayout.get().width,opacity:opacity===0?0:withSpring(opacity,OPACITY_SPRING_PHYSICS,'animate-always'),pointerEvents:'none'};})",
};
let size = fn(2);
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableDragPreview.native.tsx");

export function SortableDragPreview(children) {
  const sortableListContext = SortableListContext.useSortableListContext();
  ({ gap, gestureState, dragRegion, dragSource, dropTarget, scrollPosition, handleGestureEndCleanup } =
    sortableListContext);
  const sharedValue = _mod1659.useSharedValue({ top: 0, left: 0, height: 0, width: 0 });
  items = [
    _undefined3,
    gestureState,
    dragRegion,
    dragSource,
    dropTarget,
    sharedValue,
    scrollPosition,
    gap,
    spring_spring.withSpring,
    _undefined2,
    closure_6,
    _mod1712.scheduleOnRN,
    handleGestureEndCleanup,
    _undefined5,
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
  [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
  class SortableDragPreviewNativeTsx2 {
    constructor() {
      obj = closure_0;
      value = undefined;
      if (closure_0 != null) {
        value = obj.get();
      }
      obj2 = closure_1;
      if (closure_1 != null) {
        rect = obj2.get();
      }
      obj3 = closure_2;
      value1 = undefined;
      if (closure_2 != null) {
        value1 = obj3.get();
      }
      if (value1 == null) {
        value1 = null;
      }
      obj4 = closure_3;
      value2 = undefined;
      if (closure_3 != null) {
        value2 = obj4.get();
      }
      if (value2 == null) {
        value2 = null;
      }
      if (null != value) {
        if (null != rect) {
          tmp4 = null == value.mode;
          if (!tmp4) {
            str = "cancel";
            tmp4 = "cancel" === value.mode;
          }
          if (null != value1) {
            if (null != value2) {
              if (tmp4) {
                tmp8 = value1.id !== value2.id && value1.top < value2.top;
                obj5 = closure_5;
                num3 = undefined;
                if (closure_5 != null) {
                  num3 = obj5.get();
                }
                if (num3 == null) {
                  num3 = 0;
                }
                num4 = 0;
                num5 = 0;
                diff = value2.top - num3;
                if (tmp8) {
                  num5 = value1.height;
                }
                str2 = "after";
                diff1 = diff - num5;
                if ("after" === value2.state) {
                  num6 = value2.height;
                } else {
                  str3 = "before";
                  num6 = 0;
                  if ("before" === value2.state) {
                    num6 = 0;
                    if (tmp8) {
                      tmp11 = closure_6;
                      num7 = -1;
                      num6 = -1 * closure_6;
                    }
                  }
                }
                tmp12 = globalThis;
                _Math4 = Math;
                bound = Math.max(diff1 + num6, 0);
                _Math5 = Math;
                _Math6 = Math;
                left = Math.max(Math.min(value2.left, rect.right - value1.width), 0);
                num2 = 1;
              } else {
                tmp5 = globalThis;
                _Math = Math;
                num = 0;
                _Math2 = Math;
                _Math3 = Math;
                bound1 = Math.max(value.absoluteY - rect.top - value1.overPercentageY * value1.height, 0);
                left = Math.max(
                  Math.min(
                    value.absoluteX - rect.left - value1.overPercentageX * value1.width,
                    rect.right - value1.width,
                  ),
                  0,
                );
                num2 = 1;
                bound = bound1;
              }
            }
            obj6 = closure_4;
            size = closure_4.get();
            tmp14 = size.top !== bound || size.left !== left;
            if (!tmp14) {
              tmp15 = null != value1 && size.height !== value1.height;
              tmp14 = tmp15;
            }
            if (!tmp14) {
              tmp16 = null != value1 && size.width !== value1.width;
              tmp14 = tmp16;
            }
            if (tmp14) {
              size1 = { top: null, left: null, height: null, width: null };
              size1.top = bound;
              size1.left = left;
              height = undefined;
              if (value1 != null) {
                height = value1.height;
              }
              if (height == null) {
                height = size.height;
              }
              size1.height = height;
              width = undefined;
              if (value1 != null) {
                width = value1.width;
              }
              if (width == null) {
                width = size.width;
              }
              size1.width = width;
              result = obj6.set(size1);
            }
            if (tmp4) {
              tmp4 = null != value1;
            }
            if (tmp4) {
              tmp4 = null != value2;
            }
            tmp20 = bound;
            if (tmp4) {
              tmp21 = closure_8;
              tmp22 = closure_9;
              items = [, ,];
              items[0] = closure_9;
              tmp23 = closure_10;
              items[1] = closure_10;
              tmp24 = closure_11;
              items[2] = closure_11;
              tmp25 = items;
              [tmp26, tmp27, tmp28] = items;
              class SortableDragPreviewNativeTsx1 {
                constructor(arg0) {
                  if (children) {
                    tmp = closure_0;
                    tmp2 = closure_1;
                    tmp3 = closure_0(closure_1);
                  }
                  return;
                }
              }
              items1 = [,];
              items1[0] = tmp27;
              items1[1] = tmp28;
              SortableDragPreviewNativeTsx1.__closure = items1;
              num9 = 13847044292604;
              SortableDragPreviewNativeTsx1.__workletHash = 13847044292604;
              SortableDragPreviewNativeTsx1.__initData = tmp26;
              str4 = "animate-always";
              tmp29 = bound;
              tmp30 = tmp21;
              tmp31 = SortableDragPreviewNativeTsx1;
              tmp20 = closure_7(bound, tmp21, "animate-always", SortableDragPreviewNativeTsx1);
            }
            size2 = {
              position: "absolute",
              top: null,
              left: null,
              height: null,
              width: null,
              opacity: null,
              pointerEvents: "none",
            };
            size2.top = tmp20;
            tmp32 = left;
            if (tmp4) {
              tmp33 = closure_7;
              tmp34 = closure_8;
              str5 = "animate-always";
              tmp32 = closure_7(left, closure_8, "animate-always");
            }
            size2.left = tmp32;
            size2.height = obj6.get().height;
            size2.width = obj6.get().width;
            num10 = 0;
            if (0 !== num2) {
              tmp35 = closure_7;
              tmp36 = closure_12;
              str6 = "animate-always";
              num10 = closure_7(num2, closure_12, "animate-always");
            }
            size2.opacity = num10;
            return size2;
          }
          tmp13 = closure_4;
          top = closure_4.get().top;
          num8 = 1;
          if (null == value2) {
            num8 = 0;
          }
          num2 = num8;
          left = closure_4.get().left;
        }
      }
      return { display: "none" };
    }
  }
  let items1 = [tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  SortableDragPreviewNativeTsx2.__closure = items1;
  SortableDragPreviewNativeTsx2.__workletHash = 13755998548208;
  SortableDragPreviewNativeTsx2.__initData = tmp4;
  const style = _mod1659.useAnimatedStyle(SortableDragPreviewNativeTsx2);
  return jsx(_modDef1659.View, { style, "aria-hidden": true, children: children.children });
}
