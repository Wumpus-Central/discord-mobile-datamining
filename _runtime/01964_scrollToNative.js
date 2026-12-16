// === Module 1964: scrollToNative ===

// Module 1964 (scrollToNative)
import _mod1673 from "module_1673" /* 1673 */;
import dispatchCommandNative from "dispatchCommandNative" /* 1961 */;

const require = globalThis.__r;

let items = [{ code: "(function scrollToNative_Pnpm_scrollToNativeTs1(animatedRef,x,y,animated){let[dispatchCommand]=this.__closure;dispatchCommand(animatedRef,'scrollTo',[x,y,animated]);})" }, dispatchCommandNative.dispatchCommand];
let closure_129_0;
[tmp2, tmp3] = items;
let scrollToJest = function scrollToNative(arg0, arg1, arg2, arg3) {
  items = [arg1, arg2, arg3];
  require(arg0, "scrollTo", items);
};
const items1 = [tmp3];
scrollToJest.__closure = items1;
scrollToJest.__workletHash = 10260957486676;
scrollToJest.__initData = tmp2;
if (_mod1673.IS_JEST) {
  scrollToJest = function scrollToJest() {
    const logger = _mod1673.logger;
    logger.warn("scrollTo() is not supported with Jest.");
  };
}

export const scrollTo = scrollToJest;