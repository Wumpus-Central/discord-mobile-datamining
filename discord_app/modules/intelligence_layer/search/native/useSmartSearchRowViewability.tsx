// === Module 20005: useSmartSearchRowViewability ===

// Module 20005 (useSmartSearchRowViewability)
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12416 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12423 */;
import noop from "module_19" /* 19 */;
import AppStateStore from "AppStateStore" /* 2127 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/intelligence_layer/search/native/useSmartSearchRowViewability.tsx");

export function useSmartSearchRowViewability() {
  const tmp = stateFromStores(19952)();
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
    stateFromStores(12423).setIsRowViewable(false, stateFromStores(12416));
  }, []);
}