// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6673 from "../../../../_runtime/metro/06673__.js";
import _modDef6674 from "../../../../_runtime/metro/06674__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9347 from "../../../../_runtime/metro/09347__.js";
import _modDef9348 from "../../../../_runtime/metro/09348__.js";
import _modDef9349 from "../../../../_runtime/metro/09349__.js";
import _modDef9350 from "../../../../_runtime/metro/09350__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9341).BadgeCategory.STAFF] = { imageSource: _modDef6673 };
let obj2 = { imageSource: _modDef6673 };
badgeVariants[fn(9341).BadgeCategory.PARTNERED] = { imageSource: _modDef6674 };
const obj3 = { imageSource: _modDef6674 };
badgeVariants[fn(9341).BadgeCategory.VERIFIED] = { imageSource: _modDef6673 };
const obj4 = { imageSource: _modDef6673 };
badgeVariants[fn(9341).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9347,
  imageSourceLight: _modDef9348,
  premiumImageSource: _modDef9349,
};
const obj5 = { imageSource: _modDef9347, imageSourceLight: _modDef9348, premiumImageSource: _modDef9349 };
badgeVariants[fn(9341).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9350 };
const obj6 = { imageSource: _modDef9350 };
badgeVariants[fn(9341).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6673 };
badgeVariants[fn(9341).BadgeCategory.NONE] = {};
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
