// === Module 9475: GuildBadgeImageSource ===

// Module 9475 (GuildBadgeImageSource)
import shared from "shared" /* 5306 */;
import _modDef6780 from "module_6780" /* 6780 */;
import _modDef6781 from "module_6781" /* 6781 */;
import GuildTraits from "GuildTraits" /* 9469 */;
import BadgeCategory from "BadgeCategory" /* 9470 */;
import _modDef9476 from "module_9476" /* 9476 */;
import _modDef9477 from "module_9477" /* 9477 */;
import _modDef9478 from "module_9478" /* 9478 */;
import _modDef9479 from "module_9479" /* 9479 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9470).BadgeCategory.STAFF] = { imageSource: _modDef6780 };
let obj2 = { imageSource: _modDef6780 };
badgeVariants[fn(9470).BadgeCategory.PARTNERED] = { imageSource: _modDef6781 };
const obj3 = { imageSource: _modDef6781 };
badgeVariants[fn(9470).BadgeCategory.VERIFIED] = { imageSource: _modDef6780 };
const obj4 = { imageSource: _modDef6780 };
badgeVariants[fn(9470).BadgeCategory.COMMUNITY] = { imageSource: _modDef9476, imageSourceLight: _modDef9477, premiumImageSource: _modDef9478 };
const obj5 = { imageSource: _modDef9476, imageSourceLight: _modDef9477, premiumImageSource: _modDef9478 };
badgeVariants[fn(9470).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9479 };
const obj6 = { imageSource: _modDef9479 };
badgeVariants[fn(9470).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6780 };
badgeVariants[fn(9470).BadgeCategory.NONE] = {};
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_badge/native/GuildBadgeImageSource.tsx");

export { badgeVariants };
export function resolveImageSource(premiumImageSource, guildTraits, arg2) {
  if (guildTraits.premium) {
    if (null != premiumImageSource.premiumImageSource) {
      let imageSource = premiumImageSource.premiumImageSource;
    }
    return imageSource;
  }
  if (obj.isThemeLight(arg2)) {
    if (null != premiumImageSource.imageSourceLight) {
      imageSource = premiumImageSource.imageSourceLight;
    }
  }
  imageSource = premiumImageSource.imageSource;
}
export function getGuildBadgeImageSource(guild, theme) {
  const obj = GuildTraits;
  const guildTraits = obj.getGuildTraits(guild);
  const obj2 = BadgeCategory;
  const tmp4 = obj[obj2.getBadgeCategory(obj2, guildTraits)];
  if (null == tmp4) {
    return null;
  } else {
    if (!guildTraits.premium) {
      if (tmpResult.isThemeLight(theme)) {
        if (null != tmp4.imageSourceLight) {
          let premiumImageSource = tmp4.imageSourceLight;
        }
      }
      premiumImageSource = tmp4.imageSource;
      tmpResult = shared;
    }
    premiumImageSource = tmp4.premiumImageSource;
  }
}