// === Module 9487: GuildBadgeImageSource ===

// Module 9487 (GuildBadgeImageSource)
import shared from "shared" /* 5322 */;
import _modDef6798 from "module_6798" /* 6798 */;
import _modDef6799 from "module_6799" /* 6799 */;
import GuildTraits from "GuildTraits" /* 9481 */;
import BadgeCategory from "BadgeCategory" /* 9482 */;
import _modDef9488 from "module_9488" /* 9488 */;
import _modDef9489 from "module_9489" /* 9489 */;
import _modDef9490 from "module_9490" /* 9490 */;
import _modDef9491 from "module_9491" /* 9491 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9482).BadgeCategory.STAFF] = { imageSource: _modDef6798 };
let obj2 = { imageSource: _modDef6798 };
badgeVariants[fn(9482).BadgeCategory.PARTNERED] = { imageSource: _modDef6799 };
const obj3 = { imageSource: _modDef6799 };
badgeVariants[fn(9482).BadgeCategory.VERIFIED] = { imageSource: _modDef6798 };
const obj4 = { imageSource: _modDef6798 };
badgeVariants[fn(9482).BadgeCategory.COMMUNITY] = { imageSource: _modDef9488, imageSourceLight: _modDef9489, premiumImageSource: _modDef9490 };
const obj5 = { imageSource: _modDef9488, imageSourceLight: _modDef9489, premiumImageSource: _modDef9490 };
badgeVariants[fn(9482).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9491 };
const obj6 = { imageSource: _modDef9491 };
badgeVariants[fn(9482).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6798 };
badgeVariants[fn(9482).BadgeCategory.NONE] = {};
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