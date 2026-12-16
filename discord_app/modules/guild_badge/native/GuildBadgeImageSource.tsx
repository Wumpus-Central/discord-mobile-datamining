// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6783 from "../../../../_runtime/metro/06783__.js";
import _modDef6784 from "../../../../_runtime/metro/06784__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9478 from "../../../../_runtime/metro/09478__.js";
import _modDef9479 from "../../../../_runtime/metro/09479__.js";
import _modDef9480 from "../../../../_runtime/metro/09480__.js";
import _modDef9481 from "../../../../_runtime/metro/09481__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9472).BadgeCategory.STAFF] = { imageSource: _modDef6783 };
let obj2 = { imageSource: _modDef6783 };
badgeVariants[fn(9472).BadgeCategory.PARTNERED] = { imageSource: _modDef6784 };
const obj3 = { imageSource: _modDef6784 };
badgeVariants[fn(9472).BadgeCategory.VERIFIED] = { imageSource: _modDef6783 };
const obj4 = { imageSource: _modDef6783 };
badgeVariants[fn(9472).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9478,
  imageSourceLight: _modDef9479,
  premiumImageSource: _modDef9480,
};
const obj5 = { imageSource: _modDef9478, imageSourceLight: _modDef9479, premiumImageSource: _modDef9480 };
badgeVariants[fn(9472).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9481 };
const obj6 = { imageSource: _modDef9481 };
badgeVariants[fn(9472).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6783 };
badgeVariants[fn(9472).BadgeCategory.NONE] = {};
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
