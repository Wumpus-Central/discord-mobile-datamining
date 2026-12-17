// === Module 5887: useGuildIdForChannelRoute ===

// Module 5887 (useGuildIdForChannelRoute)
import initialize from "initialize" /* 504 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5187 */;
import FavoritesUtils from "FavoritesUtils" /* 5525 */;
import OpenInFavoritesGuildExperimentDefault from "OpenInFavoritesGuildExperiment" /* 5888 */;
import FavoriteStore from "FavoriteStore" /* 5523 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5347 */;

require = fn;
const FAVORITES = fn(1071).FAVORITES;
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
export function shouldOpenInFavoritesGuild(channel2, QuickSwitcher) {
  const guildId = SelectedGuildStore.getGuildId();
  const isFavoritesGuildIdResult = FavoritesUtils.isFavoritesGuildId(guildId);
  let tmp4 = !isFavoritesGuildIdResult;
  if (!isFavoritesGuildIdResult) {
    tmp4 = channel2.getGuildId() !== guildId;
  }
  if (tmp4) {
    const favoriteGuildEnabled = FavoriteStore.favoriteGuildEnabled;
    let tmp5 = !favoriteGuildEnabled;
    if (favoriteGuildEnabled) {
      tmp5 = !FavoriteStore.isChannelOrParentFavorited(channel2);
    }
    let openInFavoritesGuild = !tmp5;
    if (!tmp5) {
      const obj4 = { location: QuickSwitcher };
      openInFavoritesGuild = OpenInFavoritesGuildExperimentDefault.getConfig(obj4).openInFavoritesGuild;
    }
    tmp4 = openInFavoritesGuild;
  }
  return tmp4;
}
export function getGuildIdForDirectNavigation(channel, transitionToChannelFromDirectNavigation) {
  const guildId = SelectedGuildStore.getGuildId();
  const isFavoritesGuildIdResult = FavoritesUtils.isFavoritesGuildId(guildId);
  let tmp5 = !isFavoritesGuildIdResult;
  if (!isFavoritesGuildIdResult) {
    tmp5 = channel.getGuildId() !== guildId;
  }
  if (tmp5) {
    const favoriteGuildEnabled = FavoriteStore.favoriteGuildEnabled;
    let tmp6 = !favoriteGuildEnabled;
    if (favoriteGuildEnabled) {
      tmp6 = !FavoriteStore.isChannelOrParentFavorited(channel);
    }
    let openInFavoritesGuild = !tmp6;
    if (!tmp6) {
      const obj5 = { location: transitionToChannelFromDirectNavigation };
      openInFavoritesGuild = OpenInFavoritesGuildExperimentDefault.getConfig(obj5).openInFavoritesGuild;
    }
    tmp5 = openInFavoritesGuild;
  }
  if (tmp5) {
    let id = FAVORITES;
  } else {
    const pseudoGuild = PseudoGuildLookup.getPseudoGuild(SelectedGuildStore.getGuildId());
    if (null != pseudoGuild) {
      const channels = pseudoGuild.channels;
      if (channels.containsChannel(channel)) {
        id = pseudoGuild.identity.id;
      }
    }
    id = channel.getGuildId();
    const tmp2Result = PseudoGuildLookup;
  }
  return id;
}