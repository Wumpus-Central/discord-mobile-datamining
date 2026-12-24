// discord_app/modules/conversations/components/native/ConversationListScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ConversationsAnalytics2 from "../../ConversationsAnalytics.tsx";
import ConversationListItemDefault from "ConversationListItem.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelConversationsStore from "../../ChannelConversationsStore.tsx";

const require = globalThis.__r;

require = fn;
function renderItem(conversationId) {
  return jsx(ConversationListItemDefault, { conversationId: conversationId.item.conversationId });
}
function keyExtractor(conversationId) {
  return conversationId.conversationId;
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const ConversationConstants = fn(5971);
({
  MAX_CONVERSATIONS_PER_CHANNEL: closure_9,
  MOBILE_FETCH_LIMIT: closure_10,
  MOBILE_PREVIEW_MESSAGE_COUNT: closure_11,
} = ConversationConstants);
const jsx = fn(21).jsx;
const viewabilityConfig = { waitForInteraction: false, itemVisiblePercentThreshold: 50, minimumViewTime: 1000 };
let createStyles = fn(5398);
let closure_14 = createStyles.createStyles((arg0) => {
  const obj = {
    container: { flex: 1, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND },
    content: null,
    footerSpacer: null,
    spinner: null,
  };
  const obj2 = { flex: 1, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
  obj.content = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 };
  const obj3 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 };
  obj.footerSpacer = { height: nativeDefault.space.PX_16 + arg0 };
  const obj4 = { height: nativeDefault.space.PX_16 + arg0 };
  obj.spinner = {
    paddingTop: nativeDefault.space.PX_16,
    paddingBottom: nativeDefault.space.PX_16 + arg0,
    alignItems: "center",
  };
  return obj;
});
createStyles = fn(5398);
let obj = { empty: { paddingVertical: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_16 } };
let closure_15 = createStyles.createStyles(obj);
const ListEmptyComponent = noop.memo(function EmptyComponent() {
  const obj = { style: closure_15().empty, children: null };
  const obj2 = { variant: "body-md/normal", color: "text-muted", children: null };
  const intl = util.intl;
  obj2.children = intl.string(util.t.LJuFRG);
  obj.children = jsx(Text_Text.Text, { variant: "body-md/normal", color: "text-muted", children: null });
  return <metroImportDefault style={closure_15().empty}>{null}</metroImportDefault>;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/components/native/ConversationListScreen.tsx");

export default function ConversationListScreen() {
  const params = require("BaseNavigationContainer").useRoute().params;
  const channelId = params.channelId;
  _require = channelId;
  let guildId = params.guildId;
  let _handleEndReached = guildId;
  const bottom = _handleEndReached(1637)().bottom;
  const tmp3 = closure_14(bottom);
  dependencyMap = tmp3;
  let obj = require("BaseNavigationContainer");
  const tmp = _require;
  const conversationBackoffRef = require("useConversationBackoffRef").useConversationBackoffRef();
  const tmp5 = first(noop.useState(false), 2);
  first = tmp5[0];
  noop = tmp5[1];
  let obj2 = require("useConversationBackoffRef");
  items = [stateFromStores1];
  const items1 = [channelId];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items,
    () => {
      let conversationIds = ChannelConversationsStore.getConversationIds(closure_0);
      if (conversationIds == null) {
        conversationIds = [];
      }
      return conversationIds;
    },
    items1,
  );
  const items2 = [stateFromStoresArray, channelId];
  const memo = noop.useMemo(() => {
    const substr = stateFromStoresArray.slice();
    const sorted = substr.sort((arg0, arg1) => _handleEndReached(closure_1_2[16]).compare(arg1, arg0));
    return sorted.map((conversationId) => ({ channelId, conversationId }));
  }, items2);
  let obj4 = require("initialize");
  const items3 = [stateFromStores1];
  const items4 = [channelId];
  let stateFromStores = require("initialize").useStateFromStores(
    items3,
    () => null == ChannelConversationsStore.getEdgeMarker(closure_0, "before"),
    items4,
  );
  let obj5 = require("initialize");
  const items5 = [stateFromStores1];
  const items6 = [channelId];
  stateFromStores1 = require("initialize").useStateFromStores(
    items5,
    () => ChannelConversationsStore.isPendingFetch(closure_0),
    items6,
  );
  _handleEndReached = function _handleEndReached() {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  _require = conversationBackoffRef(function* () {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === ref) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            const guildId = tmp3;
            let current;
            current = ref.current;
            const conversationIds = stateFromStores1.getConversationIds(tmp35);
            if (null != conversationIds) {
              if (conversationIds.length > 0) {
                if (length.length > 0) {
                  if (length[0].conversationId === conversationIds[conversationIds.length - 1]) {
                    c2 = 1;
                    const obj5 = {
                      channelId: tmp43,
                      guildId,
                      direction: "before",
                      anchor: length[length.length - 1].conversationId,
                      limit,
                      throwOnError: true,
                      hydrateMessages: null,
                    };
                    const obj6 = { limit: limit2 };
                    obj5.hydrateMessages = obj6;
                    ref = 2;
                    c4 = 1;
                    const obj7 = { value: tmp35(closure_2[17]).fetchChannelConversations(obj5), done: false };
                    return obj7;
                  }
                }
              }
            }
            tmp43 = tmp35;
          }
        } else if (1 === tmp7) {
          c2 = 0;
          if (ref.current !== current) {
            c4 = 3;
            return { value: "JSON", done: null };
          } else {
            current.fail(closure_129_1);
            closure_1_5(true);
            c4 = 3;
            const obj8 = { value: undefined, done: true };
            return obj8;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c2 = 0;
        }
        if (ref.current === current) {
          current.succeed();
          closure_1_5(false);
        }
        c4 = 3;
        return { value: "JSON", done: null };
      } catch (tmp34) {
        if (tmp4 === c2) {
          c4 = tmp2;
          throw tmp34;
        } else {
          ref = tmp;
        }
      }
    }
  });
  const items7 = [memo, channelId, guildId, conversationBackoffRef];
  const items8 = [, , ,];
  ({ spinner: arr10[0], footerSpacer: arr10[1] } = tmp3);
  items8[2] = stateFromStores1;
  items8[3] = first;
  const callback = noop.useCallback(_handleEndReached, items7);
  const memo1 = noop.useMemo(() => {
    if (!stateFromStores1) {
      if (!first) {
        let obj = { style: closure_2.footerSpacer };
      }
      return <tmp2 {...obj} />;
    }
    obj = { style: closure_2.spinner, children: <timestampProducer /> };
    const obj2 = { style: closure_2.spinner, children: <timestampProducer /> };
  }, items8);
  if (stateFromStores) {
    stateFromStores = memo.length > 0;
  }
  if (stateFromStores) {
    stateFromStores = memo.length < ref;
  }
  if (stateFromStores) {
    stateFromStores = !stateFromStores1;
  }
  if (stateFromStores) {
    stateFromStores = !first;
  }
  ref = noop.useRef(undefined);
  const items9 = [channelId];
  let obj7 = { style: tmp3.container, children: null };
  const callback1 = obj3.useCallback((arg0) => {
    if (null == ref.current) {
      const _Set = Set;
      set = new Set();
      tmp2.current = set;
    }
    for (const item10018 of tmp) {
      let conversationId = item10018.item.conversationId;
      let tmp9 = conversationId;
      let current = ref.current;
      if (!current.has(conversationId)) {
        let ConversationsAnalytics = ConversationsAnalytics2.ConversationsAnalytics;
        let obj = { channelId, conversationId: null, isFocusMode: false };
        obj.conversationId = tmp9;
        let result = ConversationsAnalytics.trackPreviewImpression(obj);
        let current2 = ref.current;
        let addResult = current2.add(tmp9);
      }
      continue;
    }
  }, items9);
  let obj8 = {
    data: memo,
    renderItem,
    keyExtractor,
    contentContainerStyle: tmp3.content,
    scrollIndicatorInsets: { bottom },
    onEndReached: null,
    ListEmptyComponent: null,
    ListFooterComponent: null,
    onViewableItemsChanged: null,
    viewabilityConfig: null,
  };
  let tmp16;
  if (stateFromStores) {
    tmp16 = callback;
  }
  obj8.onEndReached = tmp16;
  obj8.ListEmptyComponent = ListEmptyComponent;
  obj8.ListFooterComponent = memo1;
  obj8.onViewableItemsChanged = callback1;
  obj8.viewabilityConfig = viewabilityConfig;
  obj7.children = jsx(tmp(7792).FlashList, {
    data: memo,
    renderItem,
    keyExtractor,
    contentContainerStyle: tmp3.content,
    scrollIndicatorInsets: { bottom },
    onEndReached: null,
    ListEmptyComponent: null,
    ListFooterComponent: null,
    onViewableItemsChanged: null,
    viewabilityConfig: null,
  });
  return <memo style={tmp3.container}>{null}</memo>;
}
