// === Module 9475: GuildBadgeImageSource ===

// Module 9475 (GuildBadgeImageSource)
import shared from "shared" /* 5317 */;
import _modDef6783 from "module_6783" /* 6783 */;
import _modDef6784 from "module_6784" /* 6784 */;
import GuildTraits from "GuildTraits" /* 9469 */;
import BadgeCategory from "BadgeCategory" /* 9470 */;
import _modDef9476 from "module_9476" /* 9476 */;
import _modDef9477 from "module_9477" /* 9477 */;
import _modDef9478 from "module_9478" /* 9478 */;
import _modDef9479 from "module_9479" /* 9479 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9470).BadgeCategory.STAFF] = { imageSource: _modDef6783 };
let obj2 = { imageSource: _modDef6783 };
badgeVariants[fn(9470).BadgeCategory.PARTNERED] = { imageSource: _modDef6784 };
const obj3 = { imageSource: _modDef6784 };
badgeVariants[fn(9470).BadgeCategory.VERIFIED] = { imageSource: _modDef6783 };
const obj4 = { imageSource: _modDef6783 };
badgeVariants[fn(9470).BadgeCategory.COMMUNITY] = { imageSource: _modDef9476, imageSourceLight: _modDef9477, premiumImageSource: _modDef9478 };
const obj5 = { imageSource: _modDef9476, imageSourceLight: _modDef9477, premiumImageSource: _modDef9478 };
badgeVariants[fn(9470).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9479 };
const obj6 = { imageSource: _modDef9479 };
badgeVariants[fn(9470).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6783 };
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