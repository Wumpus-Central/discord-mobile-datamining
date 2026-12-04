// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6680 from "../../../../_runtime/metro/06680__.js";
import _modDef6681 from "../../../../_runtime/metro/06681__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9349 from "../../../../_runtime/metro/09349__.js";
import _modDef9350 from "../../../../_runtime/metro/09350__.js";
import _modDef9351 from "../../../../_runtime/metro/09351__.js";
import _modDef9352 from "../../../../_runtime/metro/09352__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9343).BadgeCategory.STAFF] = { imageSource: _modDef6680 };
let obj2 = { imageSource: _modDef6680 };
badgeVariants[fn(9343).BadgeCategory.PARTNERED] = { imageSource: _modDef6681 };
const obj3 = { imageSource: _modDef6681 };
badgeVariants[fn(9343).BadgeCategory.VERIFIED] = { imageSource: _modDef6680 };
const obj4 = { imageSource: _modDef6680 };
badgeVariants[fn(9343).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9349,
  imageSourceLight: _modDef9350,
  premiumImageSource: _modDef9351,
};
const obj5 = { imageSource: _modDef9349, imageSourceLight: _modDef9350, premiumImageSource: _modDef9351 };
badgeVariants[fn(9343).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9352 };
const obj6 = { imageSource: _modDef9352 };
badgeVariants[fn(9343).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6680 };
badgeVariants[fn(9343).BadgeCategory.NONE] = {};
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
