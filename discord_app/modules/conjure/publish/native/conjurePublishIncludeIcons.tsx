// === Module 12849: conjurePublishIncludeIcons ===

// Module 12849 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6991 */;
import AppsIcon from "AppsIcon" /* 6996 */;
import ShieldIcon from "ShieldIcon" /* 11332 */;
import RobotIcon from "RobotIcon" /* 12603 */;
import WindowTopIcon from "WindowTopIcon" /* 12832 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12850 */;
import BadgeIcon from "BadgeIcon" /* 12852 */;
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