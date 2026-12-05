// === Module 14513: openGuildTagCreateFlow ===

// Module 14513 (openGuildTagCreateFlow)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import Powerups from "Powerups" /* 8375 */;
import openGuildPowerupsModalDefault from "openGuildPowerupsModal" /* 13351 */;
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
    obj2.openLazy(asyncRequireImpl(14514, dependencyMap.paths), "GuildTagCreateGuildListBottomSheet", obj3);
    const tmp9 = asyncRequireImpl(14514, dependencyMap.paths);
  } else {
    const obj = { guildId: guilds[0].id, autoOpenPerkId: Powerups.GUILD_POWERUP_TAG_SKU_ID, analyticsLocation };
    openGuildPowerupsModalDefault(obj);
  }
};