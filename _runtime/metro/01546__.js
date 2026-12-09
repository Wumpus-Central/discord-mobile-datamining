// === Module 1546: ? ===

// Module 1546
import _mod1547 from "module_1547" /* 1547 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useRoute() {
  const context = noop.useContext(_mod1547.NavigationRouteContext);
  if (undefined === context) {
    const _Error = Error;
    const error = new Error("Couldn't find a route object. Is your component inside a screen in a navigator?");
    throw error;
  } else {
    return context;
  }
}