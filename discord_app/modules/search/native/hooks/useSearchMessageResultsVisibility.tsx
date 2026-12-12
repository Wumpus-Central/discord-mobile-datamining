// === Module 19577: useSearchMessageResultsVisibility ===

// Module 19577 (useSearchMessageResultsVisibility)
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13345 */;
import useSearchResultsNavigationFocusedDefault from "useSearchResultsNavigationFocused" /* 19578 */;
import noop from "module_19" /* 19 */;
import AppStateStore from "AppStateStore" /* 2124 */;

const require = globalThis.__r;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/hooks/useSearchMessageResultsVisibility.tsx");

export default function useSearchMessageResultsVisibility(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  const tmp = useSearchResultsNavigationFocusedDefault();
  dependencyMap = tmp;
  items = [AppStateStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    state = state.getState();
    return state === closure_0(closure_2[4]).AppStates.ACTIVE;
  });
  const items1 = [arg0, arg1, tmp, stateFromStores];
  const layoutEffect = stateFromStores.useLayoutEffect(() => {
    let tmp2 = closure_1;
    if (closure_1) {
      tmp2 = closure_2;
    }
    if (tmp2) {
      tmp2 = stateFromStores;
    }
    SearchSessionAnalyticsManagerDefault.messageResults.setSurfaceActive(closure_0, tmp2);
    const messageResults = SearchSessionAnalyticsManagerDefault.messageResults;
  }, items1);
  const items2 = [arg0];
  const layoutEffect1 = stateFromStores.useLayoutEffect(() => () => closure_1(closure_2[5]).messageResults.dispose(closure_1_0), items2);
};