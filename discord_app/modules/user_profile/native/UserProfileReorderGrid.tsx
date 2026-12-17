// discord_app/modules/user_profile/native/UserProfileReorderGrid.tsx
import util from "../../../intl/index.native.tsx";
import _mod1661 from "../../../../_runtime/metro/01661__.js";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../design/animation/reanimated/timing/timingPresets.tsx";
import LegacyBaseButton from "../../../../_runtime/07109_LegacyBaseButton.js";
import useStableCallbackDefault from "../../../hooks/useStableCallback.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;
const _modDef1661 = _mod1661;

const useReorderAutoScrollDefault = tmp6(15164);
require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5315);
let closure_8 = createStyles.createStyles({
  grid: { position: "relative", width: "100%" },
  tile: { position: "absolute" },
  unmeasured: { opacity: 0 },
});
let items = [
  {
    code: "(function getSlotOffset_UserProfileReorderGridTsx1(index,columns,itemWidth,itemHeight,gap){return{x:index%columns*(itemWidth+gap),y:Math.floor(index/columns)*(itemHeight+gap)};})",
  },
];
[tmp4] = items;
function getSlotOffset(arg0, arg1, arg2, arg3, arg4) {
  const point = { x: (arg0 % arg1) * (arg2 + arg4), y: Math.floor(arg0 / arg1) * (arg3 + arg4) };
  return point;
}
getSlotOffset.__workletHash = 13266168904076;
getSlotOffset.__initData = tmp4;
let closure_10 = {
  code: "(function UserProfileReorderGridTsx2(slot){let[getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;return getSlotOffset(slot,columns,itemWidth,itemHeight,gap);})",
};
let closure_11 = {
  code: "(function UserProfileReorderGridTsx3(x,y,order){let[clamp,itemWidth,gap,columns,itemHeight]=this.__closure;const column=clamp(Math.floor((x+itemWidth/2)/(itemWidth+gap)),0,columns-1);const row=Math.max(Math.floor((y+itemHeight/2)/(itemHeight+gap)),0);return clamp(row*columns+column,0,order.length-1);})",
};
let closure_12 = {
  code: '(function UserProfileReorderGridTsx4(){let[orderShared,id,getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;const slot=orderShared.get().indexOf(id);if(slot<0){return null;}const offset=getSlotOffset(slot,columns,itemWidth,itemHeight,gap);return{x:offset.x,y:offset.y,layoutKey:columns+":"+itemWidth+":"+itemHeight};})',
};
let closure_13 = {
  code: "(function UserProfileReorderGridTsx5(target,previousTarget){let[isDragging,positionX,positionY,isDropping,withTiming,timingStandard]=this.__closure;if(target==null||isDragging.get()){return;}if(previousTarget==null||previousTarget.layoutKey!==target.layoutKey){positionX.set(target.x);positionY.set(target.y);isDropping.set(false);return;}if(target.x!==previousTarget.x){positionX.set(withTiming(target.x,timingStandard));}if(target.y!==previousTarget.y){positionY.set(withTiming(target.y,timingStandard));}})",
};
let closure_14 = {
  code: "(function UserProfileReorderGridTsx6(){let[isDragging,dragOrigin,isDropping,positionX,positionY,scale]=this.__closure;const dragging=isDragging.get();const origin=dragOrigin.get();return{zIndex:dragging?20:isDropping.get()?10:0,left:dragging?origin.x:positionX.get(),top:dragging?origin.y:positionY.get(),transform:dragging?[{translateX:positionX.get()-origin.x},{translateY:positionY.get()-origin.y},{scale:scale.get()}]:[{scale:scale.get()}]};})",
};
let closure_15 = noop.memo(function ReorderableTileInner(id) {
  id = id.id;
  ({ index, columns, itemWidth, itemHeight, gap, orderShared, renderOverlay, extraAccessibilityActions } = id);
  ({
    count,
    accessibilityLabel,
    isDragActive,
    scrollRef,
    scrollOffset,
    autoScrollSpeed,
    getMovedAnnouncement,
    onCommitOrder,
    renderItem,
  } = id);
  const tmp = closure_8();
  items = [closure_10, getSlotOffset, columns, itemWidth, itemHeight, gap];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8] = items;
  class UserProfileReorderGridTsx2 {
    constructor(arg0) {
      return closure_0(id, closure_1, closure_2, closure_3, closure_4);
    }
  }
  let items1 = [tmp4, tmp5, tmp6, tmp7, tmp8];
  UserProfileReorderGridTsx2.__closure = items1;
  UserProfileReorderGridTsx2.__workletHash = 17571168869057;
  UserProfileReorderGridTsx2.__initData = tmp3;
  const items2 = [columns, itemWidth, itemHeight, gap];
  const items3 = [closure_11, , , , ,];
  const callback = noop.useCallback(UserProfileReorderGridTsx2, items2);
  items3[1] = _mod1661.clamp;
  items3[2] = itemWidth;
  items3[3] = gap;
  items3[4] = columns;
  items3[5] = itemHeight;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items3;
  class UserProfileReorderGridTsx3 {
    constructor(arg0, arg1, arg2) {
      tmp = closure_0(Math.floor((id + closure_1 / 2) / (closure_1 + closure_2)), 0, closure_3 - 1);
      return closure_0(
        Math.max(Math.floor((arg1 + closure_4 / 2) / (closure_4 + closure_2)), 0) * closure_3 + tmp,
        0,
        arg2.length - 1,
      );
    }
  }
  const items4 = [tmp13, tmp14, tmp15, tmp16, tmp17];
  UserProfileReorderGridTsx3.__closure = items4;
  UserProfileReorderGridTsx3.__workletHash = 11232120316604;
  UserProfileReorderGridTsx3.__initData = tmp12;
  const items5 = [columns, itemWidth, itemHeight, gap];
  const callback1 = noop.useCallback(UserProfileReorderGridTsx3, items5);
  let obj2 = {
    id,
    index,
    count,
    axes: "xy",
    liftScale: 1.03,
    initialOffset: null,
    orderShared: null,
    isAnyDragActive: null,
    scrollRef: null,
    scrollOffset: null,
    autoScrollSpeed: null,
    getOffsetForSlot: null,
    getSlotForPosition: null,
    getMovedAnnouncement: null,
    onCommitOrder: null,
  };
  if (typeof getSlotOffset === "function") {
    let point = { x: (index % columns) * (itemWidth + gap), y: null };
    const _Math = Math;
    point.y = Math.floor(index / columns) * (itemHeight + gap);
    obj2.initialOffset = point;
    obj2.orderShared = orderShared;
    obj2.isAnyDragActive = isDragActive;
    obj2.scrollRef = scrollRef;
    obj2.scrollOffset = scrollOffset;
    obj2.autoScrollSpeed = autoScrollSpeed;
    obj2.getOffsetForSlot = callback;
    obj2.getSlotForPosition = callback1;
    obj2.getMovedAnnouncement = getMovedAnnouncement;
    obj2.onCommitOrder = onCommitOrder;
    ({
      isDragging,
      isDropping,
      positionX,
      positionY,
      accessibilityActions,
      onAccessibilityAction: c3,
      holdGesture,
      handleGesture,
      dragOrigin,
      scale,
    } = tmp20(obj2));
    const tmp20Result = tmp20(obj2);
    const items6 = [closure_12, orderShared, id, getSlotOffset, columns, itemWidth, itemHeight, gap];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    class UserProfileReorderGridTsx2 {
      constructor(arg0) {
        return closure_0(id, closure_1, closure_2, closure_3, closure_4);
      }
    }
    [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items6;
    class UserProfileReorderGridTsx4 {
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
    const items7 = [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
    UserProfileReorderGridTsx4.__closure = items7;
    UserProfileReorderGridTsx4.__workletHash = 3903548205548;
    UserProfileReorderGridTsx4.__initData = tmp25;
    const items8 = [
      closure_13,
      isDragging,
      positionX,
      positionY,
      isDropping,
      timing_timing.withTiming,
      timingPresets.timingStandard,
    ];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41] = items8;
    class UserProfileReorderGridTsx5 {
      constructor(arg0, arg1) {
        if (null != id) {
          tmp16 = closure_0;
          if (!closure_0.get()) {
            tmp = arg1;
            if (null != arg1) {
              if (arg1.layoutKey === id.layoutKey) {
                if (id.x !== arg1.x) {
                  tmp2 = closure_1;
                  tmp3 = closure_4;
                  tmp4 = closure_5;
                  result = closure_1.set(closure_4(id.x, closure_5));
                }
                if (id.y !== arg1.y) {
                  tmp6 = closure_2;
                  tmp7 = closure_4;
                  tmp8 = closure_5;
                  result1 = closure_2.set(closure_4(id.y, closure_5));
                }
              }
            }
            tmp10 = closure_1;
            result2 = closure_1.set(id.x);
            tmp12 = closure_2;
            result3 = closure_2.set(id.y);
            tmp14 = closure_3;
            flag = false;
            result4 = closure_3.set(false);
            return;
          }
        }
        return;
      }
    }
    class UserProfileReorderGridTsx3 {
      constructor(arg0, arg1, arg2) {
        tmp = closure_0(Math.floor((id + closure_1 / 2) / (closure_1 + closure_2)), 0, closure_3 - 1);
        return closure_0(
          Math.max(Math.floor((arg1 + closure_4 / 2) / (closure_4 + closure_2)), 0) * closure_3 + tmp,
          0,
          arg2.length - 1,
        );
      }
    }
    tmp42[0] = tmp36;
    tmp42[1] = tmp37;
    tmp42[2] = tmp38;
    tmp42[3] = tmp39;
    tmp42[4] = tmp40;
    tmp42[5] = tmp41;
    UserProfileReorderGridTsx5.__closure = tmp42;
    UserProfileReorderGridTsx5.__workletHash = 12805572799820;
    UserProfileReorderGridTsx5.__initData = tmp35;
    const animatedReaction = _mod1661.useAnimatedReaction(UserProfileReorderGridTsx4, UserProfileReorderGridTsx5);
    const tmp10Result = _mod1661;
    const items9 = [closure_14, isDragging, dragOrigin, isDropping, positionX, positionY, scale];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52] = items9;
    class UserProfileReorderGridTsx6 {
      constructor() {
        value = closure_0.get();
        point = closure_1.get();
        num = 20;
        if (!value) {
          tmp2 = closure_2;
          num2 = 0;
          if (closure_2.get()) {
            num2 = 10;
          }
          num = num2;
        }
        rect = { zIndex: num, left: null, top: null, transform: null };
        if (value) {
          x = point.x;
        } else {
          tmp3 = closure_3;
          x = closure_3.get();
        }
        rect.left = x;
        if (value) {
          y = point.y;
        } else {
          tmp4 = closure_4;
          y = closure_4.get();
        }
        rect.top = y;
        if (value) {
          obj1 = { translateX: null };
          tmp6 = closure_3;
          obj1.translateX = closure_3.get() - point.x;
          items = [, ,];
          items[0] = obj1;
          obj6 = { translateY: null };
          tmp7 = closure_4;
          obj6.translateY = closure_4.get() - point.y;
          items[1] = obj6;
          obj7 = { scale: null };
          tmp8 = closure_5;
          obj7.scale = closure_5.get();
          items[2] = obj7;
          items1 = items;
        } else {
          obj8 = { scale: null };
          tmp5 = closure_5;
          obj8.scale = closure_5.get();
          items1 = [];
          items1[0] = obj8;
        }
        rect.transform = items1;
        return rect;
      }
    }
    const items10 = [tmp47, tmp48, tmp49, tmp50, tmp51, tmp52];
    UserProfileReorderGridTsx6.__closure = items10;
    UserProfileReorderGridTsx6.__workletHash = 14945309530702;
    UserProfileReorderGridTsx6.__initData = tmp46;
    let arr12 = accessibilityActions;
    const animatedStyle = _mod1661.useAnimatedStyle(UserProfileReorderGridTsx6);
    if (null != extraAccessibilityActions) {
      const items11 = [];
      HermesBuiltin.arraySpread(extraAccessibilityActions, HermesBuiltin.arraySpread(accessibilityActions, 0));
      arr12 = items11;
    }
    let obj3 = {
      accessible: true,
      accessibilityLabel,
      accessibilityActions: arr12,
      accessibilityHint: null,
      onAccessibilityAction: null,
      style: null,
      children: null,
    };
    let stringResult;
    if (arr12.length > 0) {
      const intl = util.intl;
      stringResult = intl.string(util.t.X2x0MF);
    }
    obj3.accessibilityHint = stringResult;
    obj3.onAccessibilityAction = function handleAccessibilityAction(nativeEvent) {
      const actionName = nativeEvent.nativeEvent.actionName;
      let someResult;
      if (_undefined2 != null) {
        someResult = _undefined2.some((name) => name.name === actionName);
      }
      if (someResult != null) {
        if (someResult) {
          if (c2 != null) {
            tmp2(c0, actionName);
          }
        }
      }
      _undefined4(nativeEvent);
    };
    const items12 = [tmp.tile, , ,];
    let obj4 = { width: itemWidth };
    items12[1] = obj4;
    if (itemHeight > 0) {
      const obj5 = { height: itemHeight };
      let unmeasured = obj5;
    } else {
      unmeasured = tmp.unmeasured;
    }
    items12[2] = unmeasured;
    items12[3] = animatedStyle;
    obj3.style = items12;
    const obj6 = { gesture: holdGesture, children: null };
    const obj7 = { "aria-hidden": true, children: renderItem(id, handleGesture) };
    obj6.children = timestampProducer(hasOwnProperty, obj7);
    const items13 = [timestampProducer(LegacyBaseButton.GestureDetector, obj6)];
    let tmp62Result = null;
    if (null != renderOverlay) {
      const obj8 = {
        "aria-hidden": true,
        pointerEvents: "box-none",
        style: React4.absoluteFill,
        children: renderOverlay(id),
      };
      tmp62Result = timestampProducer(hasOwnProperty, obj8);
    }
    items13[1] = tmp62Result;
    obj3.children = items13;
    return metroImportDefault(_modDef1661.View, obj3);
  } else {
    throw new TypeError("Trying to call a non-function");
  }
});
let closure_16 = {
  code: "(function UserProfileReorderGridTsx7(){let[isDragActive]=this.__closure;return isDragActive.get();})",
};
let closure_17 = {
  code: "(function UserProfileReorderGridTsx8(isActive,wasActive){let[scheduleOnRN,syncPendingIds]=this.__closure;if(wasActive!=null&&wasActive&&!isActive){scheduleOnRN(syncPendingIds);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileReorderGrid.tsx");

export default function UserProfileReorderGrid(ids) {
  ids = ids.ids;
  _require = ids;
  const columns = ids.columns;
  importDefault = columns;
  ({ itemWidth: dependencyMap, itemHeight } = ids);
  const gap = ids.gap;
  const scrollRef = ids.scrollRef;
  ({
    getItemAccessibilityLabel: closure_6,
    onCommitOrder: closure_7,
    renderItem: closure_8,
    renderOverlay: getSlotOffset,
    extraAccessibilityActions: closure_10,
    onExtraAccessibilityAction: closure_11,
  } = ids);
  c19 = undefined;
  c20 = undefined;
  let tmp = renderItem();
  const tmp2 = _require;
  const sharedValue = require("../../../../_runtime/metro/01661__.js").useSharedValue(ids);
  const obj = require("../../../../_runtime/metro/01661__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01661__.js").useSharedValue(false);
  itemHeight.useRef(ids);
  itemHeight.useRef(false);
  const onCommitOrder = useStableCallbackDefault((arg0, arg1) => {
    closure_15.current = false;
    const tmp = false !== closure_1_7(arg0, arg1);
    if (!tmp) {
      const result = sharedValue.set(ref.current);
    }
    return tmp;
  });
  const getMovedAnnouncement = useStableCallbackDefault(ids.getMovedAnnouncement);
  const onExtraAccessibilityAction = useStableCallbackDefault((arg0, arg1) => {
    let tmpResult;
    if (closure_1_11 != null) {
      tmpResult = tmp(arg0, arg1);
    }
    return tmpResult;
  });
  items = [ids, sharedValue1, sharedValue];
  const effect = itemHeight.useEffect(() => {
    closure_14.current = current;
    if (sharedValue1.get()) {
      closure_15.current = true;
    } else {
      const result = sharedValue.set(current);
    }
  }, items);
  const items1 = [sharedValue1, sharedValue];
  const callback = itemHeight.useCallback(() => {
    current = ref2.current;
    if (current) {
      current = !sharedValue1.get();
    }
    if (current) {
      ref2.current = false;
      const result = sharedValue.set(ref.current);
    }
  }, items1);
  const obj2 = require("../../../../_runtime/metro/01661__.js");
  const items2 = [onCommitOrder, sharedValue1];
  _require = undefined;
  [tmp9, tmp10] = items2;
  class UserProfileReorderGridTsx7 {
    constructor() {
      return closure_0.get();
    }
  }
  const items3 = [tmp10];
  UserProfileReorderGridTsx7.__closure = items3;
  UserProfileReorderGridTsx7.__workletHash = 13522877351132;
  UserProfileReorderGridTsx7.__initData = tmp9;
  const items4 = [getMovedAnnouncement, tmp2(1714).scheduleOnRN, callback];
  _require = undefined;
  importDefault = undefined;
  [tmp11, tmp12, tmp13] = items4;
  class UserProfileReorderGridTsx8 {
    constructor(arg0, arg1) {
      tmp = null != arg1 && arg1;
      if (tmp) {
        tmp2 = ids;
        tmp = !ids;
      }
      if (tmp) {
        tmp3 = closure_0;
        tmp4 = closure_1;
        tmp5 = closure_0(closure_1);
      }
      return;
    }
  }
  const items5 = [tmp12, tmp13];
  UserProfileReorderGridTsx8.__closure = items5;
  UserProfileReorderGridTsx8.__workletHash = 1897461921958;
  UserProfileReorderGridTsx8.__initData = tmp11;
  const animatedReaction = require("../../../../_runtime/metro/01661__.js").useAnimatedReaction(
    UserProfileReorderGridTsx7,
    UserProfileReorderGridTsx8,
  );
  const obj3 = require("../../../../_runtime/metro/01661__.js");
  ({ scrollOffset: c19, autoScrollSpeed: c20 } = useReorderAutoScrollDefault(scrollRef));
  const rounded = Math.ceil(ids.length / columns);
  let num = 0;
  if (rounded > 0) {
    num = rounded * itemHeight + (rounded - 1) * gap;
  }
  const obj4 = {
    accessibilityRole: "list",
    style: null,
    children: ids.map((id, index) =>
      timestampProducer(
        closure_15,
        {
          id,
          index,
          count: current.length,
          accessibilityLabel: closure_1_6(id),
          columns,
          itemWidth,
          itemHeight,
          gap,
          orderShared: sharedValue,
          isDragActive: sharedValue1,
          scrollRef,
          scrollOffset,
          autoScrollSpeed,
          getMovedAnnouncement,
          onCommitOrder,
          renderItem,
          renderOverlay,
          extraAccessibilityActions,
          onExtraAccessibilityAction,
        },
        id,
      ),
    ),
  };
  const items6 = [tmp.grid, { height: num }];
  obj4.style = items6;
  return closure_6(scrollRef, obj4);
}
