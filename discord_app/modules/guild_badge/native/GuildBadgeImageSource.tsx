// === Module 9322: GuildBadgeImageSource ===

// Module 9322 (GuildBadgeImageSource)
import shared from "shared" /* 5193 */;
import _modDef6656 from "module_6656" /* 6656 */;
import _modDef6657 from "module_6657" /* 6657 */;
import GuildTraits from "GuildTraits" /* 9316 */;
import BadgeCategory from "BadgeCategory" /* 9317 */;
import _modDef9323 from "module_9323" /* 9323 */;
import _modDef9324 from "module_9324" /* 9324 */;
import _modDef9325 from "module_9325" /* 9325 */;
import _modDef9326 from "module_9326" /* 9326 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9317).BadgeCategory.STAFF] = { imageSource: _modDef6656 };
let obj2 = { imageSource: _modDef6656 };
badgeVariants[fn(9317).BadgeCategory.PARTNERED] = { imageSource: _modDef6657 };
const obj3 = { imageSource: _modDef6657 };
badgeVariants[fn(9317).BadgeCategory.VERIFIED] = { imageSource: _modDef6656 };
const obj4 = { imageSource: _modDef6656 };
badgeVariants[fn(9317).BadgeCategory.COMMUNITY] = { imageSource: _modDef9323, imageSourceLight: _modDef9324, premiumImageSource: _modDef9325 };
const obj5 = { imageSource: _modDef9323, imageSourceLight: _modDef9324, premiumImageSource: _modDef9325 };
badgeVariants[fn(9317).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9326 };
const obj6 = { imageSource: _modDef9326 };
badgeVariants[fn(9317).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6656 };
badgeVariants[fn(9317).BadgeCategory.NONE] = {};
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