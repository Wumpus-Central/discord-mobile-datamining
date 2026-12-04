// discord_app/modules/user_profile/native/useReorderAutoScroll.tsx
import _mod1658 from "../../../../_runtime/metro/01658__.js";
import _mod1711 from "../../../../_runtime/metro/01711__.js";
import roundToNearestPixelDefault from "../../voice_panel/native/utils/roundToNearestPixel.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let items = [
  {
    code: "(function moveItem_useReorderAutoScrollTsx1(items,fromIndex,toIndex){if(fromIndex===toIndex||fromIndex<0||fromIndex>=items.length){return items;}const next=[...items];const[moved]=next.splice(fromIndex,1);next.splice(Math.min(Math.max(toIndex,0),next.length),0,moved);return next;})",
  },
];
[tmp2] = items;
function moveItem(value, index, clampResult) {
  if (index !== clampResult) {
    if (index >= 0) {
      if (index < value.length) {
        items = [];
        HermesBuiltin.arraySpread(value, 0);
        const _Math = Math;
        const _Math2 = Math;
        items.splice(Math.min(Math.max(clampResult, 0), items.length), 0, _slicedToArray(items.splice(index, 1), 1)[0]);
        return items;
      }
    }
  }
  return value;
}
moveItem.__workletHash = 7484397552136;
moveItem.__initData = tmp2;
let items1 = [
  {
    code: "(function getAutoScrollSpeed_useReorderAutoScrollTsx2(absoluteY,viewport){let[AUTO_SCROLL_EDGE_SIZE,clamp]=this.__closure;if(viewport==null){return 0;}const fromTop=absoluteY-viewport.pageY;const fromBottom=viewport.pageY+viewport.height-absoluteY;if(fromTop<AUTO_SCROLL_EDGE_SIZE){return-1+clamp(fromTop,0,AUTO_SCROLL_EDGE_SIZE)/AUTO_SCROLL_EDGE_SIZE;}if(fromBottom<AUTO_SCROLL_EDGE_SIZE){return 1-clamp(fromBottom,0,AUTO_SCROLL_EDGE_SIZE)/AUTO_SCROLL_EDGE_SIZE;}return 0;})",
  },
  80,
  fn(1658).clamp,
];
let closure_129_0;
let closure_129_1;
[tmp3, tmp4, tmp5] = items1;
function getAutoScrollSpeed(arg0, pageY) {
  if (null == pageY) {
    return 0;
  } else {
    const diff = arg0 - pageY.pageY;
    const diff1 = pageY.pageY + pageY.height - arg0;
    if (diff < require) {
      let num2 = importDefault(diff, 0, require) / require - 1;
    } else {
      num2 = 0;
      if (diff1 < require) {
        num2 = 1 - importDefault(diff1, 0, require) / require;
      }
    }
    return num2;
  }
}
let items2 = [tmp4, tmp5];
getAutoScrollSpeed.__closure = items2;
getAutoScrollSpeed.__workletHash = 5342100963338;
getAutoScrollSpeed.__initData = tmp3;
let closure_5 = {
  code: "(function useReorderAutoScrollTsx3({timeSincePreviousFrame:timeSincePreviousFrame}){let[autoScrollSpeed,autoScrollElapsed,MS_PER_FRAME_60FPS,AUTO_SCROLL_PIXELS_PER_SECOND,scrollTo,scrollRef,roundToNearestPixel,scrollOffset]=this.__closure;const speed=autoScrollSpeed.get();if(speed===0||timeSincePreviousFrame==null||timeSincePreviousFrame<=0){return;}autoScrollElapsed.set(autoScrollElapsed.get()+timeSincePreviousFrame);const elapsed=autoScrollElapsed.get();if(elapsed<MS_PER_FRAME_60FPS){return;}autoScrollElapsed.set(0);const delta=speed*AUTO_SCROLL_PIXELS_PER_SECOND*elapsed/1000;scrollTo(scrollRef,0,Math.max(roundToNearestPixel(scrollOffset.get()+delta),0),false);})",
};
let closure_6 = {
  code: "(function useReorderAutoScrollTsx4(){let[autoScrollSpeed]=this.__closure;return autoScrollSpeed.get()!==0;})",
};
let closure_7 = {
  code: "(function useReorderAutoScrollTsx5(isScrolling,wasScrolling){let[autoScrollElapsed,scheduleOnRN,setAutoScrollerActive]=this.__closure;if(wasScrolling==null||isScrolling===wasScrolling){return;}autoScrollElapsed.set(0);scheduleOnRN(setAutoScrollerActive,isScrolling);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/useReorderAutoScroll.tsx");

export default function useReorderAutoScroll(animatedRef) {
  const scrollOffset = _mod1658.useScrollOffset(animatedRef);
  const autoScrollSpeed = _mod1658.useSharedValue(0);
  const sharedValue1 = _mod1658.useSharedValue(0);
  items = [
    closure_5,
    autoScrollSpeed,
    sharedValue1,
    16.666666666666668,
    700,
    _mod1658.scrollTo,
    animatedRef,
    roundToNearestPixelDefault,
    scrollOffset,
  ];
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items;
  function useReorderAutoScrollTsx3(timeSincePreviousFrame) {
    timeSincePreviousFrame = timeSincePreviousFrame.timeSincePreviousFrame;
    value = _undefined.get();
    if (0 !== value) {
      if (null != timeSincePreviousFrame) {
        if (timeSincePreviousFrame > 0) {
          const result = _undefined2.set(_undefined2.get() + timeSincePreviousFrame);
          const value2 = _undefined2.get();
          if (value2 >= c2) {
            const result1 = _undefined2.set(0);
            const _Math = Math;
            _undefined3(c5, 0, Math.max(_undefined4(_undefined5.get() + (value * c3 * value2) / 1000), 0), false);
          }
        }
      }
    }
  }
  const items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14];
  useReorderAutoScrollTsx3.__closure = items1;
  useReorderAutoScrollTsx3.__workletHash = 4518768737638;
  useReorderAutoScrollTsx3.__initData = tmp6;
  const frameCallback = _mod1658.useFrameCallback(useReorderAutoScrollTsx3, false);
  const items2 = [frameCallback];
  const callback = noop.useCallback((arg0) => {
    _undefined.setActive(arg0);
  }, items2);
  const items3 = [_undefined4, autoScrollSpeed];
  [tmp17, tmp18] = items3;
  function useReorderAutoScrollTsx4() {
    return 0 !== _undefined.get();
  }
  const items4 = [tmp18];
  useReorderAutoScrollTsx4.__closure = items4;
  useReorderAutoScrollTsx4.__workletHash = 2569488261101;
  useReorderAutoScrollTsx4.__initData = tmp17;
  const items5 = [_undefined5, sharedValue1, _mod1711.scheduleOnRN, callback];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp19, tmp20, tmp21, tmp22] = items5;
  function useReorderAutoScrollTsx5(arg0, arg1) {
    if (tmp) {
      const result = _undefined.set(0);
      _undefined2(c2, arg0);
    }
    tmp = null != arg1 && arg0 !== arg1;
  }
  const items6 = [tmp20, tmp21, tmp22];
  useReorderAutoScrollTsx5.__closure = items6;
  useReorderAutoScrollTsx5.__workletHash = 9996610993833;
  useReorderAutoScrollTsx5.__initData = tmp19;
  const animatedReaction = _mod1658.useAnimatedReaction(useReorderAutoScrollTsx4, useReorderAutoScrollTsx5);
  return { scrollOffset, autoScrollSpeed };
}
export { moveItem };
export { getAutoScrollSpeed };
