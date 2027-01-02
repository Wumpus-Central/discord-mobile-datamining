// discord_app/modules/conjure/preview/native/conjurePreviewTabIcon.tsx
import EmbeddedSurfaceType from "../../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import VoiceNormalIcon from "../../../../design/components/Icon/native/redesign/generated/VoiceNormalIcon.tsx";
import AppsIcon from "../../../../design/components/Icon/native/redesign/generated/AppsIcon.tsx";
import GameControllerIcon from "../../../../design/components/Icon/native/redesign/generated/GameControllerIcon.tsx";
import UserSquareIcon from "../../../../design/components/Icon/native/redesign/generated/UserSquareIcon.tsx";
import RobotIcon2 from "../../../../design/components/Icon/native/redesign/generated/RobotIcon.tsx";
import SlashBoxIcon from "../../../../design/components/Icon/native/redesign/generated/SlashBoxIcon.tsx";
import ActivitiesIcon from "../../../../design/components/Icon/native/redesign/generated/ActivitiesIcon.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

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
    if (true === mode.commandsOnly) {
      let RobotIcon = SlashBoxIcon.SlashBoxIcon;
    } else {
      RobotIcon = RobotIcon2.RobotIcon;
    }
    return RobotIcon;
  }
}
