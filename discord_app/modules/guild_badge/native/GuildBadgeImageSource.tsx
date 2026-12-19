// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6780 from "../../../../_runtime/metro/06780__.js";
import _modDef6781 from "../../../../_runtime/metro/06781__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9476 from "../../../../_runtime/metro/09476__.js";
import _modDef9477 from "../../../../_runtime/metro/09477__.js";
import _modDef9478 from "../../../../_runtime/metro/09478__.js";
import _modDef9479 from "../../../../_runtime/metro/09479__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9470).BadgeCategory.STAFF] = { imageSource: _modDef6780 };
let obj2 = { imageSource: _modDef6780 };
badgeVariants[fn(9470).BadgeCategory.PARTNERED] = { imageSource: _modDef6781 };
const obj3 = { imageSource: _modDef6781 };
badgeVariants[fn(9470).BadgeCategory.VERIFIED] = { imageSource: _modDef6780 };
const obj4 = { imageSource: _modDef6780 };
badgeVariants[fn(9470).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9476,
  imageSourceLight: _modDef9477,
  premiumImageSource: _modDef9478,
};
const obj5 = { imageSource: _modDef9476, imageSourceLight: _modDef9477, premiumImageSource: _modDef9478 };
badgeVariants[fn(9470).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9479 };
const obj6 = { imageSource: _modDef9479 };
badgeVariants[fn(9470).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6780 };
badgeVariants[fn(9470).BadgeCategory.NONE] = {};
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
