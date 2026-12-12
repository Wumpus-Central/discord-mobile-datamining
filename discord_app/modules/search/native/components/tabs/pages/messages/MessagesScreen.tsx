// discord_app/modules/search/native/components/tabs/pages/messages/MessagesScreen.tsx
import SearchSessionAnalyticsManagerDefault from "../../../../../managers/native/SearchSessionAnalyticsManager.tsx";
import SmartSearchAnalyticsManagerDefault from "../../../../../../intelligence_layer/search/SmartSearchAnalyticsManager.tsx";
import MessageSearchResultParserDefault from "../../../../message_parsers/MessageSearchResultParser.tsx";
import BaseMessagesScreen from "BaseMessagesScreen.tsx";
import noop from "../../../../../../../../_runtime/metro/00019__.js";
import SearchQueryStore from "../../../../stores/SearchQueryStore.tsx";

require = fn;
const SearchConstants = fn(9111);
({
  SearchTabs: hasOwnProperty,
  SEARCH_FILTERS_BY_TAB: closure_6,
  SearchFilter: metroImportDefault,
  SEARCH_PINNED_MESSAGES_LINE_CLAMP: closure_8,
  SEARCH_MESSAGES_DEFAULT_LINE_CLAMP: closure_9,
  MESSAGE_PLACEHOLDER_ITEM_SIZE: closure_10,
  SearchListItemTypes: closure_11,
} = SearchConstants);
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/messages/MessagesScreen.tsx");

export default noop.memo(function MessagesScreen(searchContext) {
  searchContext = searchContext.searchContext;
  const tab = searchContext.tab;
  const isFocused = searchContext.isFocused;
  let searchMessages;
  let stateFromStores;
  closure_8 = undefined;
  let memo;
  let placeholderCount;
  let item;
  items = [tab, isFocused];
  const effect = searchMessages.useEffect(() => {
    if (tab === constants.MESSAGES) {
      SmartSearchAnalyticsManagerDefault.setIsTabActive(isFocused, SearchSessionAnalyticsManagerDefault);
      return () => tab(13351).setIsTabActive(false, tab(13345));
    }
  }, items);
  searchMessages = searchContext(isFocused[6]).useSearchMessages(searchContext, tab);
  const obj2 = searchContext(isFocused[6]);
  const items1 = [stateFromStores];
  const items2 = [searchContext];
  stateFromStores = searchContext(isFocused[7]).useStateFromStores(
    items1,
    () => SearchQueryStore.getSearchResultsQuery(searchContext),
    items2,
  );
  let obj3 = searchContext(isFocused[7]);
  const onPressMessageItem = searchContext(isFocused[8]).useOnPressMessageItem({ searchContext });
  const items3 = [onPressMessageItem, searchContext];
  const callback = searchMessages.useCallback((arg0, index) => {
    ({ channelId, messageId } = arg0);
    const result = BaseMessagesScreen.trackMessageItemPress({ searchContext, channelId, messageId, index });
    onPressMessageItem(channelId, messageId);
  }, items3);
  Pins = searchMessages.useRef({});
  const tmp7 = callback[tab] === Pins.Pins ? closure_8 : memo;
  closure_8 = tmp7;
  const items4 = [tmp7, stateFromStores];
  memo = obj.useMemo(() => new MessageSearchResultParserDefault(stateFromStores, closure_8), items4);
  const obj4 = searchContext(isFocused[8]);
  const searchMessagesLoadingState = searchContext(isFocused[11]).useSearchMessagesLoadingState({
    searchContext,
    tab,
    placeholderHeight: placeholderCount,
    numColumns: 1,
  });
  placeholderCount = searchMessagesLoadingState.placeholderCount;
  const isFirstPageLoading = searchMessagesLoadingState.isFirstPageLoading;
  let length;
  if (searchMessages != null) {
    length = searchMessages.length;
  }
  const obj5 = { searchContext, tab, placeholderHeight: placeholderCount, numColumns: 1 };
  const tmp2Result = searchContext(isFocused[11]);
  const obj6 = {
    searchContext,
    searchQueryString: stateFromStores,
    hasKeywordResults: null,
    isKeywordFirstPageLoading: null,
  };
  let num = length;
  if (length == null) {
    num = 0;
  }
  obj6.hasKeywordResults = num > 0;
  obj6.isKeywordFirstPageLoading = isFirstPageLoading;
  const smartSearchMessages = searchContext(isFocused[12]).useSmartSearchMessages(obj6);
  item = smartSearchMessages.item;
  const items5 = [callback, item, tmp7, searchMessages, memo, placeholderCount];
  const memo1 = obj.useMemo(() => {
    items = [];
    if (null != item) {
      items.push(tmp);
    }
    if (searchMessages != null) {
      item = searchMessages.forEach((item, index) => {
        closure_0 = index;
        const element = {
          type: constants2.MESSAGE,
          props: {
            message: memo.parse(item),
            onPress(arg0) {
              return callback(arg0, closure_0);
            },
            lineClamp,
            messageSizeCacheRef,
          },
        };
        items.push(element);
      });
    }
    const adjustedPlaceholderCount = searchContext(isFocused[13]).getAdjustedPlaceholderCount({
      numColumns: 1,
      numResults: items.length,
      placeholderCount,
    });
    for (let num = 0; num < adjustedPlaceholderCount; num = num + 1) {
      let obj3 = { type: null, key: null };
      obj3.type = item.MESSAGE_PLACEHOLDER;
      let _HermesInternal = HermesInternal;
      obj3.key = "message-placeholder-" + num;
      let arr4 = items.push(obj3);
    }
    return items;
  }, items5);
  const tmp2Result3 = searchContext(isFocused[12]);
  const contentContainerStyles = searchContext(isFocused[14]).useContentContainerStyles();
  const obj7 = {
    data: memo1,
    searchContext,
    tab,
    isFocused,
    contentContainerStyle: contentContainerStyles.messagesContentContainer,
    ItemSeparatorComponent: null,
    viewabilityConfigCallbackPairs: null,
    isFirstPageLoading: null,
    isNextPageLoading: null,
    keywordResultCount: null,
    smartSearchStatus: null,
  };
  const tmp2Result4 = searchContext(isFocused[14]);
  obj7.ItemSeparatorComponent = searchContext(isFocused[15]).MessageVerticalSeparator;
  obj7.viewabilityConfigCallbackPairs = searchContext(isFocused[16]).smartSearchViewabilityConfig;
  obj7.isFirstPageLoading = isFirstPageLoading;
  obj7.isNextPageLoading = searchMessagesLoadingState.isNextPageLoading;
  obj7.keywordResultCount = length;
  obj7.smartSearchStatus = smartSearchMessages.status;
  return jsx(tab(isFocused[9]), {
    data: memo1,
    searchContext,
    tab,
    isFocused,
    contentContainerStyle: contentContainerStyles.messagesContentContainer,
    ItemSeparatorComponent: null,
    viewabilityConfigCallbackPairs: null,
    isFirstPageLoading: null,
    isNextPageLoading: null,
    keywordResultCount: null,
    smartSearchStatus: null,
  });
});
