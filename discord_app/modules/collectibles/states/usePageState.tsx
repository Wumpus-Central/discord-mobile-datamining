// === Module 18210: usePageState ===

// Module 18210 (usePageState)
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

let closure_0 = { skus: [], currentPage: 0, totalCount: 0, hasMorePages: false, searchError: null, searchErrorReason: null, isFetchingResults: false, resultsSearchQuery: null, resultsRequestId: null };
const result = size.fileFinishedImporting("modules/collectibles/states/usePageState.tsx");

export const usePageState = module_560.create((arg0, arg1) => {
  closure_0 = arg0;
  closure_1 = arg1;
  let obj = {};
  let merged = Object.assign(closure_0);
  obj.latestRequestId = 0;
  obj.startRequest = function startRequest() {
    const sum = closure_1().latestRequestId + 1;
    closure_0({ latestRequestId: sum, isFetchingResults: true });
    return sum;
  };
  obj.onSetResponse = function onSetResponse(pageOffset, resultsSearchQuery, resultsRequestId) {
    const obj = {};
    const sum = Math.floor(pageOffset.pageOffset / pageOffset.pageLimit) + 1;
    const merged = Object.assign(pageOffset);
    obj.currentPage = sum;
    obj.resultsSearchQuery = resultsSearchQuery;
    obj.resultsRequestId = resultsRequestId;
    obj.searchErrorReason = null;
    closure_0(obj);
  };
  obj.setSearchError = function setSearchError(searchError, resultsSearchQuery, searchErrorReason, resultsRequestId) {
    const obj = {};
    const merged = Object.assign(closure_0);
    obj.searchError = searchError;
    obj.searchErrorReason = searchErrorReason;
    obj.resultsSearchQuery = resultsSearchQuery;
    obj.resultsRequestId = resultsRequestId;
    closure_0(obj);
  };
  obj.setIsFetchingResults = function setIsFetchingResults(isFetchingResults) {
    closure_0({ isFetchingResults });
  };
  obj.clearError = function clearError() {
    closure_0({ searchError: null });
  };
  obj.clear = function clear() {
    const merged = Object.assign(closure_0);
    closure_0({});
  };
  return obj;
});