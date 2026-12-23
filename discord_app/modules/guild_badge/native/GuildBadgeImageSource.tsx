// discord_app/modules/guild_badge/native/GuildBadgeImageSource.tsx
import shared from "../../../design/shared.tsx";
import _modDef6878 from "../../../../_runtime/metro/06878__.js";
import _modDef6879 from "../../../../_runtime/metro/06879__.js";
import GuildTraits from "../GuildTraits.tsx";
import BadgeCategory from "../BadgeCategory.tsx";
import _modDef9592 from "../../../../_runtime/metro/09592__.js";
import _modDef9593 from "../../../../_runtime/metro/09593__.js";
import _modDef9594 from "../../../../_runtime/metro/09594__.js";
import _modDef9595 from "../../../../_runtime/metro/09595__.js";

require = fn;
const badgeVariants = {};
badgeVariants[fn(9586).BadgeCategory.STAFF] = { imageSource: _modDef6878 };
let obj2 = { imageSource: _modDef6878 };
badgeVariants[fn(9586).BadgeCategory.PARTNERED] = { imageSource: _modDef6879 };
const obj3 = { imageSource: _modDef6879 };
badgeVariants[fn(9586).BadgeCategory.VERIFIED] = { imageSource: _modDef6878 };
const obj4 = { imageSource: _modDef6878 };
badgeVariants[fn(9586).BadgeCategory.COMMUNITY] = {
  imageSource: _modDef9592,
  imageSourceLight: _modDef9593,
  premiumImageSource: _modDef9594,
};
const obj5 = { imageSource: _modDef9592, imageSourceLight: _modDef9593, premiumImageSource: _modDef9594 };
badgeVariants[fn(9586).BadgeCategory.DISCOVERABLE] = { imageSource: _modDef9595 };
const obj6 = { imageSource: _modDef9595 };
badgeVariants[fn(9586).BadgeCategory.VERIFIED_AND_PARTNERED] = { imageSource: _modDef6878 };
badgeVariants[fn(9586).BadgeCategory.NONE] = {};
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
