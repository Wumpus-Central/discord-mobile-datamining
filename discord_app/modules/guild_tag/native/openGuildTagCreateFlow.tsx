// discord_app/modules/guild_tag/native/openGuildTagCreateFlow.tsx
import discord_common_AnalyticsUtils from "../../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import Powerups from "../../../../discord_common/js/shared/shared-constants/Powerups.tsx";
import openGuildPowerupsModalDefault from "../../premium/powerups/native/utils/openGuildPowerupsModal.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/guild_tag/native/openGuildTagCreateFlow.tsx");

export default function openGuildTagCreateFlow(guilds, analyticsLocation) {
  if (1 !== guilds.length) {
    const obj3 = { guilds, analyticsLocation, impressionName: null, impressionProperties: null };
    const obj2 = ActionSheetActionCreatorsDefault;
    obj3.impressionName = discord_common_AnalyticsUtils.ImpressionNames.GUILD_TAG_CREATE_GUILD_SELECT;
    const obj4 = { guild_count: guilds.length, location_stack: null };
    items = [analyticsLocation];
    obj4.location_stack = items;
    obj3.impressionProperties = obj4;
    obj2.openLazy(asyncRequireImpl(14653, dependencyMap.paths), "GuildTagCreateGuildListBottomSheet", obj3);
    const tmp9 = asyncRequireImpl(14653, dependencyMap.paths);
  } else {
    const obj = { guildId: guilds[0].id, autoOpenPerkId: Powerups.GUILD_POWERUP_TAG_SKU_ID, analyticsLocation };
    openGuildPowerupsModalDefault(obj);
  }
}
