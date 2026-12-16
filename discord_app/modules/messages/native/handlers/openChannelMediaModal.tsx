// discord_app/modules/messages/native/handlers/openChannelMediaModal.tsx
import useMediaViewerSources from "../../../media_viewer/native/useMediaViewerSources.tsx";
import SearchActionCreatorsDefault from "../../../search/SearchActionCreators.tsx";
import SearchTabsFetchManagerDefault from "../../../search/managers/SearchTabsFetchManager.tsx";
import SearchMessageStore from "../../../search/SearchMessageStore.tsx";
import MessageStore from "../../../../stores/MessageStore.tsx";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";

const require = globalThis.__r;

require = fn;
const Constants = fn(1071);
({ SearchModes: closure_6, SearchTypes: metroImportDefault } = Constants);
const SearchConstants = fn(9190);
({ MAX_SEARCH_RESULTS_LIMIT: closure_8, SearchTabs: closure_9 } = SearchConstants);
let c10 = 0;
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/handlers/openChannelMediaModal.tsx");

export function openChannelMediaModal(initialIndex, message, messageChannel) {
  _require = initialIndex;
  dependencyMap = messageChannel;
  function loadPage(fetcherId, NEWEST, arg2, arg3) {
    closure_0 = fetcherId;
    message = arg3;
    let cursor = channelDetailsSearchContext.getCursor(fetcherId);
    if (cursor == null) {
      cursor = null;
    }
    const tmp2 = channelDetailsSearchContext.getIsInitialFetchComplete(fetcherId) && null == cursor;
    if (!tmp3) {
      const obj3 = {
        searchContext: channelDetailsSearchContext,
        searchTabs: null,
        searchQueryString: "",
        searchQueryOverrides: null,
        fetcherId: null,
        getId: null,
        getLimit: null,
        pagination: null,
        trackExactTotalHits: false,
        searchMode: null,
        onFetchSuccess: null,
      };
      items = [items2.MEDIA];
      obj3.searchTabs = items;
      const obj4 = {};
      const merged = Object.assign(arg2);
      let tmp12;
      if (channelDetailsSearchContext.type !== id.CHANNEL) {
        const items1 = [messageChannel.id];
        tmp12 = items1;
      }
      obj4.channel_id = tmp12;
      obj3.searchQueryOverrides = obj4;
      obj3.fetcherId = fetcherId;
      obj3.getId = function getId() {
        return closure_0;
      };
      obj3.getLimit = function getLimit() {
        return id2;
      };
      const obj5 = { cursor };
      obj3.pagination = obj5;
      obj3.searchMode = NEWEST;
      obj3.onFetchSuccess = function onFetchSuccess() {
        const MediaViewerSourcesStore = useMediaViewerSources.MediaViewerSourcesStore;
        if (MediaViewerSourcesStore.getField("sources") === items2) {
          let messages = SearchMessageStore.getMessages(closure_0);
          if (messages == null) {
            messages = [];
          }
          closure_1(messages);
        } else {
          SearchActionCreatorsDefault.clearSearchMessages(closure_0);
        }
      };
      const tabMessages = message(messageChannel[7]).fetchTabMessages(obj3);
      const obj2 = message(messageChannel[7]);
    }
    tmp3 =
      channelDetailsSearchContext.getIsFetching(fetcherId) ||
      (channelDetailsSearchContext.getIsInitialFetchComplete(fetcherId) && null == cursor);
  }
  const guildId = messageChannel.getGuildId();
  const channelDetailsSearchContext = require("useSearchContext").getChannelDetailsSearchContext(
    messageChannel.id,
    guildId,
    messageChannel.isThread(),
  );
  closure_10 = tmp5 + 1;
  MessageStore = "" + `channel-media-modal-${tmp5}` + "-older";
  const blockedOrIgnoredForMessage = "" + `channel-media-modal-${tmp5}` + "-newer";
  let messages = MessageStore.getMessages(messageChannel.id);
  let obj = require("useSearchContext");
  let found = messages.toArray().filter((item) => !blockedOrIgnoredForMessage.isBlockedOrIgnoredForMessage(item));
  let reversed = found.reverse();
  const findIndexResult = reversed.findIndex((id) => id.id === message.id);
  let hasMoreAfter = -1 === findIndexResult;
  if (hasMoreAfter) {
    items = [];
  } else {
    let substr = reversed.slice(0, findIndexResult);
    const tmpResult = tmp(12030);
    items = tmpResult.getMediaViewerSources(tmp(12030).getMedia(channelDetailsSearchContext, substr));
    const tmpResult5 = tmp(12030);
  }
  if (hasMoreAfter) {
    let items1 = [];
  } else {
    const substr1 = reversed.slice(findIndexResult + 1);
    const tmpResult6 = tmp(12030);
    items1 = tmpResult6.getMediaViewerSources(tmp(12030).getMedia(channelDetailsSearchContext, substr1));
    const tmpResult7 = tmp(12030);
  }
  const items2 = [...items1];
  if (hasMoreAfter) {
    let id = message.id;
  } else {
    id = reversed[0].id;
  }
  if (hasMoreAfter) {
    let id2 = message.id;
  } else {
    id2 = reversed[reversed.length - 1].id;
  }
  let num4 = initialIndex.initialIndex;
  if (num4 == null) {
    num4 = 0;
  }
  const sum = items.length + num4;
  if (!hasMoreAfter) {
    hasMoreAfter = messages.hasMoreAfter;
  }
  closure_10 = [];
  c11 = 0;
  const toArrayResult = messages.toArray();
  let obj2 = {};
  let merged = Object.assign(initialIndex);
  obj2.disableDownload = false;
  obj2.initialSources = items2;
  obj2.initialIndex = sum;
  let loadNewer;
  if (hasMoreAfter) {
    loadNewer = function loadNewer() {
      loadPage(closure_5, constants.OLDEST, { min_id: id }, (arr) => {
        const substr = arr.slice(length);
        const found = substr.filter((id) => message(11).compare(id.id, closure_1_7) > 0);
        const reversed = found.reverse();
        length = arr.length;
        const obj2 = closure_0(12030);
        const mediaViewerSources = obj2.getMediaViewerSources(
          closure_0(12030).getMedia(channelDetailsSearchContext, reversed),
        );
        items = [...items];
        const obj3 = closure_0(12030);
        const result = closure_0(8991).prependMediaViewerSources(mediaViewerSources);
        const MediaViewerSourcesStore = closure_0(8991).MediaViewerSourcesStore;
        const field = MediaViewerSourcesStore.getField("sources");
      });
    };
  }
  obj2.onStartReached = loadNewer;
  obj2.onEndReached = function loadOlder() {
    loadPage(closure_4, constants.NEWEST, { max_id: id2 }, (arr) => {
      items = [];
      const found = arr.filter((id) => message(11).compare(id.id, closure_1_8) < 0);
      const arraySpreadResult = HermesBuiltin.arraySpread(items2, HermesBuiltin.arraySpread(closure_1_10, 0));
      const obj = closure_0(12030);
      HermesBuiltin.arraySpread(
        obj.getMediaViewerSources(closure_0(12030).getMedia(channelDetailsSearchContext, found)),
        arraySpreadResult,
      );
      const obj2 = closure_0(12030);
      const result = closure_0(8991).updateMediaViewerSources(items);
    });
  };
  obj2.thumbnailsPerMessage = true;
  obj2.onClose = function onClose() {
    items = [closure_4, closure_5];
    for (const item10007 of items) {
      let obj = SearchTabsFetchManagerDefault;
      let cleanUpResult = obj.cleanUp(item10007);
      let obj2 = SearchActionCreatorsDefault;
      let clearSearchMessagesResult = obj2.clearSearchMessages(item10007);
      continue;
    }
    const onClose = initialIndex.onClose;
    if (onClose != null) {
      onClose();
    }
  };
  return require("openMediaModal").openMediaModal(obj2);
}
