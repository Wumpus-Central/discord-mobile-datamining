// discord_app/modules/search/native/stores/SearchQueryStore.tsx
import initializeDefault from "../../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../../Dispatcher.tsx";
import util from "../../../../intl/index.native.tsx";
import useChannelName from "../../../channel/useChannelName.tsx";
import SearchUtils from "../../SearchUtils.tsx";
import SearchQueryTagManagerDefault from "SearchQueryTagManager.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function getInitialTags(searchContext) {
  const type = searchContext.type;
  if (constants3.THREAD !== type) {
    if (constants3.GUILD_CHANNEL !== type) {
      return [];
    }
  }
  const channel = ChannelStore.getChannel(searchContext.channelId);
  let isObfuscatedResult;
  if (channel != null) {
    isObfuscatedResult = channel.isObfuscated();
  }
  if (isObfuscatedResult) {
    return [];
  } else {
    let channelName;
    if (null != channel) {
      channelName = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
    }
    if (null == channelName) {
      items = [];
    } else {
      const obj = {
        type: constants.COMPLETE,
        searchTokenType: constants2.FILTER_IN,
        text: null,
        channelId: null,
        location: null,
      };
      const intl = util.intl;
      const stringResult = intl.string(util.t.WNpFHa);
      const _HermesInternal = HermesInternal;
      obj.text = "" + stringResult + ": " + SearchUtils.quoteChannelName(channelName);
      obj.channelId = searchContext.channelId;
      obj.location = SearchFilterAddLocations.CLIENT_AUTO_ADD;
      items = [obj];
    }
    return items;
  }
}
const SearchConstants = fn(9190);
({ EMPTY_SEARCH_QUERY_STRING: closure_6, SearchQueryTagTypes: metroImportDefault } = SearchConstants);
const SearchFilterAddLocations = fn(9189).SearchFilterAddLocations;
const Constants = fn(1071);
({ SearchTokenTypes: closure_9, SearchTypes: closure_10 } = Constants);
const prototype = function SearchQueryStateManager(searchContext) {
  const obj = Object.create(new.target.prototype);
  obj.isExplicitSearchSubmitted = false;
  obj.getQueryString = function getQueryString() {
    let flag = arg0;
    if (arg0 === undefined) {
      flag = false;
    }
    const tagsManager = obj.tagsManager;
    const queryString = tagsManager.getQueryString(flag);
    if (0 !== queryString.length) {
      const _HermesInternal = HermesInternal;
      let textInputValue = "" + queryString + " " + obj.textInputValue;
    } else {
      textInputValue = obj.textInputValue;
    }
    return textInputValue;
  };
  obj.isQueryStringEmpty = function isQueryStringEmpty() {
    return 0 === obj.getQueryString().trim().length;
  };
  obj.getTextInputValue = function getTextInputValue() {
    return obj.textInputValue;
  };
  obj.setTextInputValue = function setTextInputValue(suggestedSearchText, arg1) {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = false;
    }
    obj.textInputValue = suggestedSearchText;
    obj.textInputChangedFromInput = flag;
    const result = obj.resetExplicitSearchSubmitted();
  };
  obj.isInitialSearchQuery = function isInitialSearchQuery() {
    const isExplicitSearchSubmitted = obj.isExplicitSearchSubmitted;
    let tmp2 = !isExplicitSearchSubmitted;
    if (!isExplicitSearchSubmitted) {
      let tmp3 = 0 === obj.textInputValue.trim().length;
      if (tmp3) {
        const tagsManager = obj.tagsManager;
        tmp3 = !tagsManager.hasUserAddedTags();
      }
      tmp2 = tmp3;
    }
    return tmp2;
  };
  obj.markExplicitSearchSubmitted = function markExplicitSearchSubmitted() {
    obj.isExplicitSearchSubmitted = true;
  };
  obj.resetExplicitSearchSubmitted = function resetExplicitSearchSubmitted() {
    obj.isExplicitSearchSubmitted = false;
  };
  obj.getSearchResultsQuery = function getSearchResultsQuery() {
    return obj.searchResultsQuery;
  };
  obj.setSearchResultsQuery = function setSearchResultsQuery(searchQueryString) {
    obj.searchResultsQuery = searchQueryString;
  };
  obj.isTextInputValueEmpty = function isTextInputValueEmpty() {
    return 0 === obj.textInputValue.trim().length;
  };
  obj.getTextValueChangedFromInput = function getTextValueChangedFromInput() {
    return obj.textInputChangedFromInput;
  };
  obj.hasUserAddedTags = function hasUserAddedTags() {
    const tagsManager = obj.tagsManager;
    return tagsManager.hasUserAddedTags();
  };
  obj.getTags = function getTags() {
    const tagsManager = obj.tagsManager;
    return tagsManager.get();
  };
  obj.getPrefixTag = function getPrefixTag() {
    const tagsManager = obj.tagsManager;
    return tagsManager.getPrefixTag();
  };
  obj.isAutocompleteVisible = function isAutocompleteVisible() {
    return null != obj.getPrefixTag();
  };
  obj.setTags = function setTags(arg0) {
    const tagsManager = obj.tagsManager;
    const result = tagsManager.set(arg0);
    const result1 = obj.resetExplicitSearchSubmitted();
  };
  obj.addTag = function addTag(arg0) {
    const tagsManager = obj.tagsManager;
    tagsManager.add(arg0);
    const result = obj.resetExplicitSearchSubmitted();
  };
  obj.removeTag = function removeTag(arg0) {
    const tagsManager = obj.tagsManager;
    tagsManager.removeAtIndex(arg0);
    const result = obj.resetExplicitSearchSubmitted();
  };
  obj.removePrefixTags = function removePrefixTags() {
    const tagsManager = obj.tagsManager;
    tagsManager.removeAnyPrefixTags();
    const result = obj.resetExplicitSearchSubmitted();
  };
  obj.getChannelIds = function getChannelIds() {
    const tagsManager = obj.tagsManager;
    return tagsManager.getChannelIds();
  };
  obj.getUserIds = function getUserIds(arg0) {
    const tagsManager = obj.tagsManager;
    return tagsManager.getUserIds(arg0);
  };
  obj.isTagsEmpty = function isTagsEmpty() {
    const tagsManager = obj.tagsManager;
    return tagsManager.isEmpty();
  };
  obj.saveDraftTextInputValue = function saveDraftTextInputValue() {
    if (!tmp) {
      obj.draftTextInputValue = obj.textInputValue;
    }
  };
  obj.restoreDraftTextInputValue = function restoreDraftTextInputValue() {
    if (null != obj.draftTextInputValue) {
      obj.textInputValue = obj.draftTextInputValue;
      obj.textInputChangedFromInput = false;
      obj.draftTextInputValue = null;
    }
  };
  obj.reset = function reset() {
    obj.textInputValue = searchResultsQuery;
    obj.textInputChangedFromInput = false;
    obj.searchResultsQuery = searchResultsQuery;
    obj.draftTextInputValue = null;
    obj.isExplicitSearchSubmitted = false;
    const tagsManager = obj.tagsManager;
    const result = tagsManager.set(getInitialTags(obj.searchContext));
  };
  obj.textInputValue = searchResultsQuery;
  obj.textInputChangedFromInput = false;
  obj.searchResultsQuery = searchResultsQuery;
  obj.searchContext = searchContext;
  obj.tagsManager = new SearchQueryTagManagerDefault();
  let tagsManager = obj.tagsManager;
  let result = tagsManager.set(getInitialTags(searchContext));
  obj.draftTextInputValue = null;
  return obj;
}.prototype;
const map = new Map();
const FunctionUtils = fn(2168);
let closure_14 = FunctionUtils.cachedFunction((arg0) => new prototype(arg0));
const Store = initializeDefault.Store;
class NativeSearchQueryStore extends Store {}
const prototype2 = NativeSearchQueryStore.prototype;
prototype2["initialize"] = function initialize() {
  this.waitFor(ChannelStore, UserStore, RelationshipStore);
};
prototype2["getManager"] = function getManager(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value;
};
prototype2["getQueryString"] = function getQueryString(searchContext) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getQueryString(flag);
};
prototype2["isQueryStringEmpty"] = function isQueryStringEmpty(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.isQueryStringEmpty();
};
prototype2["getTextInputValue"] = function getTextInputValue(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getTextInputValue();
};
prototype2["isInitialSearchQuery"] = function isInitialSearchQuery(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.isInitialSearchQuery();
};
prototype2["getSearchResultsQuery"] = function getSearchResultsQuery(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getSearchResultsQuery();
};
prototype2["isTextInputValueEmpty"] = function isTextInputValueEmpty(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.isTextInputValueEmpty();
};
prototype2["getTextValueChangedFromInput"] = function getTextValueChangedFromInput(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getTextValueChangedFromInput();
};
prototype2["hasUserAddedTags"] = function hasUserAddedTags(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.hasUserAddedTags();
};
prototype2["getTags"] = function getTags(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getTags();
};
prototype2["getPrefixTag"] = function getPrefixTag(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getPrefixTag();
};
prototype2["isAutocompleteVisible"] = function isAutocompleteVisible(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.isAutocompleteVisible();
};
prototype2["getChannelIds"] = function getChannelIds(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getChannelIds();
};
prototype2["getUserIds"] = function getUserIds(searchContext, arg1) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.getUserIds(arg1);
};
prototype2["isTagsEmpty"] = function isTagsEmpty(searchContext) {
  value = map.get(SearchUtils.getSearchContextId(searchContext));
  if (value == null) {
    value = closure_14(searchContext);
  }
  return value.isTagsEmpty();
};
NativeSearchQueryStore.displayName = "NativeSearchQueryStore";
const nativeSearchQueryStore = new NativeSearchQueryStore(DispatcherDefault, {
  SEARCH_QUERY_NATIVE_UPDATE: function handleSearchQueryNativeUpdate(searchContext) {
    searchContext = searchContext.searchContext;
    const searchContextId = SearchUtils.getSearchContextId(searchContext);
    value = map.get(searchContextId);
    if (null == value) {
      const tmp6 = new prototype(searchContext);
      const result = map.set(searchContextId, tmp6);
      value = tmp6;
    }
    searchContext.updater(value);
  },
  SEARCH_QUERY_NATIVE_DELETE: function handleSearchQueryNativeDelete(id) {
    map.delete(id.id);
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/stores/SearchQueryStore.tsx");

export default nativeSearchQueryStore;
export const SearchQueryStateManager = prototype;
