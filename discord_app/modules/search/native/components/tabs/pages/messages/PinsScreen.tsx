// discord_app/modules/search/native/components/tabs/pages/messages/PinsScreen.tsx
import ToastUtils from "../../../../../../toast/native/ToastUtils.tsx";
import ChannelPinActionCreatorsDefault from "../../../../../../../actions/ChannelPinActionCreators.tsx";
import TrackingDefault from "../../../../tracking/Tracking.tsx";
import MessagesScreenDefault from "MessagesScreen.tsx";
import noop from "../../../../../../../../_runtime/metro/00019__.js";
import ChannelPinsStore from "../../../../../../../stores/ChannelPinsStore.tsx";
import SearchMessageStore from "../../../../../SearchMessageStore.tsx";
import SearchQueryStore from "../../../../stores/SearchQueryStore.tsx";

require = fn;
function InitialPinsScreen(searchContext) {
  searchContext = searchContext.searchContext;
  const isFocused = searchContext.isFocused;
  let stateFromStores;
  items = undefined;
  let ref;
  let onPressMessageItem;
  const items1 = [ref];
  const items2 = [searchContext];
  stateFromStores = searchContext(stateFromStores[8]).useStateFromStores(
    items1,
    () => SearchQueryStore.isInitialSearchQuery(searchContext),
    items2,
  );
  let obj = searchContext(stateFromStores[8]);
  const fullscreenPlaceholderCount = searchContext(stateFromStores[9]).useFullscreenPlaceholderCount({
    placeholderHeight: onPressMessageItem,
    numColumns: 1,
  });
  const items3 = [isFocused, stateFromStores, searchContext.channelId];
  const effect = fullscreenPlaceholderCount.useEffect(() => {
    let tmp = stateFromStores;
    if (stateFromStores) {
      tmp = isFocused;
    }
    if (tmp) {
      const pins = ChannelPinActionCreatorsDefault.fetchPins(searchContext.channelId);
    }
  }, items3);
  let obj2 = searchContext(stateFromStores[9]);
  const obj3 = { placeholderHeight: onPressMessageItem, numColumns: 1 };
  const items4 = [items];
  const stateFromStoresObject = searchContext(stateFromStores[8]).useStateFromStoresObject(items4, () => {
    const pins = ChannelPinsStore.getPins(searchContext.channelId);
    items = undefined;
    if (pins != null) {
      items = pins.items;
    }
    const obj = { items, showLoading: null, loadFailed: null };
    let tmp3 = null == pins;
    if (!tmp3) {
      tmp3 = pins.state === FetchState.LOADING;
    }
    obj.showLoading = tmp3;
    state = undefined;
    if (pins != null) {
      state = pins.state;
    }
    obj.loadFailed = state === FetchState.FAILED;
    return obj;
  });
  items = stateFromStoresObject.items;
  const showLoading = stateFromStoresObject.showLoading;
  const loadFailed = stateFromStoresObject.loadFailed;
  ref = fullscreenPlaceholderCount.useRef(loadFailed);
  const items5 = [loadFailed, isFocused];
  const effect1 = fullscreenPlaceholderCount.useEffect(() => {
    let tmp2 = loadFailed;
    if (loadFailed) {
      tmp2 = !ref.current;
    }
    if (tmp2) {
      tmp2 = isFocused;
    }
    if (tmp2) {
      const result = ToastUtils.presentPinsLoadFailed();
    }
    ref.current = loadFailed;
  }, items5);
  const obj4 = searchContext(stateFromStores[8]);
  onPressMessageItem = searchContext(stateFromStores[12]).useOnPressMessageItem({ searchContext });
  const items6 = [onPressMessageItem, searchContext];
  const callback = fullscreenPlaceholderCount.useCallback((arg0, index) => {
    ({ channelId, messageId } = arg0);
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
    onPressMessageItem(channelId, messageId);
  }, items6);
  closure_10 = fullscreenPlaceholderCount.useRef({});
  const items7 = [fullscreenPlaceholderCount, callback, showLoading, items];
  const memo = fullscreenPlaceholderCount.useMemo(() => {
    items = [];
    if (items != null) {
      const item = items.forEach((message, index) => {
        closure_0 = index;
        const element = {
          type: constants.MESSAGE,
          props: {
            message: message.message,
            onPress(channelId) {
              return callback({ channelId: channelId.channelId, messageId: channelId.messageId }, closure_0);
            },
            lineClamp,
            messageSizeCacheRef,
          },
        };
        items.push(element);
      });
    }
    if (showLoading) {
      for (let num = 0; num < fullscreenPlaceholderCount; num = num + 1) {
        let obj = { type: callback.MESSAGE_PLACEHOLDER, key: null };
        let _HermesInternal = HermesInternal;
        obj.key = "message-placeholder-" + num;
        let arr = items.push(obj);
      }
    }
    return items;
  }, items7);
  const obj5 = searchContext(stateFromStores[12]);
  const contentContainerStyles = searchContext(stateFromStores[14]).useContentContainerStyles();
  const obj7 = {
    contentContainerStyle: contentContainerStyles.messagesContentContainer,
    data: memo,
    onEndReached() {
      let pinnedAt;
      if (items != null) {
        const atResult = items.at(-1);
        if (atResult != null) {
          pinnedAt = atResult.pinnedAt;
        }
      }
      const pins = ChannelPinActionCreatorsDefault.fetchPins(searchContext.channelId, { before: pinnedAt });
    },
    ItemSeparatorComponent: null,
  };
  const obj6 = searchContext(stateFromStores[14]);
  obj7.ItemSeparatorComponent = searchContext(stateFromStores[16]).MessageVerticalSeparator;
  return jsx(isFocused(stateFromStores[15]), {
    contentContainerStyle: contentContainerStyles.messagesContentContainer,
    data: memo,
    onEndReached() {
      let pinnedAt;
      if (items != null) {
        const atResult = items.at(-1);
        if (atResult != null) {
          pinnedAt = atResult.pinnedAt;
        }
      }
      const pins = ChannelPinActionCreatorsDefault.fetchPins(searchContext.channelId, { before: pinnedAt });
    },
    ItemSeparatorComponent: null,
  });
}
const FetchState = fn(12032).FetchState;
const SearchConstants = fn(9059);
({
  MESSAGE_PLACEHOLDER_ITEM_SIZE: closure_8,
  SearchListItemTypes: closure_9,
  SEARCH_PINNED_MESSAGES_LINE_CLAMP: closure_10,
} = SearchConstants);
let closure_11 = fn(9058).SearchResultContentEntityTypes;
const SearchTypes = fn(1071).SearchTypes;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/messages/PinsScreen.tsx");

export default noop.memo(function PinsScreen(searchContext) {
  searchContext = searchContext.searchContext;
  ({ tab, isFocused } = searchContext);
  items = [SearchQueryStore];
  const items1 = [searchContext];
  if (!obj.useStateFromStores(items, () => SearchQueryStore.isInitialSearchQuery(searchContext), items1)) {
    const obj2 = { searchContext, tab, isFocused };
    let tmp5 = jsx(MessagesScreenDefault, { searchContext, tab, isFocused });
  } else {
    const obj3 = { searchContext, tab, isFocused };
    tmp5 = <InitialPinsScreen searchContext={searchContext} tab={tab} isFocused={isFocused} />;
  }
  return tmp5;
});
