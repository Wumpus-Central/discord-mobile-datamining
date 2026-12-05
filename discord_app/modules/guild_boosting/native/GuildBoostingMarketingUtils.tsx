// === Module 13397: GuildBoostingMarketingUtils ===

// Module 13397 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import StageIcon from "StageIcon" /* 6764 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9158 */;
import ReactionIcon from "ReactionIcon" /* 9451 */;
import StarIcon from "StarIcon" /* 9815 */;
import UploadIcon from "UploadIcon" /* 10063 */;
import StickerIcon from "StickerIcon" /* 10833 */;
import GifIcon from "GifIcon" /* 11084 */;
import SoundboardIcon from "SoundboardIcon" /* 13398 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13400 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13402 */;
import ImagesIcon from "ImagesIcon" /* 13403 */;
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