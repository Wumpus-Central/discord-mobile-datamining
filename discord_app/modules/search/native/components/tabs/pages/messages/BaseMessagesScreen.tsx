// discord_app/modules/search/native/components/tabs/pages/messages/BaseMessagesScreen.tsx
import SearchPlatformUtilsDefault from "../../../../SearchPlatformUtils.tsx";
import SearchUtils from "../../../../../SearchUtils.tsx";
import TrackingDefault from "../../../../tracking/Tracking.tsx";
import SearchHistoricalIndexingHeaderDefault from "SearchHistoricalIndexingHeader.tsx";
import noop from "../../../../../../../../_runtime/metro/00019__.js";
import SearchMessageStore from "../../../../../SearchMessageStore.tsx";
import SearchQueryStore from "../../../../stores/SearchQueryStore.tsx";

require = fn;
const SearchTabs = fn(9111).SearchTabs;
const constants = fn(9110).SearchResultContentEntityTypes;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/messages/BaseMessagesScreen.tsx");

export default function BaseMessagesScreen(tab) {
  ({ data, searchContext } = tab);
  tab = tab.tab;
  const isFocused = tab.isFocused;
  ({ isFirstPageLoading, keywordResultCount, smartSearchStatus } = tab);
  ({ isNextPageLoading, contentContainerStyle, ItemSeparatorComponent, numColumns } = tab);
  if (smartSearchStatus === undefined) {
    smartSearchStatus = null;
  }
  isNextPageLoading = undefined;
  let length;
  isHistoricalIndexing = undefined;
  let documentsIndexed;
  let hasError;
  isErrorToast = undefined;
  let showErrorToast;
  let searchFetchPendingManager;
  let tmp = isFirstPageLoading;
  if (!isFirstPageLoading) {
    tmp = isNextPageLoading;
  }
  isNextPageLoading = tmp;
  length = keywordResultCount;
  if (keywordResultCount == null) {
    length = data.length;
  }
  items = [isHistoricalIndexing, length];
  const stateFromStoresObject = searchContext(isFocused[7]).useStateFromStoresObject(items, () => {
    const searchResultsQuery = SearchQueryStore.getSearchResultsQuery(searchContext);
    const searchTabFetchId = SearchUtils.getSearchTabFetchId(searchContext, tab, searchResultsQuery);
    return {
      searchResultsQuery,
      isIndexing: SearchMessageStore.getIsIndexing(searchTabFetchId),
      isHistoricalIndexing: SearchMessageStore.getIsHistoricalIndexing(searchTabFetchId),
      documentsIndexed: SearchMessageStore.getDocumentsIndexed(searchTabFetchId),
    };
  });
  ({ searchResultsQuery, isIndexing, isHistoricalIndexing } = stateFromStoresObject);
  documentsIndexed = stateFromStoresObject.documentsIndexed;
  let obj = searchContext(isFocused[7]);
  const messageSearchErrorScreen = searchContext(isFocused[9]).useMessageSearchErrorScreen({
    searchContext,
    tab,
    hasListItems: length > 0,
  });
  hasError = messageSearchErrorScreen.hasError;
  ({ isErrorFullscreen, isErrorToast } = messageSearchErrorScreen);
  showErrorToast = messageSearchErrorScreen.showErrorToast;
  const tmp6 =
    smartSearchStatus === searchContext(isFocused[10]).SmartSearchStatus.LOADING ||
    smartSearchStatus === searchContext(isFocused[10]).SmartSearchStatus.LOADED;
  let tmp7 = isIndexing;
  if (!isIndexing) {
    let tmp8 = isErrorFullscreen;
    if (isErrorFullscreen) {
      tmp8 = !tmp;
    }
    if (tmp8) {
      tmp8 = !tmp6;
    }
    tmp7 = tmp8;
  }
  let tmp9 = !tmp7;
  let tmp10 = !isFirstPageLoading;
  if (!isFirstPageLoading) {
    tmp10 = keywordResultCount > 0;
  }
  let tmp14 = null;
  const obj2 = searchContext(isFocused[9]);
  const obj3 = { searchContext, tab, hasListItems: length > 0 };
  if (tab === documentsIndexed.MESSAGES) {
    tmp14 = searchContext;
  }
  const obj4 = {
    searchContext: tmp14,
    session: tab(isFocused[12]),
    renderedQueryId: null,
    queryString: searchResultsQuery,
    isVisible: tab === documentsIndexed.MESSAGES && isFocused,
    hasValidResults: null,
    hasKeywordResults: null,
    smartSearchStatus: null,
  };
  let tmp15 = tmp9;
  if (!tmp7) {
    tmp15 = !isFirstPageLoading;
  }
  if (tmp15) {
    let tmp16 = tmp10;
    if (!tmp10) {
      tmp16 = smartSearchStatus === tmp2(tmp3[10]).SmartSearchStatus.LOADED;
    }
    tmp15 = tmp16;
  }
  obj4.hasValidResults = tmp15;
  if (!tmp7) {
    tmp9 = tmp10;
  }
  obj4.hasKeywordResults = tmp9;
  obj4.smartSearchStatus = smartSearchStatus;
  tab(isFocused[11])(obj4);
  const tmp12 = tab(isFocused[11]);
  searchFetchPendingManager = searchContext(isFocused[13]).useSearchFetchPendingManager(searchContext);
  const items1 = [length, tmp, isFocused, hasError, searchContext, tab, searchFetchPendingManager];
  const items2 = [isFocused, tmp, searchContext, searchFetchPendingManager, tab];
  const callback = isNextPageLoading.useCallback(() => {
    if (0 !== length) {
      if (isNextPageLoading) {
        searchFetchPendingManager.add(tab);
      } else if (isFocused) {
        if (hasError) {
          searchFetchPendingManager.add(tab);
        } else {
          const nextMessages = SearchPlatformUtilsDefault.fetchNextMessages(searchContext, tab);
        }
      } else {
        searchFetchPendingManager.add(tab);
      }
    }
  }, items1);
  const effect = isNextPageLoading.useEffect(() => {
    let tmp = isFocused;
    if (isFocused) {
      tmp = !isNextPageLoading;
    }
    if (tmp) {
      searchFetchPendingManager.flush(searchContext, tab);
    }
  }, items2);
  const items3 = [isErrorToast, tmp, isFocused, showErrorToast];
  const effect1 = isNextPageLoading.useEffect(() => {
    let tmp = isErrorToast;
    if (isErrorToast) {
      tmp = !isNextPageLoading;
    }
    if (tmp) {
      tmp = isFocused;
    }
    if (tmp) {
      showErrorToast();
    }
  }, items3);
  const items4 = [documentsIndexed, isHistoricalIndexing, searchContext, tab];
  if (isIndexing) {
    const obj5 = { searchContext };
    let tmp24 = isErrorToast(tmp11(tmp3[16]), obj5);
  } else {
    if (isErrorFullscreen) {
      if (!tmp) {
        if (!tmp6) {
          const obj6 = { text: messageSearchErrorScreen.errorText };
          tmp24 = isErrorToast(tmp11(tmp3[17]), obj6);
        }
      }
    }
    const obj7 = {
      contentContainerStyle,
      data,
      onEndReached: callback,
      ListHeaderComponent: tmp22,
      ItemSeparatorComponent,
      numColumns,
      viewabilityConfigCallbackPairs: tab.viewabilityConfigCallbackPairs,
      scrollToTopKey: searchResultsQuery,
    };
    tmp24 = isErrorToast(tmp11(tmp3[18]), obj7);
  }
  return tmp24;
}
export function trackMessageItemPress(messageId) {
  messageId = messageId.messageId;
  ({ searchContext, channelId, index } = messageId);
  const message = SearchMessageStore.getMessage(messageId);
  const obj2 = { searchContext, channelId, messageId, userId: null, index: null, entityType: null };
  let id;
  if (message != null) {
    const author = message.author;
    if (author != null) {
      id = author.id;
    }
  }
  obj2.userId = id;
  obj2.index = index;
  obj2.entityType = constants.MESSAGE;
  const result = TrackingDefault.trackSearchResultClicked(obj2);
}
