// discord_app/modules/routing/useGuildIdForChannelRoute.tsx
import initialize from "../../../discord_common/js/packages/flux/index.tsx";
import PseudoGuildLookup from "../pseudo_guilds/PseudoGuildLookup.tsx";
import SelectedGuildStore from "../../stores/SelectedGuildStore.tsx";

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
}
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
