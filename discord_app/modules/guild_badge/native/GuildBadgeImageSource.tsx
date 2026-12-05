// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6655 from "../../../../_runtime/metro/06655__.js";
import _modDef6656 from "../../../../_runtime/metro/06656__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9322 from "../../../../_runtime/metro/09322__.js";
import _modDef9323 from "../../../../_runtime/metro/09323__.js";
import _modDef9324 from "../../../../_runtime/metro/09324__.js";
import _modDef9325 from "../../../../_runtime/metro/09325__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9316).BadgeCategory.STAFF] = { imageSource: _modDef6655 };
let obj2 = { imageSource: _modDef6655 };
badgeVariants[fn(9316).BadgeCategory.PARTNERED] = { imageSource: _modDef6656 };
const obj3 = { imageSource: _modDef6656 };
badgeVariants[fn(9316).BadgeCategory.VERIFIED] = { imageSource: _modDef6655 };
const obj4 = { imageSource: _modDef6655 };
badgeVariants[fn(9316).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9322,
  imageSourceLight: _modDef9323,
  premiumImageSource: _modDef9324,
};
const obj5 = { imageSource: _modDef9322, imageSourceLight: _modDef9323, premiumImageSource: _modDef9324 };
badgeVariants[fn(9316).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9325 };
const obj6 = { imageSource: _modDef9325 };
badgeVariants[fn(9316).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6655 };
badgeVariants[fn(9316).BadgeCategory.NONE] = {};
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
