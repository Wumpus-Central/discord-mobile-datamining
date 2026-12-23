// discord_app/modules/routing/getGuildTransitionRoute.tsx
import PseudoGuildLookup from "../pseudo_guilds/PseudoGuildLookup.tsx";
import ConjureUtils from "../conjure/shared/ConjureUtils.tsx";
import SlayerStorefrontUtils from "../slayer_storefront/SlayerStorefrontUtils.tsx";
import OnboardingHomeUtils from "../guild_onboarding_home/OnboardingHomeUtils.tsx";
import ConjureServerProjectRouteStore from "../conjure/server_workspace/ConjureServerProjectRouteStore.tsx";
import GuildOnboardingStore from "../guild_onboarding/GuildOnboardingStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildChannelStore from "../../stores/GuildChannelStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import PrivateChannelSortStore from "../../stores/views/PrivateChannelSortStore.tsx";

require = fn;
const Constants = fn(1071);
({ ME: closure_9, WATERWHEELS: closure_10 } = Constants);
const StaticChannelRoute = fn(5254).StaticChannelRoute;
const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
const size = fn(2);
const result = size.fileFinishedImporting("modules/routing/getGuildTransitionRoute.tsx");

export function getGuildTransitionRoute(id) {
  const pseudoGuild = PseudoGuildLookup.getPseudoGuild(id);
  let entryRoute;
  if (pseudoGuild != null) {
    const navigation = pseudoGuild.navigation;
    entryRoute = navigation.getEntryRoute();
  }
  if (null != entryRoute) {
    return entryRoute;
  } else if (id === refs) {
    return [null, null];
  } else {
    const channelId = SelectedChannelStore.getChannelId(id);
    const defaultChannel = GuildChannelStore.getDefaultChannel(id);
    id = undefined;
    if (defaultChannel != null) {
      id = defaultChannel.id;
    }
    if (id == null) {
      let tmp7;
      if (id === React6) {
        const privateChannelIds = PrivateChannelSortStore.getPrivateChannelIds();
        let first;
        if (privateChannelIds.length > 0) {
          first = privateChannelIds[0];
        }
        tmp7 = first;
      }
      id = tmp7;
    }
    if (channelId === StaticChannelRoute.GUILD_ONBOARDING) {
      if (!GuildOnboardingStore.shouldShowOnboarding(id)) {
        items = [id, null];
        return items;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_HOME) {
      if (!tmpResult.canSeeOnboardingHome(id)) {
        const items1 = [id, null];
        return items1;
      }
      tmpResult = OnboardingHomeUtils;
    }
    if (channelId === StaticChannelRoute.GUILD_SPACE) {
      const items2 = [,];
      if (tmpResult6.canUseGuildSpace(GuildStore.getGuild(id), "getChannelIdForGuildTransition")) {
        items2[0] = channelId;
        items2[1] = null;
        let tmp21 = items2;
      } else {
        items2[0] = id;
        items2[1] = null;
        tmp21 = items2;
      }
      return tmp21;
    } else {
      if (channelId === StaticChannelRoute.GAME_SHOP) {
        if (tmpResult7.canSeeGameShop(id)) {
          const items3 = [channelId, null];
          return items3;
        }
        tmpResult7 = SlayerStorefrontUtils;
      }
      if (channelId !== StaticChannelRoute.CONJURE) {
        if (channelId !== StaticChannelRoute.CONJURE_PROJECT) {
          const channel = ChannelStore.getChannel(channelId);
          if (null != channel) {
            if (!channel.isGuildVocal()) {
              if (tmpResult8.isPseudoGuildViewId(id)) {
                const pseudoGuild1 = PseudoGuildLookup.getPseudoGuild(id);
                if (pseudoGuild1 != null) {
                  const channels = pseudoGuild1.channels;
                  channels.containsChannel(channel);
                }
                const tmpResult9 = PseudoGuildLookup;
              }
              let items4 = [channelId, null];
              tmpResult8 = PseudoGuildLookup;
            }
            return items4;
          }
          const items5 = [id, null];
          items4 = items5;
        }
      }
      const guild = GuildStore.getGuild(id);
      let canAccessConjureResult = null != guild;
      if (canAccessConjureResult) {
        canAccessConjureResult = ConjureUtils.canAccessConjure(guild, "getChannelIdForGuildTransition");
        const tmpResult10 = ConjureUtils;
      }
      if (canAccessConjureResult) {
        let returnProjectId = null;
        if (channelId === StaticChannelRoute.CONJURE_PROJECT) {
          returnProjectId = ConjureServerProjectRouteStore.getReturnProjectId(id);
        }
        if (null != returnProjectId) {
          const items6 = [StaticChannelRoute.CONJURE_PROJECT, returnProjectId];
          let items7 = items6;
        } else {
          items7 = [CONJURE_PROJECT, null];
        }
        return items7;
      } else {
        const items8 = [id, null];
        return items8;
      }
    }
  }
}
