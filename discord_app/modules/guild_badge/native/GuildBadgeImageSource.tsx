// === Module 9285: GuildBadgeImageSource ===

// Module 9285 (GuildBadgeImageSource)
import shared from "shared" /* 5161 */;
import _modDef6616 from "module_6616" /* 6616 */;
import _modDef6617 from "module_6617" /* 6617 */;
import GuildTraits from "GuildTraits" /* 9279 */;
import BadgeCategory from "BadgeCategory" /* 9280 */;
import _modDef9286 from "module_9286" /* 9286 */;
import _modDef9287 from "module_9287" /* 9287 */;
import _modDef9288 from "module_9288" /* 9288 */;
import _modDef9289 from "module_9289" /* 9289 */;

require = fn;
const badgeVariants = {};
badgeVariants[fn(9280).BadgeCategory.STAFF] = { imageSource: _modDef6616 };
let obj2 = { imageSource: _modDef6616 };
badgeVariants[fn(9280).BadgeCategory.PARTNERED] = { imageSource: _modDef6617 };
const obj3 = { imageSource: _modDef6617 };
badgeVariants[fn(9280).BadgeCategory.VERIFIED] = { imageSource: _modDef6616 };
const obj4 = { imageSource: _modDef6616 };
badgeVariants[fn(9280).BadgeCategory.COMMUNITY] = { imageSource: _modDef9286, imageSourceLight: _modDef9287, premiumImageSource: _modDef9288 };
const obj5 = { imageSource: _modDef9286, imageSourceLight: _modDef9287, premiumImageSource: _modDef9288 };
badgeVariants[fn(9280).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9289 };
const obj6 = { imageSource: _modDef9289 };
badgeVariants[fn(9280).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6616 };
badgeVariants[fn(9280).BadgeCategory.NONE] = {};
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