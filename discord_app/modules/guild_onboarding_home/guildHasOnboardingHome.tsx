// discord_app/modules/guild_onboarding_home/guildHasOnboardingHome.tsx
import PseudoGuildRegistry from "../pseudo_guilds/PseudoGuildRegistry.tsx";
import Constants from "../../Constants.tsx";
import size from "../../../_runtime/metro/00002__.js";

({ GuildFeatures: c2, ME: c3 } = Constants);
const result = size.fileFinishedImporting("modules/guild_onboarding_home/guildHasOnboardingHome.tsx");

export default function guildHasOnboardingHome(id) {
  let isPseudoGuildViewIdResult = null == id;
  if (!isPseudoGuildViewIdResult) {
    isPseudoGuildViewIdResult = id.id === React3;
  }
  if (!isPseudoGuildViewIdResult) {
    isPseudoGuildViewIdResult = PseudoGuildRegistry.isPseudoGuildViewId(id.id);
  }
  if (!isPseudoGuildViewIdResult) {
    const features = id.features;
    isPseudoGuildViewIdResult = !features.has(constants.COMMUNITY);
  }
  if (!isPseudoGuildViewIdResult) {
    const features2 = id.features;
    isPseudoGuildViewIdResult = !features2.has(constants.GUILD_SERVER_GUIDE);
  }
  if (!isPseudoGuildViewIdResult) {
    const features3 = id.features;
    isPseudoGuildViewIdResult = !features3.has(constants.GUILD_ONBOARDING);
  }
  return !isPseudoGuildViewIdResult;
}
