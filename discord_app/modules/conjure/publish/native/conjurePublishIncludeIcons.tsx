// === Module 12859: conjurePublishIncludeIcons ===

// Module 12859 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6991 */;
import AppsIcon from "AppsIcon" /* 6996 */;
import ShieldIcon from "ShieldIcon" /* 11336 */;
import RobotIcon from "RobotIcon" /* 12611 */;
import WindowTopIcon from "WindowTopIcon" /* 12842 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12860 */;
import BadgeIcon from "BadgeIcon" /* 12862 */;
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