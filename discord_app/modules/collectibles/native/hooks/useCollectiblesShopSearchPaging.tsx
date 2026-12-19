// discord_app/modules/collectibles/native/hooks/useCollectiblesShopSearchPaging.tsx
import appendSearchPageSkus from "../../utils/appendSearchPageSkus.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchPaging.tsx");

export const MAX_HIDDEN_PAGE_LOADS = 1;
export function useCollectiblesShopSearchPaging(firstPageSkus) {
  firstPageSkus = firstPageSkus.firstPageSkus;
  _require = firstPageSkus;
  const itemType = firstPageSkus.itemType;
  asyncGeneratorStep = undefined;
  _slicedToArray = undefined;
  let obj4;
  let callback;
  closure_6 = undefined;
  const pageState = require("usePageState").usePageState((resultsRequestId) => resultsRequestId.resultsRequestId);
  let obj = require("usePageState");
  let str = pageState;
  const pageState1 = require("usePageState").usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  if (pageState == null) {
    str = "";
  }
  let str2 = itemType;
  if (itemType == null) {
    str2 = "";
  }
  const combined = "" + str + ":" + str2;
  let obj2 = require("usePageState");
  [tmp5, c2] = obj4.useState(null);
  _slicedToArray = obj4.useRef(null);
  let queryKey;
  if (tmp5 != null) {
    queryKey = tmp5.queryKey;
  }
  if (queryKey !== combined) {
    obj4 = {
      queryKey: combined,
      pageSkus: [],
      nextOffset: firstPageSkus.length,
      hasMorePages: firstPageSkus.firstPageHasMore,
      isLoadingMore: false,
      hasLoadMoreError: false,
      hiddenPageLoadCount: 0,
    };
  }
  obj4 = tmp5;
  items = [firstPageSkus, tmp5.pageSkus];
  const memo = obj3.useMemo(() => appendSearchPageSkus.appendSearchPageSkus(closure_0, obj4.pageSkus), items);
  _require = asyncGeneratorStep(async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp8 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp6;
            closure_129_0 = closure_0;
            closure_129_1 = undefined;
            tmp38.current = closure_0.queryKey;
            obj4 = {};
            let merged = Object.assign(closure_0);
            obj4.isLoadingMore = true;
            obj4.hasLoadMoreError = false;
            tmp4(obj4);
            c4 = 2;
            c5 = 3;
            c6 = 1;
            const obj5 = {
              value: closure_0(itemType[7]).search(
                (function getPageRequestBody(arg0, nextOffset) {
                  const useFilterState = closure_1_0(closure_1_1[3]).useFilterState;
                  const result = closure_1_0(closure_1_1[3]).fromFilterStateToRequestBody(
                    useFilterState.getState(),
                    false,
                  );
                  const obj2 = {};
                  const merged = Object.assign(result);
                  if (null != arg0) {
                    items = [arg0];
                    let item_types = items;
                  } else {
                    item_types = result.item_types;
                  }
                  obj2.item_types = item_types;
                  obj2.offset = nextOffset;
                  obj2.limit = closure_1_0(closure_1_1[4]).COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE;
                  return obj2;
                })(closure_1, closure_0.nextOffset),
              ),
              done: false,
            };
            return obj5;
          }
        } else if (1 === tmp9) {
          c4 = 0;
          if (tmp38.current === closure_129_0.queryKey) {
            tmp38.current = null;
          }
          throw tmp38;
        } else {
          if (2 === tmp9) {
            c4 = 1;
            tmp4((queryKey) => {
              let tmp = queryKey;
              if (null != queryKey) {
                tmp = queryKey;
                if (queryKey.queryKey === closure_1_0.queryKey) {
                  const obj = {};
                  const merged = Object.assign(queryKey);
                  obj.isLoadingMore = false;
                  obj.hasLoadMoreError = true;
                  tmp = obj;
                }
              }
              return tmp;
            });
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            if (tmp38.current === closure_129_0.queryKey) {
              tmp38.current = null;
            }
            c6 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_129_1 = value;
            tmp4((queryKey) => {
              let tmp = queryKey;
              if (null != queryKey) {
                tmp = queryKey;
                if (queryKey.queryKey === closure_1_0.queryKey) {
                  const obj = {};
                  const merged = Object.assign(queryKey);
                  obj.pageSkus = closure_0(closure_1[6]).appendSearchPageSkus(queryKey.pageSkus, closure_1_1.skus);
                  obj.nextOffset = closure_1_1.pagination.offset + closure_1_1.skus.length;
                  obj.hasMorePages = closure_1_1.pagination.has_more;
                  obj.isLoadingMore = false;
                  tmp = obj;
                  const obj2 = closure_0(closure_1[6]);
                }
              }
              return tmp;
            });
            c4 = 1;
          }
          c4 = 0;
          if (tmp38.current === closure_129_0.queryKey) {
            tmp38.current = null;
          }
          c6 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp38) {
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp38;
        } else if (tmp2 === tmp40) {
          c5 = tmp2;
        } else {
          c5 = tmp;
        }
      }
    }
  });
  const items1 = [itemType];
  callback = obj3.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items1);
  closure_6 = tmp9;
  const items2 = [null != pageState && !pageState1 && tmp5.hasMorePages && !tmp5.isLoadingMore, tmp5, callback];
  const items3 = [null != pageState && !pageState1 && tmp5.hasMorePages && !tmp5.isLoadingMore, tmp5, callback];
  const callback1 = obj3.useCallback(() => {
    let tmp = closure_6;
    if (closure_6) {
      tmp = !obj4.hasLoadMoreError;
    }
    if (tmp) {
      tmp = ref.current !== obj4.queryKey;
    }
    if (tmp) {
      const obj = {};
      const merged = Object.assign(obj4);
      obj.hiddenPageLoadCount = 0;
      callback(obj);
    }
  }, items2);
  const items4 = [null != pageState && !pageState1 && tmp5.hasMorePages && !tmp5.isLoadingMore, tmp5, callback];
  const callback2 = obj3.useCallback(() => {
    let hasLoadMoreError = !closure_6;
    if (closure_6) {
      hasLoadMoreError = obj4.hasLoadMoreError;
    }
    if (!hasLoadMoreError) {
      hasLoadMoreError = obj4.hiddenPageLoadCount >= 1;
    }
    if (!hasLoadMoreError) {
      hasLoadMoreError = ref.current === obj4.queryKey;
    }
    if (!hasLoadMoreError) {
      const obj = {};
      const merged = Object.assign(obj4);
      obj.hiddenPageLoadCount = obj4.hiddenPageLoadCount + 1;
      callback(obj);
    }
  }, items3);
  const tmp4 = _slicedToArray(obj4.useState(null), 2);
  return {
    skus: memo,
    hasMorePages: tmp5.hasMorePages,
    isLoadingMore: tmp5.isLoadingMore,
    hasLoadMoreError: tmp5.hasLoadMoreError,
    hasReachedHiddenPageLimit: tmp5.hiddenPageLoadCount >= 1,
    loadMore: callback1,
    loadHiddenPage: callback2,
    retryLoadMore: obj4.useCallback(() => {
      let tmp = closure_6;
      if (closure_6) {
        tmp = ref.current !== obj4.queryKey;
      }
      if (tmp) {
        const obj = {};
        const merged = Object.assign(obj4);
        obj.hiddenPageLoadCount = 1;
        callback(obj);
      }
    }, items4),
  };
}
