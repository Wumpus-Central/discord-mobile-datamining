// === Module 13083: conjurePublishIncludeIcons ===

// Module 13083 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6992 */;
import AppsIcon from "AppsIcon" /* 6997 */;
import ShieldIcon from "ShieldIcon" /* 11384 */;
import RobotIcon from "RobotIcon" /* 12841 */;
import WindowTopIcon from "WindowTopIcon" /* 13070 */;
import ActivitiesIcon from "ActivitiesIcon" /* 13084 */;
import BadgeIcon from "BadgeIcon" /* 13086 */;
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