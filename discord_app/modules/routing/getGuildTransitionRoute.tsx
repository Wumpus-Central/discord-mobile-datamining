// === Module 5487: getGuildTransitionRoute ===

// Module 5487 (getGuildTransitionRoute)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5182 */;
import ConjureUtils from "ConjureUtils" /* 7807 */;
import SlayerStorefrontUtils from "SlayerStorefrontUtils" /* 7821 */;
import OnboardingHomeUtils from "OnboardingHomeUtils" /* 7834 */;
import ConjureServerProjectRouteStore from "ConjureServerProjectRouteStore" /* 5488 */;
import GuildOnboardingStore from "GuildOnboardingStore" /* 5494 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import GuildChannelStore from "GuildChannelStore" /* 5241 */;
import GuildStore from "GuildStore" /* 5174 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import PrivateChannelSortStore from "PrivateChannelSortStore" /* 5495 */;

require = fn;
const Constants = fn(1071);
({ ME: closure_9, WATERWHEELS: closure_10 } = Constants);
const StaticChannelRoute = fn(5168).StaticChannelRoute;
const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
const size = fn(2);
const result = size.fileFinishedImporting("modules/routing/getGuildTransitionRoute.tsx");

export function getGuildTransitionRoute(id) {
  if (id === refs) {
    return [null, null];
  } else {
    const channelId = SelectedChannelStore.getChannelId(id);
    const defaultChannel = GuildChannelStore.getDefaultChannel(id);
    id = undefined;
    if (defaultChannel != null) {
      id = defaultChannel.id;
    }
    if (id == null) {
      let tmp3;
      if (id === React6) {
        const privateChannelIds = PrivateChannelSortStore.getPrivateChannelIds();
        let first;
        if (privateChannelIds.length > 0) {
          first = privateChannelIds[0];
        }
        tmp3 = first;
      }
      id = tmp3;
    }
    if (channelId === StaticChannelRoute.GUILD_ONBOARDING) {
      if (!GuildOnboardingStore.shouldShowOnboarding(id)) {
        items = [id, null];
        return items;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_HOME) {
      if (!obj.canSeeOnboardingHome(id)) {
        const items1 = [id, null];
        return items1;
      }
      obj = OnboardingHomeUtils;
    }
    if (channelId === StaticChannelRoute.GUILD_SPACE) {
      const items2 = [, ];
      if (obj5.canUseGuildSpace(GuildStore.getGuild(id), "getChannelIdForGuildTransition")) {
        items2[0] = channelId;
        items2[1] = null;
        let tmp26 = items2;
      } else {
        items2[0] = id;
        items2[1] = null;
        tmp26 = items2;
      }
      return tmp26;
    } else {
      if (channelId === StaticChannelRoute.GAME_SHOP) {
        if (obj2.canSeeGameShop(id)) {
          const items3 = [channelId, null];
          return items3;
        }
        obj2 = SlayerStorefrontUtils;
      }
      if (channelId !== StaticChannelRoute.CONJURE) {
        if (channelId !== StaticChannelRoute.CONJURE_PROJECT) {
          const channel = ChannelStore.getChannel(channelId);
          if (null != channel) {
            if (!channel.isGuildVocal()) {
              const pseudoGuild = PseudoGuildLookup.getPseudoGuild(id);
              if (null != pseudoGuild) {
                const channels = pseudoGuild.channels;
                if (!channels.containsChannel(channel)) {
                  let items4 = [id, null];
                }
                return items4;
              }
              const items5 = [channelId, null];
              items4 = items5;
            }
          }
          const items6 = [id, null];
          return items6;
        }
      }
      const guild = GuildStore.getGuild(id);
      let canAccessConjureResult = null != guild;
      if (canAccessConjureResult) {
        canAccessConjureResult = ConjureUtils.canAccessConjure(guild, "getChannelIdForGuildTransition");
      }
      if (canAccessConjureResult) {
        let returnProjectId = null;
        if (channelId === StaticChannelRoute.CONJURE_PROJECT) {
          returnProjectId = ConjureServerProjectRouteStore.getReturnProjectId(id);
        }
        if (null != returnProjectId) {
          const items7 = [StaticChannelRoute.CONJURE_PROJECT, returnProjectId];
          let items8 = items7;
        } else {
          items8 = [CONJURE_PROJECT, null];
        }
        return items8;
      } else {
        const items9 = [id, null];
        return items9;
      }
    }
  }
}