// discord_app/modules/user_profile/native/useReorderAutoScroll.tsx
import _mod1662 from "../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../_runtime/metro/01715__.js";
import roundToNearestPixelDefault from "../../voice_panel/native/utils/roundToNearestPixel.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
let items = [
  {
    code: "(function getAutoScrollSpeed_useReorderAutoScrollTsx1(absoluteY,viewport){let[AUTO_SCROLL_EDGE_SIZE,clamp]=this.__closure;if(viewport==null){return 0;}const fromTop=absoluteY-viewport.pageY;const fromBottom=viewport.pageY+viewport.height-absoluteY;if(fromTop<AUTO_SCROLL_EDGE_SIZE){return-1+clamp(fromTop,0,AUTO_SCROLL_EDGE_SIZE)/AUTO_SCROLL_EDGE_SIZE;}if(fromBottom<AUTO_SCROLL_EDGE_SIZE){return 1-clamp(fromBottom,0,AUTO_SCROLL_EDGE_SIZE)/AUTO_SCROLL_EDGE_SIZE;}return 0;})",
  },
  80,
  fn(1662).clamp,
];
let closure_129_0;
let closure_129_1;
[tmp2, tmp3, tmp4] = items;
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
let items1 = [tmp3, tmp4];
getAutoScrollSpeed.__closure = items1;
getAutoScrollSpeed.__workletHash = 13290876354185;
getAutoScrollSpeed.__initData = tmp2;
let closure_4 = {
  code: "(function useReorderAutoScrollTsx2({timeSincePreviousFrame:timeSincePreviousFrame}){let[autoScrollSpeed,autoScrollElapsed,MS_PER_FRAME_60FPS,AUTO_SCROLL_PIXELS_PER_SECOND,scrollTo,scrollRef,roundToNearestPixel,scrollOffset]=this.__closure;const speed=autoScrollSpeed.get();if(speed===0||timeSincePreviousFrame==null||timeSincePreviousFrame<=0){return;}autoScrollElapsed.set(autoScrollElapsed.get()+timeSincePreviousFrame);const elapsed=autoScrollElapsed.get();if(elapsed<MS_PER_FRAME_60FPS){return;}autoScrollElapsed.set(0);const delta=speed*AUTO_SCROLL_PIXELS_PER_SECOND*elapsed/1000;scrollTo(scrollRef,0,Math.max(roundToNearestPixel(scrollOffset.get()+delta),0),false);})",
};
let closure_5 = {
  code: "(function useReorderAutoScrollTsx3(){let[autoScrollSpeed]=this.__closure;return autoScrollSpeed.get()!==0;})",
};
let closure_6 = {
  code: "(function useReorderAutoScrollTsx4(isScrolling,wasScrolling){let[autoScrollElapsed,scheduleOnRN,setAutoScrollerActive]=this.__closure;if(wasScrolling==null||isScrolling===wasScrolling){return;}autoScrollElapsed.set(0);scheduleOnRN(setAutoScrollerActive,isScrolling);})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/useReorderAutoScroll.tsx");

export default function useReorderAutoScroll(ref) {
  const scrollOffset = _mod1662.useScrollOffset(ref);
  const autoScrollSpeed = _mod1662.useSharedValue(0);
  const sharedValue1 = _mod1662.useSharedValue(0);
  items = [
    _undefined3,
    autoScrollSpeed,
    sharedValue1,
    16.666666666666668,
    700,
    _mod1662.scrollTo,
    ref,
    roundToNearestPixelDefault,
    scrollOffset,
  ];
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items;
  function useReorderAutoScrollTsx2(timeSincePreviousFrame) {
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
  useReorderAutoScrollTsx2.__closure = items1;
  useReorderAutoScrollTsx2.__workletHash = 1669274751943;
  useReorderAutoScrollTsx2.__initData = tmp6;
  const frameCallback = _mod1662.useFrameCallback(useReorderAutoScrollTsx2, false);
  const items2 = [frameCallback];
  const callback = noop.useCallback((arg0) => {
    _undefined.setActive(arg0);
  }, items2);
  const items3 = [closure_5, autoScrollSpeed];
  [tmp17, tmp18] = items3;
  function useReorderAutoScrollTsx3() {
    return 0 !== _undefined.get();
  }
  const items4 = [tmp18];
  useReorderAutoScrollTsx3.__closure = items4;
  useReorderAutoScrollTsx3.__workletHash = 11289985824458;
  useReorderAutoScrollTsx3.__initData = tmp17;
  const items5 = [_undefined4, sharedValue1, _mod1715.scheduleOnRN, callback];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp19, tmp20, tmp21, tmp22] = items5;
  function useReorderAutoScrollTsx4(arg0, arg1) {
    if (tmp) {
      const result = _undefined.set(0);
      _undefined2(c2, arg0);
    }
    tmp = null != arg1 && arg0 !== arg1;
  }
  const items6 = [tmp20, tmp21, tmp22];
  useReorderAutoScrollTsx4.__closure = items6;
  useReorderAutoScrollTsx4.__workletHash = 10800247473224;
  useReorderAutoScrollTsx4.__initData = tmp19;
  const animatedReaction = _mod1662.useAnimatedReaction(useReorderAutoScrollTsx3, useReorderAutoScrollTsx4);
  return { scrollOffset, autoScrollSpeed };
}
export { getAutoScrollSpeed };
