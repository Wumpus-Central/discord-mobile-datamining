// === Module 12847: conjurePublishIncludeIcons ===

// Module 12847 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5551 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6989 */;
import AppsIcon from "AppsIcon" /* 6994 */;
import ShieldIcon from "ShieldIcon" /* 11330 */;
import RobotIcon from "RobotIcon" /* 12601 */;
import WindowTopIcon from "WindowTopIcon" /* 12830 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12848 */;
import BadgeIcon from "BadgeIcon" /* 12850 */;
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