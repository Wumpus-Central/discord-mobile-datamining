// _runtime/metro/01583__.js
import NavigationBuilderContext from "../01536_NavigationBuilderContext.js";
import _mod1584 from "01584__.js";
import noop from "00019__.js";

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
