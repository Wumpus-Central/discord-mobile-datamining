// === Module 1581: ? ===

// Module 1581
import NavigationBuilderContext from "NavigationBuilderContext" /* 1534 */;
import _mod1582 from "module_1582" /* 1582 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useScheduleUpdate(arg0) {
  closure_0 = arg0;
  const context = noop.useContext(NavigationBuilderContext.NavigationBuilderContext);
  ({ scheduleUpdate: dependencyMap, flushUpdates } = context);
  const insertionEffect = noop.useInsertionEffect(() => {
    dependencyMap(closure_0);
  });
  const clientLayoutEffect = _mod1582.useClientLayoutEffect(flushUpdates);
}