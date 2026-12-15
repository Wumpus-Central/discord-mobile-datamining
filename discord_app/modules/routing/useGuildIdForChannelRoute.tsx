// discord_app/modules/routing/useGuildIdForChannelRoute.tsx
import initialize from "../../../discord_common/js/packages/flux/index.tsx";
import PseudoGuildRegistry from "../pseudo_guilds/PseudoGuildRegistry.tsx";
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
  const pseudoGuild = PseudoGuildRegistry.getPseudoGuild(SelectedGuildStore.getGuildId());
  if (null != pseudoGuild) {
    if (pseudoGuild.containsChannel(channel)) {
      let id = pseudoGuild.id;
    }
    return id;
  }
  id = channel.getGuildId();
}
