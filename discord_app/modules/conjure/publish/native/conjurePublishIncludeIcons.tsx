// === Module 12570: conjurePublishIncludeIcons ===

// Module 12570 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5496 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6911 */;
import AppsIcon from "AppsIcon" /* 6916 */;
import ShieldIcon from "ShieldIcon" /* 10984 */;
import RobotIcon from "RobotIcon" /* 12285 */;
import WindowTopIcon from "WindowTopIcon" /* 12553 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12571 */;
import BadgeIcon from "BadgeIcon" /* 12573 */;
import size from "module_2" /* 2 */;

const obj = { app_channel: AppsIcon.AppsIcon };
obj[ConjureProjectTypes.ConjureSupportedSurface.BOT] = RobotIcon.RobotIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY] = ActivitiesIcon.ActivitiesIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL] = VoiceNormalIcon.VoiceNormalIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET] = BadgeIcon.BadgeIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD] = ShieldIcon.ShieldIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.OVERLAY] = WindowTopIcon.WindowTopIcon;
const result = size.fileFinishedImporting("modules/conjure/publish/native/conjurePublishIncludeIcons.tsx");

export const INCLUDE_ICONS = obj;