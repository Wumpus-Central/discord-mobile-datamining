// === Module 19364: conjurePreviewTabIcon ===

// Module 19364 (conjurePreviewTabIcon)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5499 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6890 */;
import AppsIcon from "AppsIcon" /* 6895 */;
import GameControllerIcon from "GameControllerIcon" /* 7990 */;
import UserSquareIcon from "UserSquareIcon" /* 10217 */;
import RobotIcon from "RobotIcon" /* 12213 */;
import ActivitiesIcon from "ActivitiesIcon" /* 18897 */;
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