// === Module 13276: GuildBoostingMarketingUtils ===

// Module 13276 (GuildBoostingMarketingUtils)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import StageIcon from "StageIcon" /* 6722 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9119 */;
import ReactionIcon from "ReactionIcon" /* 9412 */;
import StarIcon from "StarIcon" /* 9779 */;
import UploadIcon from "UploadIcon" /* 10008 */;
import StickerIcon from "StickerIcon" /* 10711 */;
import GifIcon from "GifIcon" /* 10962 */;
import SoundboardIcon from "SoundboardIcon" /* 13277 */;
import HeadphonesIcon from "HeadphonesIcon" /* 13279 */;
import ScreenArrowIcon from "ScreenArrowIcon" /* 13281 */;
import ImagesIcon from "ImagesIcon" /* 13282 */;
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