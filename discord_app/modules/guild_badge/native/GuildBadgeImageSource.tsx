// === Module 9398: GuildBadgeImageSource ===

// Module 9398 (GuildBadgeImageSource)
import shared from "shared" /* 5251 */;
import _modDef6713 from "module_6713" /* 6713 */;
import _modDef6714 from "module_6714" /* 6714 */;
import GuildTraits from "GuildTraits" /* 9392 */;
import BadgeCategory from "BadgeCategory" /* 9393 */;
import _modDef9399 from "module_9399" /* 9399 */;
import _modDef9400 from "module_9400" /* 9400 */;
import _modDef9401 from "module_9401" /* 9401 */;
import _modDef9402 from "module_9402" /* 9402 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9393).BadgeCategory.STAFF] = { imageSource: _modDef6713 };
let obj2 = { imageSource: _modDef6713 };
badgeVariants[fn(9393).BadgeCategory.PARTNERED] = { imageSource: _modDef6714 };
const obj3 = { imageSource: _modDef6714 };
badgeVariants[fn(9393).BadgeCategory.VERIFIED] = { imageSource: _modDef6713 };
const obj4 = { imageSource: _modDef6713 };
badgeVariants[fn(9393).BadgeCategory.COMMUNITY] = { imageSource: _modDef9399, imageSourceLight: _modDef9400, premiumImageSource: _modDef9401 };
const obj5 = { imageSource: _modDef9399, imageSourceLight: _modDef9400, premiumImageSource: _modDef9401 };
badgeVariants[fn(9393).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9402 };
const obj6 = { imageSource: _modDef9402 };
badgeVariants[fn(9393).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6713 };
badgeVariants[fn(9393).BadgeCategory.NONE] = {};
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