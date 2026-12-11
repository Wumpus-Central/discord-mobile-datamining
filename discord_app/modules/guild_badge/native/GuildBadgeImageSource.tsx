// === Module 9382: GuildBadgeImageSource ===

// Module 9382 (GuildBadgeImageSource)
import shared from "shared" /* 5245 */;
import _modDef6707 from "module_6707" /* 6707 */;
import _modDef6708 from "module_6708" /* 6708 */;
import GuildTraits from "GuildTraits" /* 9376 */;
import BadgeCategory from "BadgeCategory" /* 9377 */;
import _modDef9383 from "module_9383" /* 9383 */;
import _modDef9384 from "module_9384" /* 9384 */;
import _modDef9385 from "module_9385" /* 9385 */;
import _modDef9386 from "module_9386" /* 9386 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9377).BadgeCategory.STAFF] = { imageSource: _modDef6707 };
let obj2 = { imageSource: _modDef6707 };
badgeVariants[fn(9377).BadgeCategory.PARTNERED] = { imageSource: _modDef6708 };
const obj3 = { imageSource: _modDef6708 };
badgeVariants[fn(9377).BadgeCategory.VERIFIED] = { imageSource: _modDef6707 };
const obj4 = { imageSource: _modDef6707 };
badgeVariants[fn(9377).BadgeCategory.COMMUNITY] = { imageSource: _modDef9383, imageSourceLight: _modDef9384, premiumImageSource: _modDef9385 };
const obj5 = { imageSource: _modDef9383, imageSourceLight: _modDef9384, premiumImageSource: _modDef9385 };
badgeVariants[fn(9377).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9386 };
const obj6 = { imageSource: _modDef9386 };
badgeVariants[fn(9377).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6707 };
badgeVariants[fn(9377).BadgeCategory.NONE] = {};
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