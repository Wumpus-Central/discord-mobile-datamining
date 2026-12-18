// === Module 9503: GuildBadgeImageSource ===

// Module 9503 (GuildBadgeImageSource)
import shared from "shared" /* 5334 */;
import _modDef6808 from "module_6808" /* 6808 */;
import _modDef6809 from "module_6809" /* 6809 */;
import GuildTraits from "GuildTraits" /* 9497 */;
import BadgeCategory from "BadgeCategory" /* 9498 */;
import _modDef9504 from "module_9504" /* 9504 */;
import _modDef9505 from "module_9505" /* 9505 */;
import _modDef9506 from "module_9506" /* 9506 */;
import _modDef9507 from "module_9507" /* 9507 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9498).BadgeCategory.STAFF] = { imageSource: _modDef6808 };
let obj2 = { imageSource: _modDef6808 };
badgeVariants[fn(9498).BadgeCategory.PARTNERED] = { imageSource: _modDef6809 };
const obj3 = { imageSource: _modDef6809 };
badgeVariants[fn(9498).BadgeCategory.VERIFIED] = { imageSource: _modDef6808 };
const obj4 = { imageSource: _modDef6808 };
badgeVariants[fn(9498).BadgeCategory.COMMUNITY] = { imageSource: _modDef9504, imageSourceLight: _modDef9505, premiumImageSource: _modDef9506 };
const obj5 = { imageSource: _modDef9504, imageSourceLight: _modDef9505, premiumImageSource: _modDef9506 };
badgeVariants[fn(9498).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9507 };
const obj6 = { imageSource: _modDef9507 };
badgeVariants[fn(9498).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6808 };
badgeVariants[fn(9498).BadgeCategory.NONE] = {};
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