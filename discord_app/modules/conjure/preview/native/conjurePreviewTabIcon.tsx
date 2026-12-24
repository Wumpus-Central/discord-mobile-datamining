// === Module 19599: conjurePreviewTabIcon ===

// Module 19599 (conjurePreviewTabIcon)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6991 */;
import AppsIcon from "AppsIcon" /* 6996 */;
import GameControllerIcon from "GameControllerIcon" /* 8100 */;
import UserSquareIcon from "UserSquareIcon" /* 10345 */;
import RobotIcon from "RobotIcon" /* 12609 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12858 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = AppsIcon.AppsIcon;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = VoiceNormalIcon.VoiceNormalIcon;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = ActivitiesIcon.ActivitiesIcon;
const result = size.fileFinishedImporting("modules/conjure/preview/native/conjurePreviewTabIcon.tsx");

export function previewTabIcon(mode) {
  mode = mode.mode;
  if ("frame" === mode) {
    return obj[mode.surface];
  } else if ("widget" === mode) {
    return UserSquareIcon.UserSquareIcon;
  } else if ("overlay" === mode) {
    return GameControllerIcon.GameControllerIcon;
  } else if ("bot" === mode) {
    return RobotIcon.RobotIcon;
  }
}