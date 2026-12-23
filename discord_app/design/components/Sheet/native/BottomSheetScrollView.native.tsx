// discord_app/design/components/Sheet/native/BottomSheetScrollView.native.tsx
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _mod1715 from "../../../../../_runtime/metro/01715__.js";
import BottomSheetModal from "../../../../../_runtime/07159_BottomSheetModal.js";
import BottomSheetSnapPoints from "BottomSheetSnapPoints.tsx";
import BottomSheetScrollRestoration from "BottomSheetScrollRestoration.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function PositionRestoringScrollView(ref) {
  ref = ref.ref;
  const onScroll = ref.onScroll;
  c1 = onScroll;
  const onScrollBeginDrag = ref.onScrollBeginDrag;
  const onContentSizeChange = ref.onContentSizeChange;
  const onLayout = ref.onLayout;
  const merged = Object.assign(
    ref,
    Object.assign({ ref: 0, onScroll: 0, onScrollBeginDrag: 0, onContentSizeChange: 0, onLayout: 0 }),
  );
  ref = undefined;
  const animatedIndex = BottomSheetModal.useBottomSheetInternal().animatedIndex;
  const first = _slicedToArray(noop.useState(BottomSheetScrollRestoration.createBottomSheetScrollRestoration), 1)[0];
  closure_6 = noop.useRef(null);
  items = [ref];
  const callback = noop.useCallback((current) => {
    closure_6.current = current;
    if (typeof closure_0 === "function") {
      closure_0 = tmp(current);
      return () => {
        closure_6.current = null;
        if (typeof closure_0 === "function") {
          tmp();
        } else {
          c0(null);
        }
      };
    } else {
      if (null != tmp) {
        tmp.current = current;
      }
      return () => {
        closure_1_6.current = null;
        if (null != closure_0) {
          closure_0.current = null;
        }
      };
    }
  }, items);
  ref = noop.useRef(null);
  const callback1 = noop.useCallback(() => {
    if (null != ref.current) {
      const _cancelAnimationFrame = cancelAnimationFrame;
      cancelAnimationFrame(ref.current);
      ref.current = null;
    }
  }, []);
  const items1 = [callback1];
  const effect = noop.useEffect(() => callback1, items1);
  const items2 = [callback1];
  const callback2 = noop.useCallback((y) => {
    if (null != y) {
      callback1();
      const _requestAnimationFrame = requestAnimationFrame;
      closure_7.current = requestAnimationFrame(() => {
        closure_7.current = null;
        const current = ref.current;
        if (current != null) {
          const obj = { y, animated: false };
          current.scrollTo(obj);
        }
      });
    }
  }, items2);
  const items3 = [callback1, first];
  const items4 = [first, callback2];
  const callback3 = noop.useCallback(() => {
    callback1();
    first.handleSheetRise();
  }, items3);
  const callback4 = noop.useCallback((arg0) => callback2(first.handleSheetAtStartHeightChange(arg0)), items4);
  const items5 = [closure_6, animatedIndex];
  c0 = undefined;
  [tmp11, tmp12] = items5;
  class BottomSheetScrollViewNativeTsx1 {
    constructor() {
      return closure_0.get() > 0;
    }
  }
  const items6 = [tmp12];
  BottomSheetScrollViewNativeTsx1.__closure = items6;
  BottomSheetScrollViewNativeTsx1.__workletHash = 681677080814;
  BottomSheetScrollViewNativeTsx1.__initData = tmp11;
  const items7 = [ref, _mod1715.scheduleOnRN, callback3];
  c0 = undefined;
  c1 = undefined;
  [tmp13, tmp14, tmp15] = items7;
  class BottomSheetScrollViewNativeTsx2 {
    constructor(arg0, arg1) {
      tmp = ref;
      if (ref) {
        tmp2 = arg1;
        flag = false;
        tmp = false === arg1;
      }
      if (tmp) {
        tmp3 = closure_0;
        tmp4 = closure_1;
        tmp5 = closure_0(closure_1);
      }
      return;
    }
  }
  const items8 = [tmp14, tmp15];
  BottomSheetScrollViewNativeTsx2.__closure = items8;
  BottomSheetScrollViewNativeTsx2.__workletHash = 15304891075577;
  BottomSheetScrollViewNativeTsx2.__initData = tmp13;
  const animatedReaction = _mod1662.useAnimatedReaction(
    BottomSheetScrollViewNativeTsx1,
    BottomSheetScrollViewNativeTsx2,
  );
  const items9 = [closure_8, animatedIndex, BottomSheetSnapPoints.START_SNAP_POINT_INDEX_THRESHOLD];
  c0 = undefined;
  c1 = undefined;
  [tmp17, tmp18, tmp19] = items9;
  class BottomSheetScrollViewNativeTsx3 {
    constructor() {
      return closure_0.get() < closure_1;
    }
  }
  const items10 = [tmp18, tmp19];
  BottomSheetScrollViewNativeTsx3.__closure = items10;
  BottomSheetScrollViewNativeTsx3.__workletHash = 3321394190514;
  BottomSheetScrollViewNativeTsx3.__initData = tmp17;
  const items11 = [closure_9, _mod1715.scheduleOnRN, callback4];
  c0 = undefined;
  c1 = undefined;
  [tmp20, tmp21, tmp22] = items11;
  class BottomSheetScrollViewNativeTsx4 {
    constructor(arg0, arg1) {
      if (ref !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, ref);
      }
      return;
    }
  }
  const items12 = [tmp21, tmp22];
  BottomSheetScrollViewNativeTsx4.__closure = items12;
  BottomSheetScrollViewNativeTsx4.__workletHash = 3052370159490;
  BottomSheetScrollViewNativeTsx4.__initData = tmp20;
  const animatedReaction1 = _mod1662.useAnimatedReaction(
    BottomSheetScrollViewNativeTsx3,
    BottomSheetScrollViewNativeTsx4,
  );
  const items13 = [onScroll, first];
  const items14 = [callback1, onScrollBeginDrag, first];
  const callback5 = noop.useCallback((nativeEvent) => {
    first.handleScroll(nativeEvent.nativeEvent.contentOffset.y);
    if (c1 != null) {
      tmp2(nativeEvent);
    }
  }, items13);
  const items15 = [onContentSizeChange, first];
  const callback6 = noop.useCallback((arg0) => {
    callback1();
    const result = first.handleUserScrollStart();
    if (onScrollBeginDrag != null) {
      tmp3(arg0);
    }
  }, items14);
  const items16 = [onLayout, first, callback2];
  const callback7 = noop.useCallback((arg0, arg1) => {
    const result = first.handleContentHeightChange(arg1);
    if (onContentSizeChange != null) {
      tmp2(arg0, arg1);
    }
  }, items15);
  const callback8 = noop.useCallback((nativeEvent) => {
    callback2(first.handleViewportHeightChange(nativeEvent.nativeEvent.layout.height));
    if (onLayout != null) {
      onLayout(nativeEvent);
    }
  }, items16);
  const obj4 = {};
  const merged1 = Object.assign(merged);
  obj4.ref = callback;
  obj4.onScroll = callback5;
  obj4.onScrollBeginDrag = callback6;
  obj4.onContentSizeChange = callback7;
  obj4.onLayout = callback8;
  return jsx(BottomSheetModal.BottomSheetScrollView, {});
}
const jsx = fn(21).jsx;
const context = noop.createContext(false);
let closure_6 = {
  code: "(function BottomSheetScrollViewNativeTsx1(){let[animatedIndex]=this.__closure;return animatedIndex.get()>0;})",
};
let closure_7 = {
  code: "(function BottomSheetScrollViewNativeTsx2(isRaised,wasRaised){let[scheduleOnRN,handleSheetRise]=this.__closure;if(isRaised&&wasRaised===false){scheduleOnRN(handleSheetRise);}})",
};
let closure_8 = {
  code: "(function BottomSheetScrollViewNativeTsx3(){let[animatedIndex,START_SNAP_POINT_INDEX_THRESHOLD]=this.__closure;return animatedIndex.get()<START_SNAP_POINT_INDEX_THRESHOLD;})",
};
let closure_9 = {
  code: "(function BottomSheetScrollViewNativeTsx4(isAtStartHeight,wasAtStartHeight){let[scheduleOnRN,handleSheetAtStartHeightChange]=this.__closure;if(isAtStartHeight!==wasAtStartHeight){scheduleOnRN(handleSheetAtStartHeightChange,isAtStartHeight);}})",
};
const size = fn(2);
let result = size.fileFinishedImporting("design/components/Sheet/native/BottomSheetScrollView.native.tsx");

export const BottomSheetScrollRestorationContext = context;
export function BottomSheetScrollView(arg0) {
  if (noop.useContext(context)) {
    let BottomSheetScrollView = PositionRestoringScrollView;
  } else {
    BottomSheetScrollView = BottomSheetModal.BottomSheetScrollView;
  }
  const merged = Object.assign(arg0);
  return <BottomSheetScrollView />;
}
