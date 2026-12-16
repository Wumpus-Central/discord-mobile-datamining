// === Module 9477: GuildBadgeImageSource ===

// Module 9477 (GuildBadgeImageSource)
import shared from "shared" /* 5317 */;
import _modDef6783 from "module_6783" /* 6783 */;
import _modDef6784 from "module_6784" /* 6784 */;
import GuildTraits from "GuildTraits" /* 9471 */;
import BadgeCategory from "BadgeCategory" /* 9472 */;
import _modDef9478 from "module_9478" /* 9478 */;
import _modDef9479 from "module_9479" /* 9479 */;
import _modDef9480 from "module_9480" /* 9480 */;
import _modDef9481 from "module_9481" /* 9481 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9472).BadgeCategory.STAFF] = { imageSource: _modDef6783 };
let obj2 = { imageSource: _modDef6783 };
badgeVariants[fn(9472).BadgeCategory.PARTNERED] = { imageSource: _modDef6784 };
const obj3 = { imageSource: _modDef6784 };
badgeVariants[fn(9472).BadgeCategory.VERIFIED] = { imageSource: _modDef6783 };
const obj4 = { imageSource: _modDef6783 };
badgeVariants[fn(9472).BadgeCategory.COMMUNITY] = { imageSource: _modDef9478, imageSourceLight: _modDef9479, premiumImageSource: _modDef9480 };
const obj5 = { imageSource: _modDef9478, imageSourceLight: _modDef9479, premiumImageSource: _modDef9480 };
badgeVariants[fn(9472).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9481 };
const obj6 = { imageSource: _modDef9481 };
badgeVariants[fn(9472).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6783 };
badgeVariants[fn(9472).BadgeCategory.NONE] = {};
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