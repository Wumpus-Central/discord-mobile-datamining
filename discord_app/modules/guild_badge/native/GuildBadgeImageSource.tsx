// === Module 9393: GuildBadgeImageSource ===

// Module 9393 (GuildBadgeImageSource)
import shared from "shared" /* 5249 */;
import _modDef6712 from "module_6712" /* 6712 */;
import _modDef6713 from "module_6713" /* 6713 */;
import GuildTraits from "GuildTraits" /* 9387 */;
import BadgeCategory from "BadgeCategory" /* 9388 */;
import _modDef9394 from "module_9394" /* 9394 */;
import _modDef9395 from "module_9395" /* 9395 */;
import _modDef9396 from "module_9396" /* 9396 */;
import _modDef9397 from "module_9397" /* 9397 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9388).BadgeCategory.STAFF] = { imageSource: _modDef6712 };
let obj2 = { imageSource: _modDef6712 };
badgeVariants[fn(9388).BadgeCategory.PARTNERED] = { imageSource: _modDef6713 };
const obj3 = { imageSource: _modDef6713 };
badgeVariants[fn(9388).BadgeCategory.VERIFIED] = { imageSource: _modDef6712 };
const obj4 = { imageSource: _modDef6712 };
badgeVariants[fn(9388).BadgeCategory.COMMUNITY] = { imageSource: _modDef9394, imageSourceLight: _modDef9395, premiumImageSource: _modDef9396 };
const obj5 = { imageSource: _modDef9394, imageSourceLight: _modDef9395, premiumImageSource: _modDef9396 };
badgeVariants[fn(9388).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9397 };
const obj6 = { imageSource: _modDef9397 };
badgeVariants[fn(9388).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6712 };
badgeVariants[fn(9388).BadgeCategory.NONE] = {};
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