// discord_app/modules/search/native/SearchPlatformUtils.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import URLUtilsDefault from "../../../utils/URLUtils.tsx";
import FlagUtils from "../../../../discord_common/js/shared/utils/FlagUtils.tsx";
import KeyboardManagerUtils from "../../../utils/native/KeyboardManagerUtils.tsx";
import LinkIcon from "../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import useKeyboardIsOpen from "../../keyboard/native/useKeyboardIsOpen.tsx";
import MediaSourceUtil from "../../media_viewer/native/MediaSourceUtil.tsx";
import ClydeIcon from "../../../design/components/Icon/native/redesign/generated/ClydeIcon.tsx";
import SmartSearchUtils from "../../intelligence_layer/search/SmartSearchUtils.tsx";
import SearchUtils from "../SearchUtils.tsx";
import TrackingDefault from "tracking/Tracking.tsx";
import SearchSessionAnalyticsManagerDefault from "../managers/native/SearchSessionAnalyticsManager.tsx";
import SearchPlatformActionCreatorsDefault from "SearchPlatformActionCreators.tsx";
import SearchActionCreatorsDefault from "../SearchActionCreators.tsx";
import SmartSearchActionCreatorsAll from "../../intelligence_layer/search/SmartSearchActionCreators.tsx";
import SuggestedSearchActionCreators from "../../intelligence_layer/search/SuggestedSearchActionCreators.tsx";
import SuggestedSearchStore from "../../intelligence_layer/search/SuggestedSearchStore.tsx";
import SearchMessageStore from "../SearchMessageStore.tsx";
import SearchQueryStore from "stores/SearchQueryStore.tsx";
import apply_mod from "../../../../_runtime/00012_apply.js";

const require = globalThis.__r;

require = fn;
function performKeyboardAwareNavigation(fn) {
  closure_0 = fn;
  if (obj.getKeyboardIsOpen()) {
    if (tmpResult.isIOS()) {
      const result = KeyboardManagerUtils.dismissGlobalKeyboard();
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => closure_0(), 100);
      const tmpResult2 = KeyboardManagerUtils;
    }
    tmpResult = PlatformUtils;
  }
  fn();
  obj = useKeyboardIsOpen;
}
function delayUntilNavigationComplete(arg0) {
  closure_0 = arg0;
  const timerId = setTimeout(() => closure_0(), 200);
}
function getUrlIcon(target) {
  if (null == target) {
    return LinkIcon.LinkIcon;
  } else {
    if (null == obj.safeParseWithQuery(target)) {
      return LinkIcon.LinkIcon;
    } else {
      if (tmp10Result.isDiscordUrl(target)) {
        return ClydeIcon.ClydeIcon;
      } else {
        let num = 0;
        if (0 < length.length) {
          const REGEX = tmp2.REGEX;
          while (null == REGEX.exec(target)) {
            num = num + 1;
          }
          return length[num].Icon;
        }
        return LinkIcon.LinkIcon;
      }
      tmp10Result = URLUtilsDefault;
    }
    obj = URLUtilsDefault;
  }
}
function getGridItemBorderStyles(numItems) {
  ({ itemIndex, numColumns } = numItems);
  const rounded = Math.ceil(numItems.numItems / numColumns);
  if (0 === itemIndex) {
    const obj2 = { borderTopLeftRadius: nativeDefault.radii.lg };
    let tmp4 = obj2;
  } else if (itemIndex === numColumns - 1) {
    const obj3 = { borderTopRightRadius: nativeDefault.radii.lg };
    tmp4 = obj3;
  } else {
    if (itemIndex % numColumns == 0) {
      if (tmp2 === tmp3) {
        const obj4 = { borderBottomLeftRadius: nativeDefault.radii.lg };
        tmp4 = obj4;
      }
    }
    if (itemIndex === rounded * numColumns - 1) {
      const obj = { borderBottomRightRadius: nativeDefault.radii.lg };
      tmp4 = obj;
    }
  }
  return tmp4;
}
function getMediaGridItemStyles(numItems) {
  ({ itemIndex, numColumns } = numItems);
  const merged = Object.assign(getGridItemBorderStyles({ itemIndex, numItems: numItems.numItems, numColumns }));
  const result = (numItems.spacing * (numColumns - 1)) / numColumns;
  const result1 = itemIndex % numColumns;
  if (0 === result1) {
    const obj3 = { marginEnd: result };
    let obj5 = obj3;
  } else if (numColumns - 1 === result1) {
    const obj4 = { marginStart: result };
    obj5 = obj4;
  } else {
    obj5 = { marginHorizontal: result / 2 };
  }
  const merged1 = Object.assign(obj5);
  return {};
}
function getGridItemSpacingStyles(numColumns) {
  numColumns = numColumns.numColumns;
  const result = (numColumns.spacing * (numColumns - 1)) / numColumns;
  const result1 = numColumns.itemIndex % numColumns;
  if (0 === result1) {
    const obj2 = { marginEnd: result };
    return obj2;
  } else if (numColumns - 1 === result1) {
    const obj3 = { marginStart: result };
    return obj3;
  } else {
    const obj = { marginHorizontal: result / 2 };
    return obj;
  }
}
function toSearchBarTag(id) {
  return { id: id.text, text: id.text };
}
function getInitialFetchLimit(arg0) {
  return Math.min(dependencyMap[arg0], React5);
}
function getNextFetchLimit(arg0) {
  return Math.min(2 * dependencyMap[arg0], React5);
}
function onInitialFetchMessagesSuccess(tabEntries) {
  tabEntries = tabEntries.tabEntries;
  ({ searchContext, contextualProperties } = tabEntries);
  if (
    tabEntries.every((item) => {
      [, tmp] = item;
      let tmp2 = 0 === tmp.total_results;
      if (!tmp2) {
        tmp2 = null == tmp.total_results;
      }
      return tmp2;
    })
  ) {
    const obj2 = { searchContext, contextualProperties };
    const result = TrackingDefault.trackSearchEmptyMessageResult(obj2);
  }
}
function onFetchMessagesStart(searchQueryString) {
  searchQueryString = searchQueryString.searchQueryString;
  SearchPlatformActionCreatorsDefault.updateSearchQuery(searchQueryString.searchContext, (setSearchResultsQuery) =>
    setSearchResultsQuery.setSearchResultsQuery(searchQueryString),
  );
}
function fetchInitialMessages(searchContext) {
  _require = searchContext;
  const queryString = SearchQueryStore.getQueryString(searchContext);
  if (isInitialSearchQueryResult) {
    const type = searchContext.type;
    if (constants6.GUILD_CHANNEL !== type) {
    }
  } else {
    const searchTabFetchId = require("SearchUtils").getSearchTabFetchId(searchContext, searchTabs[0], queryString);
    if (!SearchMessageStore.getIsFetching(searchTabFetchId)) {
      const result = queryString(12435).clearAllSearchMesssages();
      const obj3 = queryString(12435);
      const obj5 = { searchContext };
      queryString(12413).trackSearchStarted(obj5);
      const obj4 = queryString(12413);
      const queryContextualProperties = queryString(12413).getQueryContextualProperties(searchContext);
      const obj6 = queryString(12413);
      const obj8 = {
        contextualProperties: queryContextualProperties,
        searchContext,
        searchTabs,
        searchQueryString: queryString,
        getId(MESSAGES) {
          return SearchUtils.getSearchTabFetchId(closure_0, MESSAGES, queryString);
        },
        getLimit: getInitialFetchLimit,
        onFetchStart: onFetchMessagesStart,
        onFetchSuccess: onInitialFetchMessagesSuccess,
        pagination: null,
        trackExactTotalHits: null,
        searchMode: null,
        searchAnalyticsIds: null,
      };
      let cursor = SearchMessageStore.getCursor(searchTabFetchId);
      if (cursor == null) {
        cursor = null;
      }
      const obj9 = { cursor };
      obj8.pagination = obj9;
      const obj7 = queryString(12435);
      obj8.trackExactTotalHits = tmp6(5226).SearchResultExactCountEnabled.getSetting();
      obj8.searchMode = constants5.NEWEST;
      const SearchResultExactCountEnabled = tmp6(5226).SearchResultExactCountEnabled;
      obj8.searchAnalyticsIds = tmp6(12399).getSearchAnalyticsIds(searchContext, queryString(12414));
      const tabMessages = obj7.fetchTabMessages(obj8);
      const tmp6Result = tmp6(12399);
      const obj10 = {
        searchContext,
        searchQueryString: queryString,
        SearchSessionAnalyticsManager: queryString(12414),
      };
      const answer = SmartSearchActionCreatorsAll.fetchAnswer(obj10);
    }
    const obj = require("SearchUtils");
  }
  isInitialSearchQueryResult = SearchQueryStore.isInitialSearchQuery(searchContext);
}
function syncAutocomplete(searchContext) {
  const queryString = SearchQueryStore.getQueryString(searchContext, true);
  const tokenizeQueryResult = SearchUtils.tokenizeQuery(queryString);
  const selectionScope = SearchUtils.getSelectionScope(
    tokenizeQueryResult,
    queryString.length - 1,
    queryString.length - 1,
  );
  const result = SearchActionCreatorsDefault.updateAutocompleteQuery({
    searchContext,
    tokens: tokenizeQueryResult,
    cursorScope: selectionScope,
    queryString,
  });
}
const SearchConstants = fn(9307);
({
  CHANNEL_SEARCH_INITIAL_MESSAGE_TABS: metroImportDefault,
  MAX_SEARCH_RESULTS_LIMIT: closure_8,
  MESSAGE_SEARCH_RESULT_TABS: closure_9,
  SEARCH_INITIAL_MESSAGE_TABS: closure_10,
  SEARCH_TABS_TO_SEARCH_QUERY_LIMITS: closure_11,
  SearchFileTypes: closure_12,
  SearchLinkTypes: map1,
  SearchMediaTypes: closure_14,
} = SearchConstants);
const SearchPlatformConstants = fn(12408);
({ PLATFORM_REGEX_ICON_PAIRS: closure_15, SEARCH_TEXT_INPUT_DEBOUNCE_TIME } = SearchPlatformConstants);
const Constants = fn(1071);
({ MessageFlags: closure_16, SearchModes: closure_17, SearchTypes: closure_18 } = Constants);
let closure_19 = fn(12393).SUGGESTED_SEARCHES_WINDOW_SIZE;
let obj = {
  performKeyboardAwareNavigation,
  delayUntilNavigationComplete,
  getUrlIcon,
  getGridItemBorderStyles,
  getMediaGridItemStyles,
  getGridItemSpacingStyles,
  toSearchBarTag,
  fetchInitialMessages,
  fetchInitialMessagesDebounced: null,
  fetchNextMessages: null,
  syncAutocomplete: null,
  syncAutocompleteDebounced: null,
  navigateToSearchWithPrefetch: null,
  subscribeSearchQueryState: null,
  subscribeTextInputValue: null,
};
let apply = apply_mod;
obj.fetchInitialMessagesDebounced = apply.debounce(fetchInitialMessages, SEARCH_TEXT_INPUT_DEBOUNCE_TIME);
obj.fetchNextMessages = function fetchNextMessages(searchContext, tab, onFetchSuccess) {
  _require = searchContext;
  const queryString = SearchQueryStore.getQueryString(searchContext);
  const searchTabFetchId = require("SearchUtils").getSearchTabFetchId(searchContext, tab, queryString);
  const bound = Math.min(dependencyMap[tab], closure_8);
  const obj = require("SearchUtils");
  const searchTabFetchId1 = require("SearchUtils").getSearchTabFetchId(searchContext, tab, queryString);
  if (!SearchMessageStore.getIsInitialFetchComplete(searchTabFetchId1)) {
    const isFetching = SearchMessageStore.getIsFetching(searchTabFetchId);
    let flag = !SearchMessageStore.getIsInitialFetchComplete(searchTabFetchId);
    if (!flag) {
      flag = isFetching;
    }
    let tabMessages = !flag;
    if (!flag) {
      const obj5 = {
        contextualProperties: SearchMessageStore.getContextualProperties(searchTabFetchId),
        searchContext,
        searchTabs: null,
        searchQueryString: null,
        getLimit: null,
        getId: null,
        onFetchStart: null,
        onFetchSuccess: null,
        pagination: null,
        trackExactTotalHits: null,
        searchMode: null,
        searchAnalyticsIds: null,
      };
      items = [tab];
      obj5.searchTabs = items;
      obj5.searchQueryString = queryString;
      obj5.getLimit = getNextFetchLimit;
      obj5.getId = function getId(MESSAGES) {
        return SearchUtils.getSearchTabFetchId(closure_0, MESSAGES, queryString);
      };
      obj5.onFetchStart = onFetchMessagesStart;
      obj5.onFetchSuccess = onFetchSuccess;
      let cursor = SearchMessageStore.getCursor(searchTabFetchId);
      if (cursor == null) {
        cursor = null;
      }
      const obj6 = { cursor };
      obj5.pagination = obj6;
      const obj4 = queryString(12435);
      const tmp17 = queryString;
      obj5.trackExactTotalHits = tmp2(5226).SearchResultExactCountEnabled.getSetting();
      obj5.searchMode = constants5.NEWEST;
      const SearchResultExactCountEnabled2 = tmp2(5226).SearchResultExactCountEnabled;
      obj5.searchAnalyticsIds = tmp2(12399).getSearchAnalyticsIds(searchContext, tmp17(12414));
      tabMessages = obj4.fetchTabMessages(obj5);
      const tmp2Result = tmp2(12399);
    }
    return tabMessages;
  } else {
    const cursor1 = SearchMessageStore.getCursor(searchTabFetchId1);
    const totalCount = SearchMessageStore.getTotalCount(searchTabFetchId1);
    let messages = SearchMessageStore.getMessages(searchTabFetchId1);
    if (SearchResultExactCountEnabled.getSetting()) {
      let tmp12 = null != cursor1 && null != totalCount && null != messages;
      if (tmp12) {
        messages = messages.length;
        tmp12 = messages < totalCount;
      }
    } else if (null == totalCount) {
      const tmp10 = null != cursor1;
    }
    SearchResultExactCountEnabled = tmp2(5226).SearchResultExactCountEnabled;
  }
  const obj2 = require("SearchUtils");
};
obj.syncAutocomplete = syncAutocomplete;
let apply = apply_mod;
obj.syncAutocompleteDebounced = apply.debounce(syncAutocomplete, SEARCH_TEXT_INPUT_DEBOUNCE_TIME);
obj.navigateToSearchWithPrefetch = function navigateToSearchWithPrefetch(rootNavigationRef, searchContext) {
  const result = SearchActionCreatorsDefault.initializeAutocomplete(searchContext);
  const result1 = SearchPlatformActionCreatorsDefault.initializeSearchQuery(searchContext);
  fetchInitialMessages(searchContext);
  const smartSearchQuery = SmartSearchUtils.getSmartSearchQuery(searchContext, "");
  if (null != smartSearchQuery) {
    const tmp6Result = SuggestedSearchActionCreators;
    if (hasSuggestionsResult) {
      const result2 = tmp6Result.advanceSuggestedSearches(
        smartSearchQuery,
        SearchSessionAnalyticsManagerDefault,
        closure_19,
      );
    } else {
      const initialSuggestedSearches = tmp6Result.fetchInitialSuggestedSearches(
        smartSearchQuery,
        SearchSessionAnalyticsManagerDefault,
      );
    }
    hasSuggestionsResult = SuggestedSearchStore.hasSuggestions(smartSearchQuery);
  }
  rootNavigationRef.navigate("search", { searchContext });
  const obj4 = { searchContext };
};
obj.subscribeSearchQueryState = function subscribeSearchQueryState(c0, fn, fn2, arg3) {
  closure_0 = c0;
  closure_1 = fn;
  closure_2 = fn2;
  let tmp = arg3;
  function callback() {
    const tmp = f105736(SearchQueryStore.getManager(closure_0));
    if (null == closure_3) {
      closure_3 = tmp;
      f105737(tmp, closure_3);
    }
  }
  const tmp2 = fn(SearchQueryStore.getManager(c0));
  closure_3 = tmp2;
  if (arg3) {
    tmp = null != tmp2;
  }
  if (tmp) {
    fn2(closure_3, undefined);
  }
  SearchQueryStore.addChangeListener(callback);
  return () => SearchQueryStore.removeChangeListener(callback);
};
obj.subscribeTextInputValue = function subscribeTextInputValue(searchContext, debounceResult, arg2) {
  searchContext = debounceResult;
  let flag = arg2;
  const f105736 = (getTextInputValue) => ({
    textInputValue: getTextInputValue.getTextInputValue(),
    textInputChangedFromInput: getTextInputValue.getTextValueChangedFromInput(),
  });
  const f105737 = (textInputValue, textInputValue2) => {
    textInputValue = undefined;
    if (textInputValue2 != null) {
      textInputValue = textInputValue2.textInputValue;
    }
    searchContext(textInputValue.textInputValue, textInputValue, textInputValue.textInputChangedFromInput);
  };
  function callback() {
    const tmp = f105736(SearchQueryStore.getManager(closure_0));
    if (null == closure_3) {
      closure_3 = tmp;
      f105737(tmp, closure_3);
    }
  }
  const manager = SearchQueryStore.getManager(searchContext);
  const obj2 = {
    textInputValue: manager.getTextInputValue(),
    textInputChangedFromInput: manager.getTextValueChangedFromInput(),
  };
  closure_3 = obj2;
  if (arg2) {
    flag = true;
  }
  if (flag) {
    debounceResult(obj2.textInputValue, undefined, obj2.textInputChangedFromInput);
  }
  SearchQueryStore.addChangeListener(callback);
  return () => SearchQueryStore.removeChangeListener(callback);
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/search/native/SearchPlatformUtils.tsx");

export default obj;
export function getMedia(channelDetailsSearchContext, found) {
  guildIdFromSearchContext = guildIdFromSearchContext(12399).getGuildIdFromSearchContext(channelDetailsSearchContext);
  items = [];
  let item = found.forEach((getContentMessage) => {
    closure_0 = getContentMessage;
    mediaIndex = 0;
    const contentMessage = getContentMessage.getContentMessage();
    const attachments = contentMessage.attachments;
    if (attachments != null) {
      const item = attachments.forEach((attachment, index) => {
        if (!obj.isThumbnailAttachment(attachment)) {
          if (tmpResult.isValidImageAttachment(attachment)) {
            const tmpResult3 = MediaSourceUtil;
            const result = tmpResult3.extractMediaFromAttachment(
              attachment,
              closure_0,
              index,
              guildIdFromSearchContext,
            );
            if (null != result) {
              const obj2 = {
                type: constants3.ATTACHMENT,
                attachment,
                messageId: null,
                channelId: null,
                author: null,
                mediaIndex: null,
                sources: null,
              };
              ({ id: obj5.messageId, channel_id: obj5.channelId, author: obj5.author } = closure_0);
              obj2.mediaIndex = mediaIndex;
              obj2.sources = result;
              items.push(obj2);
              mediaIndex = mediaIndex + 1;
            }
          } else {
            MediaSourceUtil;
          }
          tmpResult = MediaSourceUtil;
        }
        obj = MediaSourceUtil;
      });
    }
    const embeds = contentMessage.embeds;
    if (embeds != null) {
      const item1 = embeds.forEach((embed, index) => {
        if (obj.isValidImageEmbed(embed)) {
          const tmpResult = MediaSourceUtil;
          const result = tmpResult.extractMediaFromEmbed(
            embed,
            closure_0,
            contentMessage,
            index,
            guildIdFromSearchContext,
          );
          if (null != result) {
            const obj2 = {
              type: constants3.EMBED,
              embed,
              messageId: null,
              channelId: null,
              author: null,
              mediaIndex: null,
              sources: null,
            };
            ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = closure_0);
            obj2.mediaIndex = mediaIndex;
            obj2.sources = result;
            items.push(obj2);
            mediaIndex = mediaIndex + 1;
          }
        } else {
          MediaSourceUtil;
        }
        obj = MediaSourceUtil;
      });
    }
    let result = guildIdFromSearchContext(9111).extractMediaFromMessageComponents(
      getContentMessage,
      contentMessage,
      closure_0,
    );
    const iter = result[Symbol.iterator]();
    let obj = guildIdFromSearchContext(9111);
    while (iter !== undefined) {
      let obj6 = {
        type: constants.COMPONENT,
        messageId: null,
        channelId: null,
        author: null,
        mediaIndex: null,
        sources: null,
        unfurledMediaItem: null,
      };
      ({ id: obj2.messageId, channel_id: obj2.channelId, author: obj2.author } = getContentMessage);
      obj6.mediaIndex = mediaIndex;
      ({ sources: obj2.sources, unfurledMediaItem: obj2.unfurledMediaItem } = nextResult);
      let arr = mediaIndex.push(obj6);
      mediaIndex = mediaIndex + 1;
      continue;
    }
    nextResult = iter.next();
    if (obj3.hasFlag(contentMessage.flags, constants2.IS_VOICE_MESSAGE)) {
      const obj7 = { type: constants.AUDIO, messageId: null, channelId: null, author: null, mediaIndex: null };
      ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = getContentMessage);
      obj7.mediaIndex = mediaIndex;
      mediaIndex.push(obj7);
      mediaIndex = mediaIndex + 1;
    }
    obj3 = guildIdFromSearchContext(1410);
  });
  return items;
}
export function getMediaViewerSources(media) {
  items = [];
  const iter = media[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if (nextResult.type !== constants3.AUDIO) {
      let arr = items.push(tmp2.sources);
    }
    continue;
  }
  return items;
}
export function getFiles(getContentMessage) {
  items = [];
  const contentMessage = getContentMessage.getContentMessage();
  const attachments = contentMessage.attachments;
  if (attachments != null) {
    const item = attachments.forEach((attachment, fileIndex) => {
      if (!obj.isValidImageAttachment(attachment)) {
        if (!tmpResult.isValidVideoAttachment(attachment)) {
          const push = items.push;
          const obj2 = {
            type: null,
            messageId: null,
            channelId: null,
            author: null,
            fileIndex: null,
            attachment: null,
          };
          if (tmpResult2.hasFlag(contentMessage.flags, constants4.IS_VOICE_MESSAGE)) {
            obj2.type = constants.AUDIO;
            ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = getContentMessage);
            obj2.fileIndex = fileIndex;
            obj2.attachment = attachment;
            push(obj2);
          } else {
            obj2.type = constants.ATTACHMENT;
            ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = getContentMessage);
            obj2.fileIndex = fileIndex;
            obj2.attachment = attachment;
            push(obj2);
          }
          tmpResult2 = FlagUtils;
        }
        tmpResult = MediaSourceUtil;
      }
      items.push({
        type: constants.MEDIA_ATTACHMENT,
        messageId: getContentMessage.id,
        channelId: getContentMessage.channel_id,
        author: getContentMessage.author,
        fileIndex,
        attachment,
      });
      obj = MediaSourceUtil;
      const obj3 = {
        type: constants.MEDIA_ATTACHMENT,
        messageId: getContentMessage.id,
        channelId: getContentMessage.channel_id,
        author: getContentMessage.author,
        fileIndex,
        attachment,
      };
    });
  }
  return items;
}
export function getLinks(searchContext, getContentMessage) {
  _require = getContentMessage;
  const guildIdFromSearchContext = require("SearchUtils").getGuildIdFromSearchContext(searchContext);
  items = [];
  contentMessage = getContentMessage.getContentMessage();
  let linkIndex = 0;
  const embeds = contentMessage.embeds;
  if (embeds != null) {
    const item = embeds.forEach((embed, index) => {
      if (obj.isValidImageEmbed(embed)) {
        const tmpResult = MediaSourceUtil;
        const result = tmpResult.extractMediaFromEmbed(
          embed,
          closure_0,
          contentMessage,
          index,
          guildIdFromSearchContext,
        );
        if (null != result) {
          const obj2 = {
            type: constants2.EMBED,
            messageId: null,
            channelId: null,
            author: null,
            linkIndex: null,
            sources: null,
            embed: null,
          };
          ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = closure_0);
          obj2.linkIndex = linkIndex;
          obj2.sources = result;
          obj2.embed = embed;
          items.push(obj2);
          linkIndex = linkIndex + 1;
        }
      } else {
        MediaSourceUtil;
      }
      obj = MediaSourceUtil;
    });
  }
  if (0 === items.length) {
    const obj3 = { type: constants2.TEXT, messageId: null, channelId: null, author: null, linkIndex: 0 };
    ({ id: obj2.messageId, channel_id: obj2.channelId, author: obj2.author } = getContentMessage);
    items.push(obj3);
  }
  return items;
}
export { performKeyboardAwareNavigation };
export { delayUntilNavigationComplete };
export { getUrlIcon };
export { getGridItemBorderStyles };
export { getMediaGridItemStyles };
export { getGridItemSpacingStyles };
export { toSearchBarTag };
