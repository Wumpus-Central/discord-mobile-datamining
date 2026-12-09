// === Module 1583: ? ===

// Module 1583
import NavigationBuilderContext from "NavigationBuilderContext" /* 1536 */;
import _mod1584 from "module_1584" /* 1584 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useScheduleUpdate(arg0) {
  closure_0 = arg0;
  const context = noop.useContext(NavigationBuilderContext.NavigationBuilderContext);
  ({ scheduleUpdate: dependencyMap, flushUpdates } = context);
  const insertionEffect = noop.useInsertionEffect(() => {
    dependencyMap(closure_0);
  });
  const clientLayoutEffect = _mod1584.useClientLayoutEffect(flushUpdates);
}