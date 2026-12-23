// === Module 12161: useInappropriateConversationWarningsForChannel ===

// Module 12161 (useInappropriateConversationWarningsForChannel)
import ChannelSafetyWarningsStore from "ChannelSafetyWarningsStore" /* 10879 */;

const require = globalThis.__r;

const require = fn;
const SafetyWarningTypes = fn(10879).SafetyWarningTypes;
const size = fn(2);
const result = size.fileFinishedImporting("modules/self_mod/inappropriate_conversation/hooks/useInappropriateConversationWarningsForChannel.tsx");

export function useInappropriateConversationWarningsForChannel(channelId) {
  _require = channelId;
  items = [ChannelSafetyWarningsStore];
  const items1 = [channelId];
  const stateFromStores = require("initialize").useStateFromStores(items, () => ChannelSafetyWarningsStore.getChannelSafetyWarnings(closure_0), items1);
  return stateFromStores.filter((type) => type.type === SafetyWarningTypes.INAPPROPRIATE_CONVERSATION_TIER_1 || type.type === tmp.INAPPROPRIATE_CONVERSATION_TIER_2);
}