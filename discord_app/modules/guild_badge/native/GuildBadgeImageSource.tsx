// === Module 9349: GuildBadgeImageSource ===

// Module 9349 (GuildBadgeImageSource)
import shared from "shared" /* 5225 */;
import _modDef6682 from "module_6682" /* 6682 */;
import _modDef6683 from "module_6683" /* 6683 */;
import GuildTraits from "GuildTraits" /* 9343 */;
import BadgeCategory from "BadgeCategory" /* 9344 */;
import _modDef9350 from "module_9350" /* 9350 */;
import _modDef9351 from "module_9351" /* 9351 */;
import _modDef9352 from "module_9352" /* 9352 */;
import _modDef9353 from "module_9353" /* 9353 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9344).BadgeCategory.STAFF] = { imageSource: _modDef6682 };
let obj2 = { imageSource: _modDef6682 };
badgeVariants[fn(9344).BadgeCategory.PARTNERED] = { imageSource: _modDef6683 };
const obj3 = { imageSource: _modDef6683 };
badgeVariants[fn(9344).BadgeCategory.VERIFIED] = { imageSource: _modDef6682 };
const obj4 = { imageSource: _modDef6682 };
badgeVariants[fn(9344).BadgeCategory.COMMUNITY] = { imageSource: _modDef9350, imageSourceLight: _modDef9351, premiumImageSource: _modDef9352 };
const obj5 = { imageSource: _modDef9350, imageSourceLight: _modDef9351, premiumImageSource: _modDef9352 };
badgeVariants[fn(9344).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9353 };
const obj6 = { imageSource: _modDef9353 };
badgeVariants[fn(9344).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6682 };
badgeVariants[fn(9344).BadgeCategory.NONE] = {};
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