// === Module 1584: ? ===

// Module 1584
import NavigationBuilderContext from "NavigationBuilderContext" /* 1537 */;
import _mod1585 from "module_1585" /* 1585 */;
import noop from "module_19" /* 19 */;

require = arg1;

export function useScheduleUpdate(arg0) {
  closure_0 = arg0;
  const context = noop.useContext(NavigationBuilderContext.NavigationBuilderContext);
  ({ scheduleUpdate: dependencyMap, flushUpdates } = context);
  const insertionEffect = noop.useInsertionEffect(() => {
    dependencyMap(closure_0);
  });
  const clientLayoutEffect = _mod1585.useClientLayoutEffect(flushUpdates);
}