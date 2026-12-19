// discord_app/modules/search/native/stores/SearchTabsLayoutStore.tsx
import initializeDefault from "../../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../../Dispatcher.tsx";
import SmartSearchUtils from "../../../intelligence_layer/search/SmartSearchUtils.tsx";
import SmartSearchResultsStoreDefault from "../../../intelligence_layer/search/SmartSearchResultsStore.tsx";
import SmartSearchTypes from "../../../intelligence_layer/search/SmartSearchTypes.tsx";
import SearchUtils from "../../SearchUtils.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import SearchMessageStore from "../../SearchMessageStore.tsx";
import SearchGuildChannelTabStore from "SearchGuildChannelTabStore.tsx";
import SearchMemberTabStore from "SearchMemberTabStore.tsx";
import SearchPeopleTabStore from "SearchPeopleTabStore.tsx";
import SearchQueryStore from "SearchQueryStore.tsx";

require = fn;
function handleSearchQuery(searchContext) {
  searchContext = searchContext.searchContext;
  const searchContextId = SearchUtils.getSearchContextId(searchContext);
  value = map.get(searchContextId);
  if (value == null) {
    const obj3 = {
      searchContext,
      wasInitialSearchQuery: true,
      candidateTabs: visibleTabs,
      visibleTabs,
      visibleTabCounts: null,
      contextualProperties: null,
    };
    value = obj3;
  }
  const result = map.set(searchContextId, value);
  return computeLayoutForState(value);
}
function computeLayoutForState(value) {
  _require = value;
  const searchContext = value.searchContext;
  if (reduced.isAutocompleteVisible(searchContext)) {
    return false;
  } else {
    const isInitialSearchQueryResult = obj.isInitialSearchQuery(searchContext);
    dependencyMap = isInitialSearchQueryResult;
    closure_3 = obj.isTextInputValueEmpty(searchContext);
    ChannelStore = obj.hasUserAddedTags(searchContext);
    SearchMessageStore = obj.isTagsEmpty(searchContext);
    const searchResultsQuery = obj.getSearchResultsQuery(searchContext);
    const queryString = obj.getQueryString(searchContext);
    if (isInitialSearchQueryResult) {
      let arr = closure_11[searchContext.type];
    } else {
      arr = closure_12[searchContext.type];
    }
    const channel = ChannelStore.getChannel(require("SearchUtils").getChannelIdFromSearchContext(searchContext));
    let flag;
    if (channel != null) {
      flag = channel.isArchivedThread();
    }
    if (flag == null) {
      flag = false;
    }
    const found = arr.filter((item) => {
      if (constants.MEMBERS === item) {
        let tmp4 = !flag;
        if (!flag) {
          let tmp5 = isInitialSearchQueryResult;
          if (!isInitialSearchQueryResult) {
            let tmp7 = !closure_4;
            if (!closure_4) {
              tmp7 = !closure_3;
            }
            tmp5 = tmp7;
          }
          tmp4 = tmp5;
        }
        return tmp4;
      } else {
        if (constants.RECENT !== item) {
          if (constants.GUILD_CHANNELS !== item) {
            if (constants.PEOPLE !== item) {
              return true;
            }
          }
        }
        return closure_5;
      }
    });
    let obj2 = require("SearchUtils");
    const searchContextId = require("SearchUtils").getSearchContextId(searchContext);
    reduced = found.reduce((acc, item) => {
      if (constants.MEMBERS === item) {
        acc[item] = SearchMemberTabStore.getCount(closure_8);
      } else if (constants.GUILD_CHANNELS === item) {
        acc[item] = SearchGuildChannelTabStore.getCount(closure_8);
      } else if (constants.PEOPLE === item) {
        acc[item] = SearchPeopleTabStore.getCount(closure_8);
      } else if (constants.MESSAGES === item) {
        const totalCount = SearchMessageStore.getTotalCount(
          SearchUtils.getSearchTabFetchId(searchContext, item, searchResultsQuery),
        );
        let sum = null;
        if (null != totalCount) {
          sum =
            totalCount +
            SmartSearchUtils.getSmartSearchCitationsCount(searchContext, searchResultsQuery, totalCount > 0);
          const tmp8Result = SmartSearchUtils;
        }
        acc[item] = sum;
      } else {
        acc[item] = SearchMessageStore.getTotalCount(
          SearchUtils.getSearchTabFetchId(searchContext, item, searchResultsQuery),
        );
      }
      return acc;
    }, {});
    let flag2 = true;
    let contextualProperties = null;
    visibleTabCounts = null;
    visibleTabs = found;
    if (!isInitialSearchQueryResult) {
      if (searchResultsQuery !== queryString) {
        visibleTabs = found.filter((item) => {
          let wasInitialSearchQuery = value.wasInitialSearchQuery;
          if (!wasInitialSearchQuery) {
            const visibleTabs = tmp.visibleTabs;
            wasInitialSearchQuery = visibleTabs.includes(item);
          }
          return wasInitialSearchQuery;
        });
        flag2 = false;
        contextualProperties = null;
        visibleTabCounts = null;
      } else if (found.every((item) => null != reduced[item])) {
        const found1 = found.filter((item) => {
          if (item === constants.MESSAGES) {
            flag = true;
            if (0 === reduced[constants.MESSAGES]) {
              const smartSearchQuery = SmartSearchUtils.getSmartSearchQuery(tmp, tmp2);
              let tmp8 = null != smartSearchQuery;
              if (tmp8) {
                const smartSearchStatus = SmartSearchUtils.getSmartSearchStatus(smartSearchQuery);
                tmp8 = smartSearchStatus === SmartSearchTypes.SmartSearchStatus.LOADING;
                const tmp4Result = SmartSearchUtils;
              }
              flag = tmp8;
            }
          } else {
            flag = 0 !== reduced[item];
          }
          return flag;
        });
        if (tmp15) {
          reduced[constants.MESSAGES] = null;
        }
        tmp15 = 0 === reduced[constants.MESSAGES] && found1.includes(constants.MESSAGES);
        contextualProperties = SearchMessageStore.getContextualProperties(
          tmp6(12232).getSearchTabFetchId(searchContext, constants.MESSAGES, searchResultsQuery),
        );
        flag2 = false;
        visibleTabCounts = reduced;
        visibleTabs = found1;
        const tmp6Result4 = tmp6(12232);
      } else {
        ({ visibleTabs, visibleTabCounts } = value);
        flag2 = tmp12;
        contextualProperties = tmp11;
      }
    }
    value.contextualProperties = contextualProperties;
    const tmp6Result = require("SearchUtils");
    const result = require("discord_common/shallowEqual").areArraysShallowEqual(value.candidateTabs, found);
    let tmp18 = !result;
    const tmp6Result5 = require("discord_common/shallowEqual");
    const result1 = require("discord_common/shallowEqual").areArraysShallowEqual(value.visibleTabs, visibleTabs);
    const visibleTabCounts2 = value.visibleTabCounts;
    let tmp21 = visibleTabCounts2 === visibleTabCounts;
    if (!tmp21) {
      let tmp22 = null != visibleTabCounts2 && null != visibleTabCounts;
      if (tmp22) {
        tmp22 = searchContext(558)(visibleTabCounts2, visibleTabCounts);
      }
      tmp21 = tmp22;
    }
    if (!result) {
      value.candidateTabs = found;
    }
    if (!result1) {
      value.visibleTabs = visibleTabs;
    }
    if (!tmp21) {
      value.visibleTabCounts = visibleTabCounts;
    }
    value.wasInitialSearchQuery = flag2;
    if (result) {
      tmp18 = tmp20;
    }
    if (!tmp18) {
      tmp18 = tmp24;
    }
    if (!tmp18) {
      tmp18 = value.contextualProperties !== contextualProperties;
    }
    return tmp18;
  }
}
function computeLayoutForAll() {
  let flag = false;
  const values = map.values();
  while (tmp2 !== undefined) {
    if (computeLayoutForState(tmp3)) {
      flag = true;
    }
    continue;
  }
  return flag;
}
SmartSearchResultsStoreDefault;
const SearchConstants = fn(9188);
({
  SearchTabs: closure_10,
  SEARCH_TYPE_TO_SEARCH_INITIAL_TABS: closure_11,
  SEARCH_TYPE_TO_SEARCH_RESULT_TABS: closure_12,
} = SearchConstants);
let closure_13 = [];
const map = new Map();
const Store = initializeDefault.Store;
class SearchTabsLayoutStore extends Store {}
const prototype = SearchTabsLayoutStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(
    SearchQueryStore,
    SearchMessageStore,
    SearchMemberTabStore,
    SearchGuildChannelTabStore,
    SearchPeopleTabStore,
    ChannelStore,
    SmartSearchResultsStore,
  );
  items = [
    SearchMessageStore,
    SearchMemberTabStore,
    SearchGuildChannelTabStore,
    SearchPeopleTabStore,
    SmartSearchResultsStore,
  ];
  this.syncWith(items, computeLayoutForAll);
};
prototype["getCandidateTabs"] = function getCandidateTabs(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    const obj2 = {
      searchContext,
      wasInitialSearchQuery: true,
      candidateTabs: visibleTabs,
      visibleTabs,
      visibleTabCounts: null,
      contextualProperties: null,
    };
    value = obj2;
  }
  return value.candidateTabs;
};
prototype["getVisibleTabs"] = function getVisibleTabs(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    const obj2 = {
      searchContext,
      wasInitialSearchQuery: true,
      candidateTabs: visibleTabs,
      visibleTabs,
      visibleTabCounts: null,
      contextualProperties: null,
    };
    value = obj2;
  }
  return value.visibleTabs;
};
prototype["getContextualProperties"] = function getContextualProperties(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  let contextualProperties;
  if (value != null) {
    contextualProperties = value.contextualProperties;
  }
  if (contextualProperties == null) {
    contextualProperties = null;
  }
  return contextualProperties;
};
prototype["getVisibleTabCounts"] = function getVisibleTabCounts(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    const obj2 = {
      searchContext,
      wasInitialSearchQuery: true,
      candidateTabs: visibleTabs,
      visibleTabs,
      visibleTabCounts: null,
      contextualProperties: null,
    };
    value = obj2;
  }
  return value.visibleTabCounts;
};
SearchTabsLayoutStore.displayName = "SearchTabsLayoutStore";
const searchTabsLayoutStore = new SearchTabsLayoutStore(DispatcherDefault, {
  SEARCH_QUERY_NATIVE_INITIALIZE: handleSearchQuery,
  SEARCH_QUERY_NATIVE_UPDATE: handleSearchQuery,
  SEARCH_QUERY_NATIVE_DELETE: function handleSearchQueryNativeDelete(id) {
    return map.delete(id.id);
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/stores/SearchTabsLayoutStore.tsx");

export default searchTabsLayoutStore;
