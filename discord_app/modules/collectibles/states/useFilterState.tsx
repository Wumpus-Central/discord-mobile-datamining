// discord_app/modules/collectibles/states/useFilterState.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
function fromFilterStateToRequestBody(itemTypeFilters, arg1) {
  ({ thirdPartyOnly, sort, searchQuery } = itemTypeFilters);
  const obj = { item_types: Array.from(itemTypeFilters.itemTypeFilters), colors: Array.from(colorFilters), themes: Array.from(themeFilters), orbs_eligible: orbEligible || undefined, is_first_party: !thirdPartyOnly, promotion_filter: offerEligible || undefined, offset: queryPageOffset, limit: queryPageSize, sort_type: null, sort_direction: null, search: null, include_unpublished: null, published_collections_only: true };
  ({ colorFilters, themeFilters, orbEligible, offerEligible, queryPageSize, queryPageOffset } = itemTypeFilters);
  ({ sortType: obj.sort_type, sortDirection: obj.sort_direction } = sort);
  let substr;
  if ("" !== searchQuery) {
    substr = searchQuery.slice(0, hasOwnProperty);
  }
  obj.search = substr;
  obj.include_unpublished = arg1 || undefined;
  return obj;
}
const CollectiblesShopConstants = fn(1073);
({ CollectiblesSearchErrorType: closure_4, SHOP_SEARCH_QUERY_MAX_LENGTH: hasOwnProperty } = CollectiblesShopConstants);
const sort = { sortType: fn(1076).CollectibleSearchSortType.RECENCY, sortDirection: fn(1077).CollectibleSearchSortDirection.DESC };
let obj2 = { sortType: fn(1076).CollectibleSearchSortType.POPULARITY, sortDirection: fn(1077).CollectibleSearchSortDirection.DESC };
let obj3 = { sortType: fn(1076).CollectibleSearchSortType.RELEVANCE, sortDirection: fn(1077).CollectibleSearchSortDirection.DESC };
let obj4 = { itemTypeFilters: new Set(), colorFilters: null, themeFilters: null, orbEligible: false, thirdPartyOnly: false, offerEligible: false, sort: null, searchQuery: "", queryPageSize: 0, queryPageOffset: 0, isFetchingResults: false, userHasSelectedSort: false, currentTab: null };
let set = new Set();
obj4.colorFilters = new Set();
let set1 = new Set();
obj4.themeFilters = new Set();
obj4.sort = sort;
const module_560 = fn(560);
const module_5901 = fn(5901);
const obj11 = module_560.create(module_5901.subscribeWithSelector((arg0, arg1) => {
  closure_0 = arg0;
  closure_1 = arg1;
  let obj = {};
  let merged = Object.assign(obj4);
  obj.hasDefaultFilters = function hasDefaultFilters() {
    const obj = closure_1();
    const hasFiltersResult = obj.hasFilters();
    let tmp3 = !hasFiltersResult;
    if (!hasFiltersResult) {
      tmp3 = closure_1().sort.sortType === obj.sortType;
    }
    if (tmp3) {
      tmp3 = closure_1().sort.sortDirection === obj.sortDirection;
    }
    return tmp3;
  };
  obj.hasFilters = function hasFilters() {
    items = [, , ];
    ({ itemTypeFilters: arr[0], colorFilters: arr[1], themeFilters: arr[2], orbEligible, thirdPartyOnly, offerEligible, searchQuery } = closure_1());
    let tmp2 = items.some((size) => size.size > 0) || orbEligible || thirdPartyOnly || offerEligible;
    if (!tmp2) {
      tmp2 = "" !== searchQuery;
    }
    return tmp2;
  };
  obj.hasRelevanceFilters = function hasRelevanceFilters() {
    const tmp = closure_1();
    let tmp2 = tmp.colorFilters.size > 0 || tmp.themeFilters.size > 0;
    if (!tmp2) {
      tmp2 = "" !== str.trim();
    }
    return tmp2;
  };
  obj.onToggleItemType = function onToggleItemType(arg0) {
    closure_0 = arg0;
    closure_0((itemTypeFilters) => {
      set = new Set(itemTypeFilters.itemTypeFilters);
      if (set.has(closure_0)) {
        set.delete(closure_0);
      } else {
        set.add(closure_0);
      }
      const obj = {};
      const merged = Object.assign(itemTypeFilters);
      obj.itemTypeFilters = set;
      obj.queryPageOffset = 0;
      if (itemTypeFilters.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp6 = tmp5.size > 0 ? obj2 : closure_2_6;
            }
            obj.sort = tmp6;
          }
        }
        tmp6 = closure_2_8;
        str = obj.searchQuery;
      }
    });
  };
  obj.onToggleColor = function onToggleColor(arg0) {
    closure_0 = arg0;
    closure_0((colorFilters) => {
      set = new Set(colorFilters.colorFilters);
      if (set.has(closure_0)) {
        set.delete(closure_0);
      } else {
        set.add(closure_0);
      }
      const obj = {};
      const merged = Object.assign(colorFilters);
      obj.colorFilters = set;
      obj.queryPageOffset = 0;
      if (colorFilters.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp6 = tmp5.size > 0 ? obj2 : closure_2_6;
            }
            obj.sort = tmp6;
          }
        }
        tmp6 = closure_2_8;
        str = obj.searchQuery;
      }
    });
  };
  obj.onToggleTheme = function onToggleTheme(arg0) {
    closure_0 = arg0;
    closure_0((themeFilters) => {
      set = new Set(themeFilters.themeFilters);
      if (set.has(closure_0)) {
        set.delete(closure_0);
      } else {
        set.add(closure_0);
      }
      const obj = {};
      const merged = Object.assign(themeFilters);
      obj.themeFilters = set;
      obj.queryPageOffset = 0;
      if (themeFilters.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp6 = tmp5.size > 0 ? obj2 : closure_2_6;
            }
            obj.sort = tmp6;
          }
        }
        tmp6 = closure_2_8;
        str = obj.searchQuery;
      }
    });
  };
  obj.onToggleOrbEligible = function onToggleOrbEligible() {
    closure_0((orbEligible) => {
      const obj = {};
      const merged = Object.assign(orbEligible);
      obj.orbEligible = !orbEligible.orbEligible;
      obj.queryPageOffset = 0;
      if (orbEligible.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp3 = tmp2.size > 0 ? closure_1_7 : closure_1_6;
            }
            obj.sort = tmp3;
          }
        }
        tmp3 = sort;
        str = obj.searchQuery;
      }
    });
  };
  obj.onToggleThirdPartyOnly = function onToggleThirdPartyOnly() {
    closure_0((thirdPartyOnly) => {
      const obj = {};
      const merged = Object.assign(thirdPartyOnly);
      obj.thirdPartyOnly = !thirdPartyOnly.thirdPartyOnly;
      obj.queryPageOffset = 0;
      if (thirdPartyOnly.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp3 = tmp2.size > 0 ? closure_1_7 : closure_1_6;
            }
            obj.sort = tmp3;
          }
        }
        tmp3 = sort;
        str = obj.searchQuery;
      }
    });
  };
  obj.onToggleOfferEligible = function onToggleOfferEligible() {
    closure_0((offerEligible) => {
      const obj = {};
      const merged = Object.assign(offerEligible);
      obj.offerEligible = !offerEligible.offerEligible;
      obj.queryPageOffset = 0;
      if (offerEligible.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp3 = tmp2.size > 0 ? closure_1_7 : closure_1_6;
            }
            obj.sort = tmp3;
          }
        }
        tmp3 = sort;
        str = obj.searchQuery;
      }
    });
  };
  obj.onSetSort = function onSetSort(sort) {
    closure_0({ sort, queryPageOffset: 0, userHasSelectedSort: true });
  };
  obj.onSetResponse = function onSetResponse(arg0) {
    closure_0 = arg0;
    closure_0((arg0) => {
      const merged = Object.assign(arg0);
      const merged1 = Object.assign(closure_0);
      return {};
    });
  };
  obj.onSetSearchQuery = function onSetSearchQuery(searchQuery) {
    searchQuery((userHasSelectedSort) => {
      const obj = {};
      const merged = Object.assign(userHasSelectedSort);
      obj.searchQuery = searchQuery;
      obj.queryPageOffset = 0;
      if ("" !== searchQuery.trim()) {
        obj.sort = sort;
        obj.userHasSelectedSort = false;
      } else if (!userHasSelectedSort.userHasSelectedSort) {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp3 = tmp2.size > 0 ? obj2 : closure_2_6;
            }
            obj.sort = tmp3;
          }
        }
        tmp3 = sort;
        str = obj.searchQuery;
      }
      return obj;
    });
  };
  obj.setQueryPageSize = function setQueryPageSize(queryPageSize) {
    closure_0({ queryPageSize });
  };
  obj.setQueryPageOffset = function setQueryPageOffset(queryPageOffset) {
    closure_0({ queryPageOffset });
  };
  obj.setItemTypeFilter = function setItemTypeFilter(arg0) {
    closure_0 = arg0;
    closure_0((userHasSelectedSort) => {
      items = [closure_0];
      const obj = {};
      const merged = Object.assign(userHasSelectedSort);
      set = new Set(items);
      obj.colorFilters = new Set();
      const set1 = new Set();
      obj.themeFilters = new Set();
      obj.orbEligible = false;
      obj.thirdPartyOnly = false;
      obj.offerEligible = false;
      obj.itemTypeFilters = set;
      obj.queryPageOffset = 0;
      if (userHasSelectedSort.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp6 = tmp5.size > 0 ? obj2 : closure_2_6;
            }
            obj.sort = tmp6;
          }
        }
        tmp6 = closure_2_8;
        str = obj.searchQuery;
      }
    });
  };
  obj.setThirdPartyOnlyFilter = function setThirdPartyOnlyFilter() {
    closure_0((userHasSelectedSort) => {
      const obj = {};
      const merged = Object.assign(userHasSelectedSort);
      obj.colorFilters = new Set();
      set = new Set();
      obj.themeFilters = new Set();
      obj.orbEligible = false;
      obj.thirdPartyOnly = true;
      obj.offerEligible = false;
      const set1 = new Set();
      obj.itemTypeFilters = new Set();
      obj.queryPageOffset = 0;
      if (userHasSelectedSort.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp6 = tmp5.size > 0 ? closure_1_7 : closure_1_6;
            }
            obj.sort = tmp6;
          }
        }
        tmp6 = sort;
        str = obj.searchQuery;
      }
    });
  };
  obj.setOfferEligibleFilter = function setOfferEligibleFilter() {
    closure_0((userHasSelectedSort) => {
      const obj = {};
      const merged = Object.assign(userHasSelectedSort);
      obj.colorFilters = new Set();
      set = new Set();
      obj.themeFilters = new Set();
      obj.orbEligible = false;
      obj.thirdPartyOnly = false;
      obj.offerEligible = true;
      const set1 = new Set();
      obj.itemTypeFilters = new Set();
      obj.queryPageOffset = 0;
      if (userHasSelectedSort.userHasSelectedSort) {
        return obj;
      } else {
        if (obj.colorFilters.size <= 0) {
          if (obj.themeFilters.size <= 0) {
            if ("" === str.trim()) {
              let tmp6 = tmp5.size > 0 ? closure_1_7 : closure_1_6;
            }
            obj.sort = tmp6;
          }
        }
        tmp6 = sort;
        str = obj.searchQuery;
      }
    });
  };
  obj.clearFilters = function clearFilters() {
    const obj = { colorFilters: new Set(), themeFilters: null, itemTypeFilters: null, orbEligible: false, thirdPartyOnly: false, offerEligible: false, queryPageOffset: 0 };
    set = new Set();
    obj.themeFilters = new Set();
    const set1 = new Set();
    obj.itemTypeFilters = new Set();
    closure_0(obj);
  };
  obj.reset = function reset() {
    const obj = {};
    ({ queryPageSize, queryPageOffset } = closure_1());
    const merged = Object.assign(obj4);
    obj.queryPageSize = queryPageSize;
    obj.queryPageOffset = queryPageOffset;
    closure_0(obj);
  };
  obj.resetWithSearchQuery = function resetWithSearchQuery(searchQuery) {
    const obj = {};
    const merged = Object.assign(obj4);
    obj.queryPageSize = closure_1().queryPageSize;
    obj.searchQuery = searchQuery;
    obj.sort = "" !== searchQuery.trim() ? obj3 : obj;
    closure_0(obj);
  };
  obj.setCurrentTab = function setCurrentTab(currentTab) {
    closure_0({ currentTab });
  };
  return obj;
}));
const size = fn(2);
const result = size.fileFinishedImporting("modules/collectibles/states/useFilterState.tsx");

export const useFilterState = obj11;
export { fromFilterStateToRequestBody };
export function useFilterStateSubscription(arg0) {
  _require = arg0;
  const pageState = require("usePageState").usePageState();
  startRequest = pageState.startRequest;
  const onSetResponse = pageState.onSetResponse;
  const setSearchError = pageState.setSearchError;
  const setIsFetchingResults = pageState.setIsFetchingResults;
  items = [startRequest, onSetResponse, setSearchError, setIsFetchingResults, arg0];
  const effect = setSearchError.useEffect(() => {
    let tmp = fromFilterStateToRequestBody(state.getState(), closure_0);
    closure_0 = tmp;
    function _request() {
      const self = this;
      const tmp = onSetResponse(function*() {
        if (c7 === 2) {
          c7 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp8 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c7 = 2;
            if (0 === c6) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 3;
                obj4 = { value, done: true };
                return obj4;
              } else {
                closure_3 = tmp4;
                closure_130_0 = undefined;
                closure_130_1 = undefined;
                closure_130_2 = undefined;
                closure_130_0 = Unknownerror();
                const search = limit.search;
                c0 = search;
                if (search == null) {
                  c0 = "";
                }
                closure_130_1 = c0;
                c5 = 2;
                c6 = 3;
                c7 = 1;
                const obj5 = { value: limit(closure_2_1[9]).search(limit), done: false };
                return obj5;
              }
            } else if (1 === tmp9) {
              c5 = 0;
              tmp44(false);
              throw tmp44;
            } else {
              if (2 === tmp9) {
                c5 = 1;
                closure_130_3 = tmp44;
                let message;
                if (closure_130_3 != null) {
                  message = closure_130_3.message;
                }
                Unknownerror = message;
                if (message == null) {
                  Unknownerror = "Unknown error";
                }
                closure_3(Unknownerror, closure_130_1, (function getSearchErrorReason(status) {
                  status = null;
                  if (status instanceof closure_1_0(Unknownerror[7]).APIError) {
                    status = status.status;
                  }
                  if (null != status) {
                    if (status > 0) {
                      obj2 = { type: constants.HTTP, code: status };
                      let obj = obj2;
                    }
                    return obj;
                  }
                  obj = { type: constants.NETWORK, code: null };
                })(closure_130_3), closure_130_0);
                c5 = 0;
                tmp44(false);
                c7 = 3;
              } else if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 !== 2) {
                closure_130_2 = value;
                tmp6((function fromResponse(skus) {
                  return { skus: skus.skus, totalCount: skus.pagination.total, hasMorePages: skus.pagination.has_more, pageOffset: skus.pagination.offset, pageLimit: skus.pagination.limit };
                })(closure_130_2), closure_130_1, closure_130_0);
                c5 = 1;
              }
              c5 = 0;
              tmp44(false);
              c7 = 3;
              let obj = { value, done: true };
              return obj;
            }
          } catch (tmp44) {
            if (tmp5 === c5) {
              c7 = tmp3;
              throw tmp44;
            } else if (tmp2 === tmp46) {
              c6 = tmp2;
            } else {
              c6 = tmp;
            }
          }
        }
      });
      closure_1 = tmp;
      const apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    if (0 !== tmp.limit) {
      (function request() {
        const self = this;
        const apply = closure_1.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
    closure_129_0 = state.subscribe(function buildRequestBody(state) {
      return fromFilterStateToRequestBody(state, closure_0);
    }, function makeRequest(limit) {
      closure_0 = limit;
      closure_1 = function _request() {
        const self = this;
        const tmp = onSetResponse(function*() {
          if (c7 === 2) {
            c7 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp8 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              obj3 = { value, done: true };
              return obj3;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              c7 = 2;
              if (0 === c6) {
                if (arg0 === 1) {
                  c7 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c7 = 3;
                  obj4 = { value, done: true };
                  return obj4;
                } else {
                  closure_3 = tmp4;
                  closure_130_0 = undefined;
                  closure_130_1 = undefined;
                  closure_130_2 = undefined;
                  closure_130_0 = Unknownerror();
                  const search = limit.search;
                  c0 = search;
                  if (search == null) {
                    c0 = "";
                  }
                  closure_130_1 = c0;
                  c5 = 2;
                  c6 = 3;
                  c7 = 1;
                  const obj5 = { value: limit(closure_2_1[9]).search(limit), done: false };
                  return obj5;
                }
              } else if (1 === tmp9) {
                c5 = 0;
                tmp44(false);
                throw tmp44;
              } else {
                if (2 === tmp9) {
                  c5 = 1;
                  closure_130_3 = tmp44;
                  let message;
                  if (closure_130_3 != null) {
                    message = closure_130_3.message;
                  }
                  Unknownerror = message;
                  if (message == null) {
                    Unknownerror = "Unknown error";
                  }
                  closure_3(Unknownerror, closure_130_1, (function getSearchErrorReason() { ... })(closure_130_3), closure_130_0);
                  c5 = 0;
                  tmp44(false);
                  c7 = 3;
                } else if (arg0 === 1) {
                  c7 = 3;
                  throw value;
                } else if (arg0 !== 2) {
                  closure_130_2 = value;
                  tmp6((function fromResponse() { ... })(closure_130_2), closure_130_1, closure_130_0);
                  c5 = 1;
                }
                c5 = 0;
                tmp44(false);
                c7 = 3;
                let obj = { value, done: true };
                return obj;
              }
            } catch (tmp44) {
              if (tmp5 === c5) {
                c7 = tmp3;
                throw tmp44;
              } else if (tmp2 === tmp46) {
                c6 = tmp2;
              } else {
                c6 = tmp;
              }
            }
          }
        });
        closure_1 = tmp;
        const apply = tmp.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      };
      if (0 !== limit.limit) {
        (function request() {
          const self = this;
          const apply = closure_1.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })();
      }
    }, {
      equalityFn(arg0, arg1) {
        const json = JSON.stringify(arg0);
        return json === JSON.stringify(arg1);
      }
    });
    closure_129_1 = state.subscribe((hasFilters) => hasFilters.hasFilters(), (arg0, arg1) => {
      if (!arg0) {
        if (arg1) {
          state = state.getState();
          if (!state.userHasSelectedSort) {
            if (state.colorFilters.size <= 0) {
              if (state.themeFilters.size <= 0) {
                if ("" === str.trim()) {
                  let tmp6 = tmp5.size > 0 ? closure_1_7 : closure_1_6;
                }
                const obj = { sort: tmp6 };
                tmp4(obj);
              }
            }
            tmp6 = closure_1_8;
            str = state.searchQuery;
          }
        }
      }
    });
    return () => {
      closure_0();
      _request();
    };
  }, items);
}