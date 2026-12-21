// === Module 18426: useCollectiblesShopSearchRequests ===

// Module 18426 (useCollectiblesShopSearchRequests)
import useFilterState2 from "useFilterState" /* 18421 */;
import usePageState2 from "usePageState" /* 18422 */;
import useTrackCollectiblesSearchQuery from "useTrackCollectiblesSearchQuery" /* 18427 */;
import noop from "module_19" /* 19 */;

require = fn;
function resetSearchState() {
  const useFilterState = useFilterState2.useFilterState;
  state = useFilterState.getState();
  state.reset();
  state.setQueryPageSize(0);
  const usePageState = usePageState2.usePageState;
  const state1 = usePageState.getState();
  state1.clear();
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchRequests.tsx");

export const COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE = 30;
export function useCollectiblesShopSearchRequests() {
  const effect = noop.useEffect(() => {
    const useFilterState = useFilterState2.useFilterState;
    state = useFilterState.getState();
    state.setQueryPageSize(30);
  }, []);
  const filterStateSubscription = useFilterState2.useFilterStateSubscription(false);
  const effect1 = noop.useEffect(() => {
    let resultsRequestId = null;
    let usePageState = resultsRequestId(18422).usePageState;
    return usePageState.subscribe((resultsRequestId) => {
      if (null != resultsRequestId.resultsRequestId) {
        if (resultsRequestId.resultsRequestId !== resultsRequestId.latestRequestId) {
          resultsRequestId = undefined;
          if (resultsRequestId != null) {
            resultsRequestId = resultsRequestId.resultsRequestId;
          }
          if (resultsRequestId === resultsRequestId.latestRequestId) {
            const usePageState = usePageState2.usePageState;
            const obj = {};
            const merged = Object.assign(resultsRequestId);
            obj.isFetchingResults = false;
            usePageState.setState(obj);
          }
        }
      }
    });
  }, []);
  const clearPendingSearchQueryOnUnmount = useTrackCollectiblesSearchQuery.useClearPendingSearchQueryOnUnmount();
  const effect2 = noop.useEffect(() => resetSearchState, []);
}