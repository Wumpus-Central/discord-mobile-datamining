// === Module 18856: getIconForChannel ===

// Module 18856 (getIconForChannel)
import Constants from "Constants" /* 1071 */;
import TextIcon from "TextIcon" /* 6765 */;
import ImageIcon from "ImageIcon" /* 6772 */;
import ForumIcon from "ForumIcon" /* 6773 */;
import AnnouncementsIcon from "AnnouncementsIcon" /* 6779 */;
import StageIcon from "StageIcon" /* 6782 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6786 */;
import size from "module_2" /* 2 */;

const ChannelTypes = Constants.ChannelTypes;
const result = size.fileFinishedImporting("modules/icymi/native/util/getIconForChannel.tsx");

export function getIconForChannel(stateFromStores) {
  const type = stateFromStores.type;
  if (ChannelTypes.GUILD_ANNOUNCEMENT === type) {
    return AnnouncementsIcon.AnnouncementsIcon;
  } else if (ChannelTypes.GUILD_VOICE === type) {
    return VoiceNormalIcon.VoiceNormalIcon;
  } else if (ChannelTypes.GUILD_STAGE_VOICE === type) {
    return StageIcon.StageIcon;
  } else if (ChannelTypes.GUILD_TEXT === type) {
    return TextIcon.TextIcon;
  } else if (ChannelTypes.GUILD_FORUM === type) {
    return ForumIcon.ForumIcon;
  } else if (ChannelTypes.GUILD_MEDIA === type) {
    return ImageIcon.ImageIcon;
  } else {
    return TextIcon.TextIcon;
  }
}