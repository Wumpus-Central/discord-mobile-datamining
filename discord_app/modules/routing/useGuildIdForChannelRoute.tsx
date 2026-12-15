// === Module 5867: useGuildIdForChannelRoute ===

// Module 5867 (useGuildIdForChannelRoute)
import initialize from "initialize" /* 504 */;
import PseudoGuildRegistry from "PseudoGuildRegistry" /* 5175 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5339 */;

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
  const pseudoGuild = PseudoGuildRegistry.getPseudoGuild(SelectedGuildStore.getGuildId());
  if (null != pseudoGuild) {
    if (pseudoGuild.containsChannel(channel)) {
      let id = pseudoGuild.id;
    }
    return id;
  }
  id = channel.getGuildId();
}