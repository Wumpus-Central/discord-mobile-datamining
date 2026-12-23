// _runtime/metro/01586__.js
import NavigationBuilderContext from "../01539_NavigationBuilderContext.js";
import _mod1587 from "01587__.js";
import noop from "00019__.js";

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
