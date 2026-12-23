// === Module 1586: ? ===

// Module 1586
import NavigationBuilderContext from "NavigationBuilderContext" /* 1539 */;
import _mod1587 from "module_1587" /* 1587 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useScheduleUpdate(arg0) {
  closure_0 = arg0;
  const context = noop.useContext(NavigationBuilderContext.NavigationBuilderContext);
  ({ scheduleUpdate: dependencyMap, flushUpdates } = context);
  const insertionEffect = noop.useInsertionEffect(() => {
    dependencyMap(closure_0);
  });
  const clientLayoutEffect = _mod1587.useClientLayoutEffect(flushUpdates);
}