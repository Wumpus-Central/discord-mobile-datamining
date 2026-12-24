// discord_app/modules/conversations/components/native/useConversationsHeaderButton.tsx
import util from "../../../../intl/index.native.tsx";
import ConversationsActionCreators from "../../ConversationsActionCreators.tsx";
import PaperIcon from "../../../../design/components/Icon/native/redesign/generated/PaperIcon.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ChannelConversationsStore from "../../ChannelConversationsStore.tsx";

const require = globalThis.__r;

require = fn;
const ConversationConstants = fn(5971);
({
  CONVERSATION_HAS_MORE_EXPIRATION_MS: hasOwnProperty,
  MOBILE_FETCH_LIMIT: closure_6,
  MOBILE_PREVIEW_MESSAGE_COUNT: metroImportDefault,
} = ConversationConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/components/native/useConversationsHeaderButton.tsx");

export function useConversationsHeaderButton(channel) {
  _require = channel;
  let isTopicalNavEnabled = require("ConversationExperiments").useIsTopicalNavEnabled(
    channel.guild_id,
    "channel_header",
  );
  if (isTopicalNavEnabled) {
    isTopicalNavEnabled = channel.type === tmp(tmp2[5]).ChannelTypes.GUILD_TEXT;
  }
  fetchPage = isTopicalNavEnabled;
  let obj = require("ConversationExperiments");
  items = [channel.id];
  const conversationBackoffRef = require("useConversationBackoffRef").useConversationBackoffRef(items);
  fetchPage = function fetchPage() {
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
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_1 = tmp3;
            let current;
            if (closure_1) {
              current = ref.current;
              ref = 1;
              const obj6 = {
                channelId: null,
                guildId: null,
                direction: "before",
                anchor: null,
                limit: null,
                isJump: true,
                throwOnError: true,
                hydrateMessages: null,
              };
              ({ id: obj3.channelId, guild_id: obj3.guildId } = tmp31);
              obj6.limit = isTopicalNavEnabled;
              const obj7 = { limit };
              obj6.hydrateMessages = obj7;
              c3 = 2;
              c4 = 1;
              const obj12 = { value: tmp31(fetchPage[7]).fetchChannelConversations(obj6), done: false };
              return obj12;
            }
          }
        } else {
          if (1 === tmp7) {
            ref = 0;
            if (ref.current !== current) {
              c4 = 3;
              return { value: "JSON", done: null };
            } else {
              current.fail(closure_129_1);
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            ref = 0;
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else if (ref.current === current) {
            current.succeed();
            ref = 0;
          }
          ref = 0;
          c4 = 3;
          return { value: "JSON", done: null };
        }
        c4 = 3;
      } catch (tmp30) {
        if (tmp4 === ref) {
          c4 = tmp2;
          throw tmp30;
        } else {
          c3 = tmp;
        }
      }
    }
  });
  const items1 = [, , ,];
  ({ id: arr2[0], guild_id: arr2[1] } = channel);
  items1[2] = isTopicalNavEnabled;
  items1[3] = conversationBackoffRef;
  callback = callback.useCallback(fetchPage, items1);
  const tmpResult = require("useConversationBackoffRef");
  const items2 = [stateFromStores];
  const items3 = [require("initialize").useStateFromStores(items2, () => stateFromStores.getCacheVersion()), , , ,];
  ({ id: arr4[1], guild_id: arr4[2] } = channel);
  items3[3] = isTopicalNavEnabled;
  items3[4] = callback;
  const effect = callback.useEffect(() => {
    let hasChannelDataResult = !fetchPage;
    if (fetchPage) {
      hasChannelDataResult = ChannelConversationsStore.hasChannelData(user.id);
    }
    if (!hasChannelDataResult) {
      hasChannelDataResult = ChannelConversationsStore.isPendingFetch(user.id);
    }
    if (!hasChannelDataResult) {
      callback();
    }
  }, items3);
  const tmpResult4 = require("initialize");
  const items4 = [stateFromStores];
  const items5 = [channel.id];
  stateFromStores = require("initialize").useStateFromStores(
    items4,
    () => ChannelConversationsStore.getEdgeMarker(user.id, "after"),
    items5,
  );
  const items6 = [stateFromStores, isTopicalNavEnabled, callback];
  const effect1 = callback.useEffect(() => {
    if (fetchPage) {
      if (null != stateFromStores) {
        const _Date = Date;
        const sum = tmp + hasOwnProperty;
        const diff = sum - Date.now();
        if (diff > 0) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(callback, diff);
          return () => clearTimeout(closure_0);
        } else {
          callback();
        }
      }
    }
  }, items6);
  const tmpResult5 = require("initialize");
  const items7 = [stateFromStores];
  const items8 = [channel.id];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items7,
    () => {
      const conversationIds = ChannelConversationsStore.getConversationIds(user.id);
      let num;
      if (conversationIds != null) {
        num = conversationIds.length;
      }
      if (num == null) {
        num = 0;
      }
      return num;
    },
    items8,
  );
  if (isTopicalNavEnabled) {
    isTopicalNavEnabled = stateFromStores1 > 0;
  }
  callback.useRef(null);
  const items9 = [isTopicalNavEnabled, stateFromStores1, channel.id];
  const effect2 = obj3.useEffect(() => {
    let tmp = isTopicalNavEnabled;
    if (isTopicalNavEnabled) {
      tmp = ref.current !== user.id;
    }
    if (tmp) {
      ref.current = user.id;
      const result = ConversationsActionCreators.trackTopicalNavigationEntrypointImpression(user.id, stateFromStores1);
    }
  }, items9);
  const items10 = [isTopicalNavEnabled, conversationBackoffRef, ,];
  ({ id: arr11[2], guild_id: arr11[3] } = channel);
  return callback.useMemo(() => {
    let tmp = null;
    if (isTopicalNavEnabled) {
      const obj = {
        source: null,
        IconComponent: PaperIcon.PaperIcon,
        onPress() {
          const current = ref.current;
          current.cancel();
          const ConversationsAnalytics = closure_0(fetchPage[10]).ConversationsAnalytics;
          const result = ConversationsAnalytics.trackTopicsUnitImpression({
            channelId: user.id,
            conversationIds: [],
            isFocusMode: false,
          });
          const result1 = closure_0(fetchPage[11]).openConversationNavigator({
            channelId: user.id,
            guildId: user.guild_id,
          });
        },
        accessibilityLabel: null,
      };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(util.t.u54FxB);
      tmp = obj;
    }
    return tmp;
  }, items10);
}
