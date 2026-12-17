// _runtime/metro/01585__.js
import NavigationBuilderContext from "../01538_NavigationBuilderContext.js";
import _mod1586 from "01586__.js";
import noop from "00019__.js";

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
