// === Module 15076: openGuildTagCreateFlow ===

// Module 15076 (openGuildTagCreateFlow)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import Powerups from "Powerups" /* 8619 */;
import openGuildPowerupsModalDefault from "openGuildPowerupsModal" /* 13927 */;
import size from "module_2" /* 2 */;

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
    obj2.openLazy(asyncRequireImpl(15077, dependencyMap.paths), "GuildTagCreateGuildListBottomSheet", obj3);
    const tmp9 = asyncRequireImpl(15077, dependencyMap.paths);
  } else {
    const obj = { guildId: guilds[0].id, autoOpenPerkId: Powerups.GUILD_POWERUP_TAG_SKU_ID, analyticsLocation };
    openGuildPowerupsModalDefault(obj);
  }
};