// === Module 9594: GuildBadgeImageSource ===

// Module 9594 (GuildBadgeImageSource)
import shared from "shared" /* 5405 */;
import _modDef6878 from "module_6878" /* 6878 */;
import _modDef6879 from "module_6879" /* 6879 */;
import GuildTraits from "GuildTraits" /* 9588 */;
import BadgeCategory from "BadgeCategory" /* 9589 */;
import _modDef9595 from "module_9595" /* 9595 */;
import _modDef9596 from "module_9596" /* 9596 */;
import _modDef9597 from "module_9597" /* 9597 */;
import _modDef9598 from "module_9598" /* 9598 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9589).BadgeCategory.STAFF] = { imageSource: _modDef6878 };
let obj2 = { imageSource: _modDef6878 };
badgeVariants[fn(9589).BadgeCategory.PARTNERED] = { imageSource: _modDef6879 };
const obj3 = { imageSource: _modDef6879 };
badgeVariants[fn(9589).BadgeCategory.VERIFIED] = { imageSource: _modDef6878 };
const obj4 = { imageSource: _modDef6878 };
badgeVariants[fn(9589).BadgeCategory.COMMUNITY] = { imageSource: _modDef9595, imageSourceLight: _modDef9596, premiumImageSource: _modDef9597 };
const obj5 = { imageSource: _modDef9595, imageSourceLight: _modDef9596, premiumImageSource: _modDef9597 };
badgeVariants[fn(9589).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9598 };
const obj6 = { imageSource: _modDef9598 };
badgeVariants[fn(9589).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6878 };
badgeVariants[fn(9589).BadgeCategory.NONE] = {};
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