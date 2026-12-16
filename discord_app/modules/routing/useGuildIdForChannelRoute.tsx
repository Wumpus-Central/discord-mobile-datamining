// === Module 5872: useGuildIdForChannelRoute ===

// Module 5872 (useGuildIdForChannelRoute)
import initialize from "initialize" /* 504 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5182 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5342 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/routing/useGuildIdForChannelRoute.tsx");

export default function useGuildIdForChannelRoute(getGuildId) {
  items = [SelectedGuildStore];
  let stateFromStores = initialize.useStateFromStores(items, () => guildId.getGuildId());
  if (null == stateFromStores) {
    stateFromStores = getGuildId.getGuildId();
  }
  return stateFromStores;
};
export function getGuildIdForGenericRedirect(channel) {
  const pseudoGuild = PseudoGuildLookup.getPseudoGuild(SelectedGuildStore.getGuildId());
  if (null != pseudoGuild) {
    const channels = pseudoGuild.channels;
    if (channels.containsChannel(channel)) {
      let id = pseudoGuild.identity.id;
    }
    return id;
  }
  id = channel.getGuildId();
}