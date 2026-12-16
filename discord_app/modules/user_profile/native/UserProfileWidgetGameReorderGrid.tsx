// discord_app/modules/user_profile/native/UserProfileWidgetGameReorderGrid.tsx
import util from "../../../intl/index.native.tsx";
import _mod1660 from "../../../../_runtime/metro/01660__.js";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import timingPresets from "../../../design/animation/reanimated/timing/timingPresets.tsx";
import LegacyBaseButton from "../../../../_runtime/07094_LegacyBaseButton.js";
import useGameNameAndCoverImageDefault from "../../games/hooks/useGameNameAndCoverImage.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const _modDef1660 = _mod1660;

require = fn;
function getGameMovedAnnouncement(from, to) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t.ndXhdC, { from, to });
}
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5310);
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
let closure_9 = {
  code: "(function UserProfileWidgetGameReorderGridTsx2(slot){let[getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;return getSlotOffset(slot,columns,itemWidth,itemHeight,gap);})",
};
let closure_10 = {
  code: "(function UserProfileWidgetGameReorderGridTsx3(x,y,order){let[clamp,itemWidth,gap,columns,itemHeight]=this.__closure;const column=clamp(Math.floor((x+itemWidth/2)/(itemWidth+gap)),0,columns-1);const row=Math.max(Math.floor((y+itemHeight/2)/(itemHeight+gap)),0);return clamp(row*columns+column,0,order.length-1);})",
};
let closure_11 = {
  code: '(function UserProfileWidgetGameReorderGridTsx4(){let[orderShared,gameId,getSlotOffset,columns,itemWidth,itemHeight,gap]=this.__closure;const slot=orderShared.get().indexOf(gameId);if(slot<0){return null;}const offset=getSlotOffset(slot,columns,itemWidth,itemHeight,gap);return{x:offset.x,y:offset.y,layoutKey:columns+":"+itemWidth+":"+itemHeight};})',
};
let closure_12 = {
  code: "(function UserProfileWidgetGameReorderGridTsx5(target,previousTarget){let[isDragging,positionX,positionY,isDropping,withTiming,timingStandard]=this.__closure;if(target==null||isDragging.get()){return;}if(previousTarget==null||previousTarget.layoutKey!==target.layoutKey){positionX.set(target.x);positionY.set(target.y);isDropping.set(false);return;}if(target.x!==previousTarget.x){positionX.set(withTiming(target.x,timingStandard));}if(target.y!==previousTarget.y){positionY.set(withTiming(target.y,timingStandard));}})",
};
let closure_13 = {
  code: "(function UserProfileWidgetGameReorderGridTsx6(){let[isDragging,dragOrigin,isDropping,positionX,positionY,scale]=this.__closure;const dragging=isDragging.get();const origin=dragOrigin.get();return{zIndex:dragging?20:isDropping.get()?10:0,left:dragging?origin.x:positionX.get(),top:dragging?origin.y:positionY.get(),transform:dragging?[{translateX:positionX.get()-origin.x},{translateY:positionY.get()-origin.y},{scale:scale.get()}]:[{scale:scale.get()}]};})",
};
let closure_14 = noop.memo(function ReorderableGameTile(arg0) {
  ({ gameId, index, columns, itemWidth, itemHeight, gap, orderShared } = arg0);
  ({ count, isDragActive, scrollRef, scrollOffset, autoScrollSpeed, onCommitOrder, renderGame } = arg0);
  const tmp = closure_6();
  const tmp4 = useGameNameAndCoverImageDefault(gameId);
  let gameName = tmp4.gameName;
  items = [closure_9, getSlotOffset, columns, itemWidth, itemHeight, gap];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11] = items;
  class UserProfileWidgetGameReorderGridTsx2 {
    constructor(arg0) {
      return closure_0(arg0, closure_1, closure_2, closure_3, closure_4);
    }
  }
  let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11];
  UserProfileWidgetGameReorderGridTsx2.__closure = items1;
  UserProfileWidgetGameReorderGridTsx2.__workletHash = 14073886076035;
  UserProfileWidgetGameReorderGridTsx2.__initData = tmp6;
  const items2 = [columns, itemWidth, itemHeight, gap];
  const items3 = [closure_10, , , , ,];
  const callback = noop.useCallback(UserProfileWidgetGameReorderGridTsx2, items2);
  items3[1] = _mod1660.clamp;
  items3[2] = itemWidth;
  items3[3] = gap;
  items3[4] = columns;
  items3[5] = itemHeight;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items3;
  class UserProfileWidgetGameReorderGridTsx3 {
    constructor(arg0, arg1, arg2) {
      tmp = closure_0(Math.floor((arg0 + closure_1 / 2) / (closure_1 + closure_2)), 0, closure_3 - 1);
      return closure_0(
        Math.max(Math.floor((arg1 + closure_4 / 2) / (closure_4 + closure_2)), 0) * closure_3 + tmp,
        0,
        arg2.length - 1,
      );
    }
  }
  const items4 = [tmp15, tmp16, tmp17, tmp18, tmp19];
  UserProfileWidgetGameReorderGridTsx3.__closure = items4;
  UserProfileWidgetGameReorderGridTsx3.__workletHash = 468680456958;
  UserProfileWidgetGameReorderGridTsx3.__initData = tmp14;
  const items5 = [columns, itemWidth, itemHeight, gap];
  const callback1 = noop.useCallback(UserProfileWidgetGameReorderGridTsx3, items5);
  let obj2 = {
    id: gameId,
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
    obj2.getMovedAnnouncement = getGameMovedAnnouncement;
    obj2.onCommitOrder = onCommitOrder;
    ({
      isDragging,
      isDropping,
      positionX,
      positionY,
      holdGesture,
      handleGesture,
      dragOrigin,
      scale,
      accessibilityActions,
      onAccessibilityAction,
    } = tmp21(obj2));
    const tmp21Result = tmp21(obj2);
    const items6 = [closure_11, orderShared, gameId, getSlotOffset, columns, itemWidth, itemHeight, gap];
    c0 = undefined;
    class UserProfileWidgetGameReorderGridTsx2 {
      constructor(arg0) {
        return closure_0(arg0, closure_1, closure_2, closure_3, closure_4);
      }
    }
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    [tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items6;
    class UserProfileWidgetGameReorderGridTsx4 {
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
    const items7 = [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
    UserProfileWidgetGameReorderGridTsx4.__closure = items7;
    UserProfileWidgetGameReorderGridTsx4.__workletHash = 5395835905838;
    UserProfileWidgetGameReorderGridTsx4.__initData = tmp27;
    const items8 = [
      closure_12,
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
    class UserProfileWidgetGameReorderGridTsx3 {
      constructor(arg0, arg1, arg2) {
        tmp = closure_0(Math.floor((arg0 + closure_1 / 2) / (closure_1 + closure_2)), 0, closure_3 - 1);
        return closure_0(
          Math.max(Math.floor((arg1 + closure_4 / 2) / (closure_4 + closure_2)), 0) * closure_3 + tmp,
          0,
          arg2.length - 1,
        );
      }
    }
    c5 = undefined;
    [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43] = items8;
    class UserProfileWidgetGameReorderGridTsx5 {
      constructor(arg0, arg1) {
        if (null != arg0) {
          tmp16 = closure_0;
          if (!closure_0.get()) {
            tmp = arg1;
            if (null != arg1) {
              if (arg1.layoutKey === arg0.layoutKey) {
                if (arg0.x !== arg1.x) {
                  tmp2 = closure_1;
                  tmp3 = closure_4;
                  tmp4 = closure_5;
                  result = closure_1.set(closure_4(arg0.x, closure_5));
                }
                if (arg0.y !== arg1.y) {
                  tmp6 = closure_2;
                  tmp7 = closure_4;
                  tmp8 = closure_5;
                  result1 = closure_2.set(closure_4(arg0.y, closure_5));
                }
              }
            }
            tmp10 = closure_1;
            result2 = closure_1.set(arg0.x);
            tmp12 = closure_2;
            result3 = closure_2.set(arg0.y);
            tmp14 = closure_3;
            flag = false;
            result4 = closure_3.set(false);
            return;
          }
        }
        return;
      }
    }
    const items9 = [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43];
    UserProfileWidgetGameReorderGridTsx5.__closure = items9;
    UserProfileWidgetGameReorderGridTsx5.__workletHash = 10417358939534;
    UserProfileWidgetGameReorderGridTsx5.__initData = tmp37;
    const animatedReaction = _mod1660.useAnimatedReaction(
      UserProfileWidgetGameReorderGridTsx4,
      UserProfileWidgetGameReorderGridTsx5,
    );
    const tmp13Result = _mod1660;
    const items10 = [closure_13, isDragging, dragOrigin, isDropping, positionX, positionY, scale];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53] = items10;
    class UserProfileWidgetGameReorderGridTsx6 {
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
    const items11 = [tmp48, tmp49, tmp50, tmp51, tmp52, tmp53];
    UserProfileWidgetGameReorderGridTsx6.__closure = items11;
    UserProfileWidgetGameReorderGridTsx6.__workletHash = 1542668245900;
    UserProfileWidgetGameReorderGridTsx6.__initData = tmp47;
    const animatedStyle = _mod1660.useAnimatedStyle(UserProfileWidgetGameReorderGridTsx6);
    let obj3 = { gesture: holdGesture, children: null };
    if (tmp4.isLoading) {
      const intl = util.intl;
      gameName = intl.string(util.t.ZTNur7);
    }
    let obj4 = {
      accessible: true,
      accessibilityLabel: gameName,
      accessibilityActions,
      onAccessibilityAction,
      style: null,
      children: null,
    };
    const items12 = [tmp.tile, , ,];
    const obj5 = { width: itemWidth };
    items12[1] = obj5;
    if (itemHeight > 0) {
      const obj6 = { height: itemHeight };
      let unmeasured = obj6;
    } else {
      unmeasured = tmp.unmeasured;
    }
    items12[2] = unmeasured;
    items12[3] = animatedStyle;
    obj4.style = items12;
    const obj7 = { "aria-hidden": true, children: renderGame(gameId, handleGesture) };
    obj4.children = <View aria-hidden>{renderGame(gameId, handleGesture)}</View>;
    obj3.children = jsx(_modDef1660.View, {
      accessible: true,
      accessibilityLabel: gameName,
      accessibilityActions,
      onAccessibilityAction,
      style: null,
      children: null,
    });
    return jsx(LegacyBaseButton.GestureDetector, { gesture: holdGesture, children: null });
  } else {
    throw new TypeError("Trying to call a non-function");
  }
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
  const sharedValue = gameIds(1660).useSharedValue(gameIds);
  const obj = gameIds(1660);
  const sharedValue1 = gameIds(1660).useSharedValue(false);
  const onCommitOrder = columns(7415)(gameIds.onCommitOrder);
  items = [gameIds, sharedValue1, sharedValue];
  const effect = itemHeight.useEffect(() => {
    if (!sharedValue1.get()) {
      const result = sharedValue.set(gameIds);
    }
  }, items);
  const obj2 = gameIds(1660);
  ({ scrollOffset: c10, autoScrollSpeed: c11 } = columns(15121)(scrollRef));
  const rounded = Math.ceil(gameIds.length / columns);
  let num = 0;
  if (rounded > 0) {
    num = rounded * itemHeight + (rounded - 1) * gap;
  }
  const obj3 = {
    accessibilityRole: "list",
    style: null,
    children: gameIds.map((gameId, index) => (
      <closure_14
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
