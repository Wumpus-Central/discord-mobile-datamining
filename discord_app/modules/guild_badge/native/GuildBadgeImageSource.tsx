// === Module 9469: GuildBadgeImageSource ===

// Module 9469 (GuildBadgeImageSource)
import shared from "shared" /* 5314 */;
import _modDef6777 from "module_6777" /* 6777 */;
import _modDef6778 from "module_6778" /* 6778 */;
import GuildTraits from "GuildTraits" /* 9463 */;
import BadgeCategory from "BadgeCategory" /* 9464 */;
import _modDef9470 from "module_9470" /* 9470 */;
import _modDef9471 from "module_9471" /* 9471 */;
import _modDef9472 from "module_9472" /* 9472 */;
import _modDef9473 from "module_9473" /* 9473 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9464).BadgeCategory.STAFF] = { imageSource: _modDef6777 };
let obj2 = { imageSource: _modDef6777 };
badgeVariants[fn(9464).BadgeCategory.PARTNERED] = { imageSource: _modDef6778 };
const obj3 = { imageSource: _modDef6778 };
badgeVariants[fn(9464).BadgeCategory.VERIFIED] = { imageSource: _modDef6777 };
const obj4 = { imageSource: _modDef6777 };
badgeVariants[fn(9464).BadgeCategory.COMMUNITY] = { imageSource: _modDef9470, imageSourceLight: _modDef9471, premiumImageSource: _modDef9472 };
const obj5 = { imageSource: _modDef9470, imageSourceLight: _modDef9471, premiumImageSource: _modDef9472 };
badgeVariants[fn(9464).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9473 };
const obj6 = { imageSource: _modDef9473 };
badgeVariants[fn(9464).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6777 };
badgeVariants[fn(9464).BadgeCategory.NONE] = {};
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