// === Module 1585: ? ===

// Module 1585
import NavigationBuilderContext from "NavigationBuilderContext" /* 1538 */;
import _mod1586 from "module_1586" /* 1586 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useScheduleUpdate(arg0) {
  closure_0 = arg0;
  const context = noop.useContext(NavigationBuilderContext.NavigationBuilderContext);
  ({ scheduleUpdate: dependencyMap, flushUpdates } = context);
  const insertionEffect = noop.useInsertionEffect(() => {
    dependencyMap(closure_0);
  });
  const clientLayoutEffect = _mod1586.useClientLayoutEffect(flushUpdates);
}