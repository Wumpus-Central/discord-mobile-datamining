// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6798 from "../../../../_runtime/metro/06798__.js";
import _modDef6799 from "../../../../_runtime/metro/06799__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9488 from "../../../../_runtime/metro/09488__.js";
import _modDef9489 from "../../../../_runtime/metro/09489__.js";
import _modDef9490 from "../../../../_runtime/metro/09490__.js";
import _modDef9491 from "../../../../_runtime/metro/09491__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9482).BadgeCategory.STAFF] = { imageSource: _modDef6798 };
let obj2 = { imageSource: _modDef6798 };
badgeVariants[fn(9482).BadgeCategory.PARTNERED] = { imageSource: _modDef6799 };
const obj3 = { imageSource: _modDef6799 };
badgeVariants[fn(9482).BadgeCategory.VERIFIED] = { imageSource: _modDef6798 };
const obj4 = { imageSource: _modDef6798 };
badgeVariants[fn(9482).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9488,
  imageSourceLight: _modDef9489,
  premiumImageSource: _modDef9490,
};
const obj5 = { imageSource: _modDef9488, imageSourceLight: _modDef9489, premiumImageSource: _modDef9490 };
badgeVariants[fn(9482).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9491 };
const obj6 = { imageSource: _modDef9491 };
badgeVariants[fn(9482).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6798 };
badgeVariants[fn(9482).BadgeCategory.NONE] = {};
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
