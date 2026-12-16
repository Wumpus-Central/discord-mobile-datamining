// === Module 1550: ? ===

// Module 1550
import NavigationContainerRefContext from "NavigationContainerRefContext" /* 1538 */;
import NavigationContext from "NavigationContext" /* 1551 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useNavigation() {
  const context = noop.useContext(NavigationContainerRefContext.NavigationContainerRefContext);
  let context1 = noop.useContext(NavigationContext.NavigationContext);
  if (undefined === context1) {
    if (undefined === context) {
      const _Error = Error;
      const error = new Error("Couldn't find a navigation object. Is your component inside NavigationContainer?");
      throw error;
    }
  }
  if (context1 == null) {
    context1 = context;
  }
  return context1;
}