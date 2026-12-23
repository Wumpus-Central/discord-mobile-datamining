// === Module 9589: GuildBadgeImageSource ===

// Module 9589 (GuildBadgeImageSource)
import shared from "shared" /* 5403 */;
import _modDef6876 from "module_6876" /* 6876 */;
import _modDef6877 from "module_6877" /* 6877 */;
import GuildTraits from "GuildTraits" /* 9583 */;
import BadgeCategory from "BadgeCategory" /* 9584 */;
import _modDef9590 from "module_9590" /* 9590 */;
import _modDef9591 from "module_9591" /* 9591 */;
import _modDef9592 from "module_9592" /* 9592 */;
import _modDef9593 from "module_9593" /* 9593 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9584).BadgeCategory.STAFF] = { imageSource: _modDef6876 };
let obj2 = { imageSource: _modDef6876 };
badgeVariants[fn(9584).BadgeCategory.PARTNERED] = { imageSource: _modDef6877 };
const obj3 = { imageSource: _modDef6877 };
badgeVariants[fn(9584).BadgeCategory.VERIFIED] = { imageSource: _modDef6876 };
const obj4 = { imageSource: _modDef6876 };
badgeVariants[fn(9584).BadgeCategory.COMMUNITY] = { imageSource: _modDef9590, imageSourceLight: _modDef9591, premiumImageSource: _modDef9592 };
const obj5 = { imageSource: _modDef9590, imageSourceLight: _modDef9591, premiumImageSource: _modDef9592 };
badgeVariants[fn(9584).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9593 };
const obj6 = { imageSource: _modDef9593 };
badgeVariants[fn(9584).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6876 };
badgeVariants[fn(9584).BadgeCategory.NONE] = {};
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