// discord_app/modules/conjure/publish/native/conjurePublishIncludeIcons.tsx
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import VoiceNormalIcon from "../../../../design/components/Icon/native/redesign/generated/VoiceNormalIcon.tsx";
import AppsIcon from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import ShieldIcon from "../../../../design/components/Icon/native/redesign/generated/ShieldIcon.tsx";
import RobotIcon from "../../../../design/components/Icon/native/redesign/generated/RobotIcon.tsx";
import WindowTopIcon from "../../../../design/components/Icon/native/redesign/generated/WindowTopIcon.tsx";
import ActivitiesIcon from "../../../../design/components/Icon/native/redesign/generated/ActivitiesIcon.tsx";
import BadgeIcon from "../../../../design/components/Icon/native/redesign/generated/BadgeIcon.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const obj = { app_channel: AppsIcon.AppsIcon };
obj[ConjureProjectTypes.ConjureSupportedSurface.BOT] = RobotIcon.RobotIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY] = ActivitiesIcon.ActivitiesIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL] = VoiceNormalIcon.VoiceNormalIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET] = BadgeIcon.BadgeIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD] = ShieldIcon.ShieldIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.OVERLAY] = WindowTopIcon.WindowTopIcon;
const result = size.fileFinishedImporting("modules/conjure/publish/native/conjurePublishIncludeIcons.tsx");

export const INCLUDE_ICONS = obj;
