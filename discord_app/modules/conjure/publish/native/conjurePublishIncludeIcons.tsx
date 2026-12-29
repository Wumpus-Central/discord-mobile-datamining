// === Module 12932: conjurePublishIncludeIcons ===

// Module 12932 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6992 */;
import AppsIcon from "AppsIcon" /* 6997 */;
import ShieldIcon from "ShieldIcon" /* 11335 */;
import RobotIcon from "RobotIcon" /* 12687 */;
import WindowTopIcon from "WindowTopIcon" /* 12918 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12933 */;
import BadgeIcon from "BadgeIcon" /* 12935 */;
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