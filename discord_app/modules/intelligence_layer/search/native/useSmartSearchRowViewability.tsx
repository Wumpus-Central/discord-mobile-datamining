// === Module 20055: useSmartSearchRowViewability ===

// Module 20055 (useSmartSearchRowViewability)
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12510 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12517 */;
import noop from "module_19" /* 19 */;
import AppStateStore from "AppStateStore" /* 2127 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/intelligence_layer/search/native/useSmartSearchRowViewability.tsx");

export function useSmartSearchRowViewability() {
  const tmp = stateFromStores(20002)();
  _require = tmp;
  items = [tmp];
  const effect = noop.useEffect(() => {
    const result = SmartSearchAnalyticsManagerDefault.setIsNavigationFocused(closure_0, SearchSessionAnalyticsManagerDefault);
  }, items);
  const items1 = [AppStateStore];
  stateFromStores = require("initialize").useStateFromStores(items1, () => {
    state = state.getState();
    return state === closure_0(dependencyMap[6]).AppStates.ACTIVE;
  });
  const items2 = [stateFromStores];
  const effect1 = noop.useEffect(() => {
    SmartSearchAnalyticsManagerDefault.setIsAppActive(stateFromStores, SearchSessionAnalyticsManagerDefault);
  }, items2);
  const effect2 = noop.useEffect(() => () => {
    stateFromStores(12517).setIsRowViewable(false, stateFromStores(12510));
  }, []);
}