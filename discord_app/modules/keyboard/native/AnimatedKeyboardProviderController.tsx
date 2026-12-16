// discord_app/modules/keyboard/native/AnimatedKeyboardProviderController.tsx
import KeyboardChatScrollView from "../../../../_runtime/01649_KeyboardChatScrollView.js";
import _mod1660 from "../../../../_runtime/metro/01660__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c2, jsxs: c3 } = jsxProd);
let module_1660 = fn(1660);
const mutable = module_1660.makeMutable(0);
module_1660 = fn(1660);
const mutable1 = module_1660.makeMutable(fn(1660).KeyboardState.UNKNOWN);
let closure_6 = {
  code: "(function AnimatedKeyboardProviderControllerTsx1(e){let[animatedKeyboardState,workletKeyboardStateClosed,workletKeyboardStateOpen]=this.__closure;animatedKeyboardState.set(e.height===0?workletKeyboardStateClosed:workletKeyboardStateOpen);})",
};
let closure_7 = {
  code: "(function AnimatedKeyboardProviderControllerTsx2(e){let[animatedKeyboardHeight]=this.__closure;animatedKeyboardHeight.set(e.height);})",
};
let closure_8 = {
  code: "(function AnimatedKeyboardProviderControllerTsx3(e){let[animatedKeyboardState,workletKeyboardStateClosed,workletKeyboardStateOpen,animatedKeyboardHeight]=this.__closure;animatedKeyboardState.set(e.height===0?workletKeyboardStateClosed:workletKeyboardStateOpen);animatedKeyboardHeight.set(e.height);})",
};
let closure_9 = noop.memo(function ComponentInner() {
  const CLOSED = _mod1660.KeyboardState.CLOSED;
  const OPEN = _mod1660.KeyboardState.OPEN;
  items = [closure_6, mutable1, CLOSED, OPEN];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp, tmp2, tmp3, tmp4] = items;
  const obj2 = { onStart: null, onMove: null, onEnd: null };
  class AnimatedKeyboardProviderControllerTsx1 {
    constructor(arg0) {
      result = closure_0.set(0 === arg0.height ? closure_1 : closure_2);
      return;
    }
  }
  const items1 = [tmp2, tmp3, tmp4];
  AnimatedKeyboardProviderControllerTsx1.__closure = items1;
  AnimatedKeyboardProviderControllerTsx1.__workletHash = 939466115881;
  AnimatedKeyboardProviderControllerTsx1.__initData = tmp;
  obj2.onStart = AnimatedKeyboardProviderControllerTsx1;
  const items2 = [closure_7, mutable];
  c0 = undefined;
  [tmp5, tmp6] = items2;
  class AnimatedKeyboardProviderControllerTsx2 {
    constructor(arg0) {
      result = closure_0.set(arg0.height);
      return;
    }
  }
  const items3 = [tmp6];
  AnimatedKeyboardProviderControllerTsx2.__closure = items3;
  AnimatedKeyboardProviderControllerTsx2.__workletHash = 2792046606466;
  AnimatedKeyboardProviderControllerTsx2.__initData = tmp5;
  obj2.onMove = AnimatedKeyboardProviderControllerTsx2;
  const items4 = [closure_8, mutable1, CLOSED, OPEN, mutable];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp7, tmp8, tmp9, tmp10, tmp11] = items4;
  class AnimatedKeyboardProviderControllerTsx3 {
    constructor(arg0) {
      result = closure_0.set(0 === arg0.height ? closure_1 : closure_2);
      result1 = closure_3.set(arg0.height);
      return;
    }
  }
  const items5 = [tmp8, tmp9, tmp10, tmp11];
  AnimatedKeyboardProviderControllerTsx3.__closure = items5;
  AnimatedKeyboardProviderControllerTsx3.__workletHash = 5423785301477;
  AnimatedKeyboardProviderControllerTsx3.__initData = tmp7;
  obj2.onEnd = AnimatedKeyboardProviderControllerTsx3;
  KeyboardChatScrollView.useKeyboardHandler(obj2, []);
  return null;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/keyboard/native/AnimatedKeyboardProviderController.tsx");

export default {
  Component(children) {
    const obj = {
      enabled: true,
      navigationBarTranslucent: true,
      preload: false,
      preserveEdgeToEdge: true,
      statusBarTranslucent: true,
      children: null,
    };
    items = [children.children, React2(closure_9, {})];
    obj.children = items;
    return React3(KeyboardChatScrollView.KeyboardProvider, obj);
  },
  animatedKeyboardHeight: mutable,
  animatedKeyboardState: mutable1,
};
