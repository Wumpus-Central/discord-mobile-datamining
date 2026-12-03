// === Module 13271: GuildBoostingMarketingUtils ===

// Module 13271 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import StageIcon from "StageIcon" /* 6725 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9122 */;
import ReactionIcon from "ReactionIcon" /* 9415 */;
import StarIcon from "StarIcon" /* 9780 */;
import UploadIcon from "UploadIcon" /* 10008 */;
import StickerIcon from "StickerIcon" /* 10715 */;
import GifIcon from "GifIcon" /* 10966 */;
import SoundboardIcon from "SoundboardIcon" /* 13272 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13274 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13276 */;
import ImagesIcon from "ImagesIcon" /* 13277 */;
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