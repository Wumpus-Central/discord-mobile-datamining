// discord_app/modules/search/native/hooks/useSearchMessageResultsVisibility.tsx
import SearchSessionAnalyticsManagerDefault from "../../managers/native/SearchSessionAnalyticsManager.tsx";
import useSearchResultsNavigationFocusedDefault from "useSearchResultsNavigationFocused.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";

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
  const layoutEffect1 = stateFromStores.useLayoutEffect(
    () => () => closure_1(closure_2[5]).messageResults.dispose(closure_1_0),
    items2,
  );
}
