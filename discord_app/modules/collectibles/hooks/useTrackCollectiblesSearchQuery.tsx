// discord_app/modules/collectibles/hooks/useTrackCollectiblesSearchQuery.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import useFilterState2 from "../states/useFilterState.tsx";
import usePageState3 from "../states/usePageState.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function clearPendingSearchQuery() {
  if (closure_7 != null) {
    tmp();
  }
  closure_7 = null;
}
function trackIfResultsLoaded() {
  if (null != obj) {
    const usePageState = usePageState3.usePageState;
    state = usePageState.getState();
    ({ latestRequestId, searchErrorReason } = state);
    if (latestRequestId > obj.latestRequestIdAtSubmit) {
      if (state.resultsRequestId === latestRequestId) {
        obj = null;
        ({ query, searchQueryId, sessionId, submittedAt } = obj);
        if (closure_7 != null) {
          closure_7();
        }
        closure_7 = null;
        if (tmp8 === query) {
          obj = AnalyticsUtilsDefault;
          const obj2 = {
            collectibles_shop_session_id: sessionId,
            search_query_id: searchQueryId,
            results_count: tmp9,
            latency_ms: null,
            error_type: null,
            error_code: null,
          };
          const _Math = Math;
          const _performance = performance;
          obj2.latency_ms = Math.round(performance.now() - submittedAt);
          let type;
          if (searchErrorReason != null) {
            type = searchErrorReason.type;
          }
          if (type == null) {
            type = null;
          }
          obj2.error_type = type;
          let code;
          if (searchErrorReason != null) {
            code = searchErrorReason.code;
          }
          if (code == null) {
            code = null;
          }
          obj2.error_code = code;
          obj.track(AnalyticEvents.COLLECTIBLES_SHOP_SEARCH_RESULTS_LOADED, obj2);
        }
      }
    }
  }
}
let closure_4 = fn(1073).SHOP_SEARCH_QUERY_MAX_LENGTH;
const AnalyticEvents = fn(1071).AnalyticEvents;
let closure_7 = null;
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/hooks/useTrackCollectiblesSearchQuery.tsx");

export default function useTrackCollectiblesSearchQuery() {
  const collectiblesAnalyticsContext = sessionId(8938).useCollectiblesAnalyticsContext();
  sessionId = undefined;
  if (collectiblesAnalyticsContext != null) {
    sessionId = collectiblesAnalyticsContext.sessionId;
  }
  items = [sessionId];
  return noop.useCallback((query, input_method, searchQueryId, arg3, text) => {
    let tmp = arg3;
    const trimmed = query.trim();
    const substr = trimmed.slice(0, closure_4);
    if (arg3) {
      const useFilterState = useFilterState2.useFilterState;
      const trimmed1 = useFilterState.getState().searchQuery.trim();
      tmp = substr === trimmed1.slice(0, closure_4);
      const str = useFilterState.getState().searchQuery;
    }
    if (!tmp6) {
      obj = { query, searchQueryId, sessionId, submittedAt: null, latestRequestIdAtSubmit: null };
      const _performance = performance;
      obj.submittedAt = performance.now();
      const usePageState = usePageState3.usePageState;
      obj.latestRequestIdAtSubmit = usePageState.getState().latestRequestId;
      if (closure_7 == null) {
        const usePageState2 = usePageState3.usePageState;
        closure_7 = usePageState2.subscribe(trackIfResultsLoaded);
      }
      const obj3 = {
        collectibles_shop_session_id: sessionId,
        search_query_id: searchQueryId,
        input_method,
        suggestion_text: null,
        suggestion_position: null,
      };
      text = undefined;
      if (text != null) {
        text = text.text;
      }
      obj3.suggestion_text = text;
      let position;
      if (text != null) {
        position = text.position;
      }
      obj3.suggestion_position = position;
      AnalyticsUtilsDefault.track(AnalyticEvents.COLLECTIBLES_SHOP_SEARCH_QUERY_SUBMITTED, obj3);
    }
    tmp6 = "" === substr || tmp;
  }, items);
}
export { clearPendingSearchQuery };
export function useClearPendingSearchQueryOnUnmount() {
  const effect = noop.useEffect(() => clearPendingSearchQuery, []);
}
