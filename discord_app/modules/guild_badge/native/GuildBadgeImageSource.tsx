// === Module 9282: GuildBadgeImageSource ===

// Module 9282 (GuildBadgeImageSource)
import shared from "shared" /* 5158 */;
import _modDef6614 from "module_6614" /* 6614 */;
import _modDef6615 from "module_6615" /* 6615 */;
import GuildTraits from "GuildTraits" /* 9276 */;
import BadgeCategory from "BadgeCategory" /* 9277 */;
import _modDef9283 from "module_9283" /* 9283 */;
import _modDef9284 from "module_9284" /* 9284 */;
import _modDef9285 from "module_9285" /* 9285 */;
import _modDef9286 from "module_9286" /* 9286 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9277).BadgeCategory.STAFF] = { imageSource: _modDef6614 };
let obj2 = { imageSource: _modDef6614 };
badgeVariants[fn(9277).BadgeCategory.PARTNERED] = { imageSource: _modDef6615 };
const obj3 = { imageSource: _modDef6615 };
badgeVariants[fn(9277).BadgeCategory.VERIFIED] = { imageSource: _modDef6614 };
const obj4 = { imageSource: _modDef6614 };
badgeVariants[fn(9277).BadgeCategory.COMMUNITY] = { imageSource: _modDef9283, imageSourceLight: _modDef9284, premiumImageSource: _modDef9285 };
const obj5 = { imageSource: _modDef9283, imageSourceLight: _modDef9284, premiumImageSource: _modDef9285 };
badgeVariants[fn(9277).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9286 };
const obj6 = { imageSource: _modDef9286 };
badgeVariants[fn(9277).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6614 };
badgeVariants[fn(9277).BadgeCategory.NONE] = {};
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