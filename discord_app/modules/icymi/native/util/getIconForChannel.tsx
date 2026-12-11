// === Module 18928: getIconForChannel ===

// Module 18928 (getIconForChannel)
import Constants from "Constants" /* 1071 */;
import TextIcon from "TextIcon" /* 6804 */;
import ImageIcon from "ImageIcon" /* 6811 */;
import ForumIcon from "ForumIcon" /* 6812 */;
import AnnouncementsIcon from "AnnouncementsIcon" /* 6818 */;
import StageIcon from "StageIcon" /* 6821 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6825 */;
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