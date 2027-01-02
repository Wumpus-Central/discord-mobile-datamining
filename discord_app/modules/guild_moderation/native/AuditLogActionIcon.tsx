// discord_app/modules/guild_moderation/native/AuditLogActionIcon.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import native from "../../../design/void/native.tsx";
import ChatIcon from "../../../design/components/Icon/native/redesign/generated/ChatIcon.tsx";
import RobotIcon2 from "../../../design/components/Icon/native/redesign/generated/RobotIcon.tsx";
import _modDef21046 from "../../../../_runtime/metro/21046__.js";
import _modDef21047 from "../../../../_runtime/metro/21047__.js";
import _modDef21048 from "../../../../_runtime/metro/21048__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function AuditIcons(action) {
  action = action.action;
  const tmp = closure_10();
  const tmp2 = hasOwnProperty(action);
  if (constants.CREATE === tmp2) {
    let tmp4 = _modDef21046;
  } else if (constants.UPDATE === tmp2) {
    tmp4 = _modDef21047;
  } else {
    tmp4 = null;
    if (constants.DELETE === tmp2) {
      tmp4 = _modDef21048;
    }
  }
  if (action === constants2.MESSAGE_DELETE) {
    let RobotIcon = ChatIcon.ChatIcon;
  } else {
    if (action !== constants2.AUTO_MODERATION_BLOCK_MESSAGE) {
      if (action !== constants2.AUTO_MODERATION_FLAG_TO_CHANNEL) {
        if (action !== constants2.AUTO_MODERATION_USER_COMMUNICATION_DISABLED) {
          if (action !== constants2.AUTO_MODERATION_QUARANTINE_USER) {
            RobotIcon = obj3[tmp11];
          }
        }
      }
    }
    RobotIcon = RobotIcon2.RobotIcon;
  }
  const obj = { style: tmp.actionImageContainer, children: null };
  items = [React5(RobotIcon, { size: "custom", style: tmp.iconComponent }), ,];
  obj3 = { style: null };
  const items1 = [,];
  ({ actionImageOverlay: arr2[0], actionImage: arr2[1] } = tmp);
  obj3.style = items1;
  items[1] = React5(View, obj3);
  items[2] = React5(native.Icon, { style: tmp.actionImage, source: tmp4, disableColor: true });
  obj.children = items;
  return React6(View, obj);
}
const View = fn(17).View;
const AuditLogRecord = fn(21038);
({ getTargetType: closure_4, getActionType: hasOwnProperty } = AuditLogRecord);
const Constants = fn(1071);
({ AuditLogTargetTypes, AuditLogActionTypes: closure_6, AuditLogActions: metroImportDefault } = Constants);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5398);
const obj2 = {
  actionImageContainer: { height: 24, width: 24 },
  actionImageOverlay: null,
  iconComponent: null,
  actionImage: null,
};
let size = {
  borderRadius: nativeDefault.radii.round,
  width: 13,
  height: 13,
  bottom: 0,
  right: 0,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj2.actionImageOverlay = size;
obj2.iconComponent = { width: 22, height: 22 };
obj2.actionImage = { position: "absolute" };
let closure_10 = createStyles.createStyles(obj2);
let obj3 = {
  [ALL]: fn(21044).ListBulletsIcon,
  [CHANNEL]: fn(20978).ChannelListIcon,
  [CHANNEL_OVERWRITE]: fn(20978).ChannelListIcon,
  [EMOJI]: fn(9726).ReactionIcon,
  [GUILD]: fn(6139).CircleInformationIcon,
  [GUILD_PROFILE]: fn(6139).CircleInformationIcon,
  [INTEGRATION]: fn(20249).PuzzlePieceIcon,
  [INVITE]: fn(6131).LinkIcon,
  [ROLE]: fn(11833).FlagIcon,
  [USER]: fn(6980).GroupIcon,
  [WEBHOOK]: fn(20150).WebhookIcon,
  [STAGE_INSTANCE]: fn(6988).StageIcon,
  [GUILD_SCHEDULED_EVENT]: fn(9476).CalendarIcon,
  [GUILD_SCHEDULED_EVENT_EXCEPTION]: fn(9476).CalendarIcon,
  [THREAD]: fn(6964).ThreadIcon,
  [STICKER]: fn(11639).StickerIcon,
  [APPLICATION_COMMAND]: fn(12936).SlashBoxIcon,
  [AUTO_MODERATION_RULE]: fn(20150).WebhookIcon,
  [GUILD_SOUNDBOARD]: fn(14169).SoundboardIcon,
  [ONBOARDING_PROMPT]: fn(6980).GroupIcon,
  [GUILD_ONBOARDING]: fn(6980).GroupIcon,
  [HOME_SETTINGS]: fn(6980).GroupIcon,
  [GUILD_MEMBER_VERIFICATION]: fn(6980).GroupIcon,
  [VOICE_CHANNEL_STATUS]: fn(20978).ChannelListIcon,
  [GUILD_HOME]: fn(15323).HomeIcon,
  [UNKNOWN]: fn(10665).CircleQuestionIcon,
};
({
  ALL,
  CHANNEL,
  CHANNEL_OVERWRITE,
  EMOJI,
  GUILD,
  GUILD_PROFILE,
  INTEGRATION,
  INVITE,
  ROLE,
  USER,
  WEBHOOK,
  STAGE_INSTANCE,
  GUILD_SCHEDULED_EVENT,
  GUILD_SCHEDULED_EVENT_EXCEPTION,
  THREAD,
  STICKER,
  APPLICATION_COMMAND,
  AUTO_MODERATION_RULE,
  GUILD_SOUNDBOARD,
  ONBOARDING_PROMPT,
  GUILD_ONBOARDING,
  HOME_SETTINGS,
  GUILD_MEMBER_VERIFICATION,
  VOICE_CHANNEL_STATUS,
  GUILD_HOME,
  UNKNOWN,
} = AuditLogTargetTypes);
size = fn(2);
const result = size.fileFinishedImporting("modules/guild_moderation/native/AuditLogActionIcon.tsx");

export default function AuditLogActionIcon(action) {
  const obj = { style: closure_10().actionImageContainer, children: React5(AuditIcons, { action: action.action }) };
  return React5(View, obj);
}
