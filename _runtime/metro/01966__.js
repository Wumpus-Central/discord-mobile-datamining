// === Module 1966: ? ===

// Module 1966
import _mod1674 from "module_1674" /* 1674 */;
import _mod1714 from "module_1714" /* 1714 */;

const items = [{ code: "(function setGestureStateNative_Pnpm_setGestureStateNativeTs1(handlerTag,newState){let[RuntimeKind,logger]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative){logger.warn('You can not use setGestureState in non-worklet function.');return;}global._setGestureState(handlerTag,newState);})" }, _mod1714.RuntimeKind, _mod1674.logger];
let c0;
let c1;
[tmp2, tmp3, tmp4] = items;
let setGestureStateJest = function setGestureStateNative(arg0, arg1) {
  if (globalThis.__RUNTIME_KIND !== _undefined.ReactNative) {
    _undefined._setGestureState(arg0, arg1);
  } else {
    _undefined2.warn("You can not use setGestureState in non-worklet function.");
  }
};
const items1 = [tmp3, tmp4];
setGestureStateJest.__closure = items1;
setGestureStateJest.__workletHash = 10884479007598;
setGestureStateJest.__initData = tmp2;
if (_mod1674.IS_JEST) {
  setGestureStateJest = function setGestureStateJest() {
    const logger = _undefined2(1674).logger;
    logger.warn("setGestureState() cannot be used with Jest.");
  };
}

export const setGestureState = setGestureStateJest;