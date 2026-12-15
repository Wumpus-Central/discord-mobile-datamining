// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6777 from "../../../../_runtime/metro/06777__.js";
import _modDef6778 from "../../../../_runtime/metro/06778__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9470 from "../../../../_runtime/metro/09470__.js";
import _modDef9471 from "../../../../_runtime/metro/09471__.js";
import _modDef9472 from "../../../../_runtime/metro/09472__.js";
import _modDef9473 from "../../../../_runtime/metro/09473__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9464).BadgeCategory.STAFF] = { imageSource: _modDef6777 };
let obj2 = { imageSource: _modDef6777 };
badgeVariants[fn(9464).BadgeCategory.PARTNERED] = { imageSource: _modDef6778 };
const obj3 = { imageSource: _modDef6778 };
badgeVariants[fn(9464).BadgeCategory.VERIFIED] = { imageSource: _modDef6777 };
const obj4 = { imageSource: _modDef6777 };
badgeVariants[fn(9464).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9470,
  imageSourceLight: _modDef9471,
  premiumImageSource: _modDef9472,
};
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
