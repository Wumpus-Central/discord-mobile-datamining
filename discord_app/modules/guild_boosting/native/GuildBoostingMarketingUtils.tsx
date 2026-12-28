// === Module 13973: GuildBoostingMarketingUtils ===

// Module 13973 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import StageIcon from "StageIcon" /* 6987 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9432 */;
import ReactionIcon from "ReactionIcon" /* 9725 */;
import StarIcon from "StarIcon" /* 10088 */;
import UploadIcon from "UploadIcon" /* 10340 */;
import StickerIcon from "StickerIcon" /* 11406 */;
import GifIcon from "GifIcon" /* 11656 */;
import SoundboardIcon from "SoundboardIcon" /* 13974 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13976 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13978 */;
import ImagesIcon from "ImagesIcon" /* 13979 */;
import size from "module_2" /* 2 */;

const PerkIcons = PremiumConstants.PerkIcons;
const result = size.fileFinishedImporting("modules/guild_boosting/native/GuildBoostingMarketingUtils.tsx");

export function getIconForPerk(perkIcon) {
  if (PerkIcons.EMOJI === perkIcon) {
    return ReactionIcon.ReactionIcon;
  } else if (PerkIcons.SOUNDBOARD === perkIcon) {
    return SoundboardIcon.SoundboardIcon;
  } else if (PerkIcons.ANIMATED === perkIcon) {
    return GifIcon.GifIcon;
  } else if (PerkIcons.AUDIO === perkIcon) {
    return HeadphonesIcon.HeadphonesIcon;
  } else if (PerkIcons.STREAM === perkIcon) {
    return ScreenArrowIcon.ScreenArrowIcon;
  } else if (PerkIcons.UPLOAD === perkIcon) {
    return UploadIcon.UploadIcon;
  } else if (PerkIcons.CUSTOM_ROLE_ICON === perkIcon) {
    return ShieldUserIcon.ShieldUserIcon;
  } else if (PerkIcons.CUSTOMIZATION === perkIcon) {
    return ImagesIcon.ImagesIcon;
  } else if (PerkIcons.VANITY === perkIcon) {
    return StarIcon.StarIcon;
  } else if (PerkIcons.STAGE_VIDEO === perkIcon) {
    return StageIcon.StageIcon;
  } else if (PerkIcons.STICKER === perkIcon) {
    return StickerIcon.StickerIcon;
  } else {
    return ReactionIcon.ReactionIcon;
  }
}