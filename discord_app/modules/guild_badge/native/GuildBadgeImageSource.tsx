// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6616 from "../../../../_runtime/metro/06616__.js";
import _modDef6617 from "../../../../_runtime/metro/06617__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9286 from "../../../../_runtime/metro/09286__.js";
import _modDef9287 from "../../../../_runtime/metro/09287__.js";
import _modDef9288 from "../../../../_runtime/metro/09288__.js";
import _modDef9289 from "../../../../_runtime/metro/09289__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9280).BadgeCategory.STAFF] = { imageSource: _modDef6616 };
let obj2 = { imageSource: _modDef6616 };
badgeVariants[fn(9280).BadgeCategory.PARTNERED] = { imageSource: _modDef6617 };
const obj3 = { imageSource: _modDef6617 };
badgeVariants[fn(9280).BadgeCategory.VERIFIED] = { imageSource: _modDef6616 };
const obj4 = { imageSource: _modDef6616 };
badgeVariants[fn(9280).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9286,
  imageSourceLight: _modDef9287,
  premiumImageSource: _modDef9288,
};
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
