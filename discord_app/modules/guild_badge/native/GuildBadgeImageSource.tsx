// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6614 from "../../../../_runtime/metro/06614__.js";
import _modDef6615 from "../../../../_runtime/metro/06615__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9283 from "../../../../_runtime/metro/09283__.js";
import _modDef9284 from "../../../../_runtime/metro/09284__.js";
import _modDef9285 from "../../../../_runtime/metro/09285__.js";
import _modDef9286 from "../../../../_runtime/metro/09286__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9277).BadgeCategory.STAFF] = { imageSource: _modDef6614 };
let obj2 = { imageSource: _modDef6614 };
badgeVariants[fn(9277).BadgeCategory.PARTNERED] = { imageSource: _modDef6615 };
const obj3 = { imageSource: _modDef6615 };
badgeVariants[fn(9277).BadgeCategory.VERIFIED] = { imageSource: _modDef6614 };
const obj4 = { imageSource: _modDef6614 };
badgeVariants[fn(9277).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9283,
  imageSourceLight: _modDef9284,
  premiumImageSource: _modDef9285,
};
const obj5 = { imageSource: _modDef9283, imageSourceLight: _modDef9284, premiumImageSource: _modDef9285 };
badgeVariants[fn(9277).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9286 };
const obj6 = { imageSource: _modDef9286 };
badgeVariants[fn(9277).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6614 };
badgeVariants[fn(9277).BadgeCategory.NONE] = {};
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
