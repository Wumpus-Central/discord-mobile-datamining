// discord_app/modules/user_profile/native/UserProfileWidgetReorderList.tsx
import useStableCallbackDefault from "../../../hooks/useStableCallback.tsx";
import useReorderableItemDefault from "useReorderableItem.tsx";
import useReorderAutoScrollDefault from "useReorderAutoScroll.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const _modDef1660 = tmp13(1660);
const require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5310);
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
  code: "(function UserProfileWidgetReorderListTsx3(slot,order){let[getItemTop,heights,gap]=this.__closure;return{x:0,y:getItemTop(order,heights.get(),gap,slot)};})",
};
let closure_10 = {
  code: "(function UserProfileWidgetReorderListTsx4(_x,top,order,from){let[heights,id,gap]=this.__closure;var _itemHeights$id;const itemHeights=heights.get();const bottom=top+((_itemHeights$id=itemHeights[id])!==null&&_itemHeights$id!==void 0?_itemHeights$id:0);let to=0;let otherTop=0;for(let i=0;i<order.length;i++){var _itemHeights$order$i;const otherHeight=(_itemHeights$order$i=itemHeights[order[i]])!==null&&_itemHeights$order$i!==void 0?_itemHeights$order$i:0;if(i!==from){const otherCenter=otherTop+otherHeight/2;if(i<from?top>otherCenter:bottom>otherCenter){to++;}}otherTop+=otherHeight+gap;}return to;})",
};
let closure_11 = {
  code: "(function UserProfileWidgetReorderListTsx5(){let[orderShared,id,getItemTop,heights,gap]=this.__closure;const order=orderShared.get();const slot=order.indexOf(id);if(slot<0){return null;}return{top:getItemTop(order,heights.get(),gap,slot),slot:slot};})",
};
let closure_12 = {
  code: "(function UserProfileWidgetReorderListTsx6(target,previousTarget){let[isDragging,positionY,isDropping,withTiming,timingStandard]=this.__closure;if(target==null||isDragging.get()){return;}if(previousTarget==null){positionY.set(target.top);return;}if(target.top===previousTarget.top){return;}if(previousTarget.slot===target.slot){positionY.set(target.top);isDropping.set(false);return;}positionY.set(withTiming(target.top,timingStandard));})",
};
let closure_13 = {
  code: "(function UserProfileWidgetReorderListTsx7(){let[isDragging,isDropping,positionY,scale]=this.__closure;return{zIndex:isDragging.get()?20:isDropping.get()?10:0,transform:[{translateY:positionY.get()},{scale:scale.get()}]};})",
};
let closure_14 = {
  code: "(function UserProfileWidgetReorderListTsx8(current){let[id,height]=this.__closure;if(current[id]===height){return current;}return{...current,[id]:height};})",
};
let closure_15 = noop.memo(function ReorderableListItem(id) {
  id = id.id;
  ({ gap, orderShared, heights } = id);
  ({
    index,
    count,
    isAnyDragActive,
    scrollRef,
    scrollOffset,
    autoScrollSpeed,
    onMove,
    getMovedAnnouncement,
    renderItem,
  } = id);
  items = [closure_9, getItemTop, heights, gap];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp3, tmp4, tmp5, tmp6] = items;
  class UserProfileWidgetReorderListTsx3 {
    constructor(arg0, arg1) {
      point = { x: 0, y: closure_0(arg1, closure_1.get(), closure_2, id) };
      return point;
    }
  }
  let items1 = [tmp4, tmp5, tmp6];
  UserProfileWidgetReorderListTsx3.__closure = items1;
  UserProfileWidgetReorderListTsx3.__workletHash = 8762262681716;
  UserProfileWidgetReorderListTsx3.__initData = tmp3;
  const items2 = [heights, gap];
  const items3 = [closure_10, heights, id, gap];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp8, tmp9, tmp10, tmp11] = items3;
  class UserProfileWidgetReorderListTsx4 {
    constructor(arg0, arg1, arg2, arg3) {
      value = closure_0.get();
      num = value[closure_1];
      if (num == null) {
        num = 0;
      }
      num2 = 0;
      num3 = 0;
      num4 = 0;
      num5 = 0;
      if (0 < arg2.length) {
        do {
          num6 = value[arg2[num2]];
          tmp3 = num2;
          tmp4 = num3;
          tmp5 = num4;
          if (num6 == null) {
            num6 = 0;
          }
          sum1 = num4;
          if (num2 !== arg3) {
            sum = num3 + num6 / 2;
            sum1 = num4;
            if (num2 < arg3 ? arg1 > sum : tmp2 > sum) {
              sum1 = num4 + 1;
            }
          }
          tmp8 = closure_2;
          num3 = num3 + (num6 + closure_2);
          num2 = num2 + 1;
          num4 = sum1;
          num5 = sum1;
        } while (num2 < arg2.length);
      }
      return num5;
    }
  }
  const items4 = [tmp9, tmp10, tmp11];
  UserProfileWidgetReorderListTsx4.__closure = items4;
  UserProfileWidgetReorderListTsx4.__workletHash = 6589844231317;
  UserProfileWidgetReorderListTsx4.__initData = tmp8;
  const items5 = [id, gap, heights];
  const callback = noop.useCallback(UserProfileWidgetReorderListTsx3, items2);
  const callback1 = obj.useCallback(UserProfileWidgetReorderListTsx4, items5);
  const tmp15 = useReorderableItemDefault({
    id,
    index,
    count,
    axes: "y",
    liftScale: 1.03,
    orderShared,
    isAnyDragActive,
    scrollRef,
    scrollOffset,
    autoScrollSpeed,
    getOffsetForSlot: callback,
    getSlotForPosition: callback1,
    getMovedAnnouncement,
    onMove,
  });
  ({ isDragging, isDropping, positionY } = tmp15);
  ({ holdGesture, handleGesture, scale, accessibilityActions, onAccessibilityAction } = tmp15);
  const tmp = closure_6();
  const items6 = [closure_11, orderShared, id, getItemTop, heights, gap];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items6;
  class UserProfileWidgetReorderListTsx5 {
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
  const items7 = [tmp18, tmp19, tmp20, tmp21, tmp22];
  UserProfileWidgetReorderListTsx5.__closure = items7;
  UserProfileWidgetReorderListTsx5.__workletHash = 10742537895873;
  UserProfileWidgetReorderListTsx5.__initData = tmp17;
  const items8 = [
    closure_12,
    isDragging,
    positionY,
    isDropping,
    require("timing/timing").withTiming,
    require("timingPresets").timingStandard,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  c4 = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items8;
  class UserProfileWidgetReorderListTsx6 {
    constructor(arg0, arg1) {
      if (null != id) {
        tmp13 = closure_0;
        if (!closure_0.get()) {
          tmp = arg1;
          if (null != arg1) {
            if (id.top !== arg1.top) {
              if (arg1.slot === id.slot) {
                tmp9 = closure_1;
                result = closure_1.set(id.top);
                tmp11 = closure_2;
                flag = false;
                result1 = closure_2.set(false);
              } else {
                tmp4 = closure_1;
                tmp5 = closure_3;
                tmp6 = closure_4;
                result2 = closure_1.set(closure_3(id.top, closure_4));
              }
              return tmp8;
            }
          } else {
            tmp2 = closure_1;
            result3 = closure_1.set(id.top);
          }
        }
      }
      return;
    }
  }
  const items9 = [tmp24, tmp25, tmp26, tmp27, tmp28];
  UserProfileWidgetReorderListTsx6.__closure = items9;
  UserProfileWidgetReorderListTsx6.__workletHash = 3145242184850;
  UserProfileWidgetReorderListTsx6.__initData = tmp23;
  const animatedReaction = require("../../../../_runtime/metro/01660__.js").useAnimatedReaction(
    UserProfileWidgetReorderListTsx5,
    UserProfileWidgetReorderListTsx6,
  );
  let obj2 = require("../../../../_runtime/metro/01660__.js");
  const items10 = [closure_13, isDragging, isDropping, positionY, scale];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp30, tmp31, tmp32, tmp33, tmp34] = items10;
  class UserProfileWidgetReorderListTsx7 {
    constructor() {
      num = 20;
      if (!closure_0.get()) {
        tmp = closure_1;
        num2 = 0;
        if (closure_1.get()) {
          num2 = 10;
        }
        num = num2;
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
  const items11 = [tmp31, tmp32, tmp33, tmp34];
  UserProfileWidgetReorderListTsx7.__closure = items11;
  UserProfileWidgetReorderListTsx7.__workletHash = 496109738787;
  UserProfileWidgetReorderListTsx7.__initData = tmp30;
  const items12 = [heights, id];
  const animatedStyle = require("../../../../_runtime/metro/01660__.js").useAnimatedStyle(
    UserProfileWidgetReorderListTsx7,
  );
  const callback2 = obj.useCallback((nativeEvent) => {
    items = [closure_14, c0, nativeEvent.nativeEvent.layout.height];
    c0 = undefined;
    _undefined2 = undefined;
    [tmp, tmp2, tmp3] = items;
    class UserProfileWidgetReorderListTsx8 {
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
    UserProfileWidgetReorderListTsx8.__closure = items1;
    UserProfileWidgetReorderListTsx8.__workletHash = 14896157823704;
    UserProfileWidgetReorderListTsx8.__initData = tmp;
    _undefined2.modify(UserProfileWidgetReorderListTsx8);
  }, items12);
  const obj3 = { gesture: holdGesture, children: null };
  const obj4 = { accessible: true, accessibilityActions, onAccessibilityAction, style: null, children: null };
  const items13 = [tmp.item, animatedStyle];
  obj4.style = items13;
  const tmp16Result = require("../../../../_runtime/metro/01660__.js");
  obj4.children = <c4 onLayout={callback2}>{renderItem(id, handleGesture)}</c4>;
  obj3.children = jsx(_modDef1660.View, {
    accessible: true,
    accessibilityActions,
    onAccessibilityAction,
    style: null,
    children: null,
  });
  return jsx(require("LegacyBaseButton").GestureDetector, { gesture: holdGesture, children: null });
});
let closure_16 = {
  code: "(function UserProfileWidgetReorderListTsx9(){let[orderShared,heights,getListHeight,gap]=this.__closure;const order=orderShared.get();const itemHeights=heights.get();const isMeasured=order.every(function(id){return itemHeights[id]!=null;});return{height:getListHeight(order,itemHeights,gap),opacity:isMeasured?1:0};})",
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
  const sharedValue = require("../../../../_runtime/metro/01660__.js").useSharedValue(ids);
  let obj = require("../../../../_runtime/metro/01660__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01660__.js").useSharedValue({});
  const obj2 = require("../../../../_runtime/metro/01660__.js");
  sharedValue2 = require("../../../../_runtime/metro/01660__.js").useSharedValue(false);
  onMove = useStableCallbackDefault(onMove);
  getMovedAnnouncement = useStableCallbackDefault(getMovedAnnouncement);
  const obj3 = require("../../../../_runtime/metro/01660__.js");
  ({ scrollOffset: c9, autoScrollSpeed: c10 } = useReorderAutoScrollDefault(scrollRef));
  items = [ids, sharedValue2, sharedValue];
  const effect = noop.useEffect(() => {
    if (!sharedValue2.get()) {
      const result = sharedValue.set(c0);
    }
  }, items);
  const tmp7 = useReorderAutoScrollDefault(scrollRef);
  const items1 = [closure_16, sharedValue, sharedValue1, getMovedAnnouncement, gap];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp9, tmp10, tmp11, tmp12, tmp13] = items1;
  class UserProfileWidgetReorderListTsx9 {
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
  UserProfileWidgetReorderListTsx9.__closure = items2;
  UserProfileWidgetReorderListTsx9.__workletHash = 6843825587723;
  UserProfileWidgetReorderListTsx9.__initData = tmp9;
  const animatedStyle = require("../../../../_runtime/metro/01660__.js").useAnimatedStyle(
    UserProfileWidgetReorderListTsx9,
  );
  const obj5 = {
    accessibilityRole: "list",
    style: null,
    children: ids.map((id, index) => (
      <closure_15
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
  return sharedValue1(_modDef1660.View, obj5);
}
