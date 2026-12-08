// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6659 from "../../../../_runtime/metro/06659__.js";
import _modDef6660 from "../../../../_runtime/metro/06660__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9331 from "../../../../_runtime/metro/09331__.js";
import _modDef9332 from "../../../../_runtime/metro/09332__.js";
import _modDef9333 from "../../../../_runtime/metro/09333__.js";
import _modDef9334 from "../../../../_runtime/metro/09334__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9325).BadgeCategory.STAFF] = { imageSource: _modDef6659 };
let obj2 = { imageSource: _modDef6659 };
badgeVariants[fn(9325).BadgeCategory.PARTNERED] = { imageSource: _modDef6660 };
const obj3 = { imageSource: _modDef6660 };
badgeVariants[fn(9325).BadgeCategory.VERIFIED] = { imageSource: _modDef6659 };
const obj4 = { imageSource: _modDef6659 };
badgeVariants[fn(9325).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9331,
  imageSourceLight: _modDef9332,
  premiumImageSource: _modDef9333,
};
const obj5 = { imageSource: _modDef9331, imageSourceLight: _modDef9332, premiumImageSource: _modDef9333 };
badgeVariants[fn(9325).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9334 };
const obj6 = { imageSource: _modDef9334 };
badgeVariants[fn(9325).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6659 };
badgeVariants[fn(9325).BadgeCategory.NONE] = {};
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
