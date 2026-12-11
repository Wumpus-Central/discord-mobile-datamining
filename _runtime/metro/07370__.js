// === Module 7370: ? ===

// Module 7370
import LegacyBaseButton from "LegacyBaseButton" /* 7018 */;
import GestureHandlerRefContext from "GestureHandlerRefContext" /* 7371 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export function PanGestureHandler(arg0) {
  const ref = noop.useRef(null);
  const obj = { value: ref, children: null };
  const obj2 = {};
  const merged = Object.assign(arg0);
  obj2.ref = ref;
  obj.children = jsx(LegacyBaseButton.PanGestureHandler, {});
  return jsx(GestureHandlerRefContext.GestureHandlerRefContext.Provider, { value: ref, children: null });
}
export const GestureHandlerRootView = fn(7018).GestureHandlerRootView;
export const GestureState = fn(7018).State;