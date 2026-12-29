// discord_app/modules/conjure/bot_profile/native/ConjureBotProfileOriginalCreator.tsx
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureAppProfileCreator from "../../app_hover_card/native/ConjureAppProfileCreator.tsx";
import useConjureBotApplicationDefault from "../useConjureBotApplication.tsx";
import useConjureBotProfileFooterDefault from "../useConjureBotProfileFooter.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function closeProfile() {
  ActionSheetActionCreatorsDefault.hideActionSheet();
}
function BotOriginalCreator(guildId) {
  guildId = guildId.guildId;
  const tmp2 = useConjureBotProfileFooterDefault(guildId.application, guildId);
  let originalCreator;
  if (tmp2 != null) {
    originalCreator = tmp2.originalCreator;
  }
  let tmp4 = null;
  if (null != originalCreator) {
    const obj = { originalCreator: tmp2.originalCreator, guildId, onClose: closeProfile };
    tmp4 = jsx(ConjureAppProfileCreator.ConjureAppOriginalCreator, {
      originalCreator: tmp2.originalCreator,
      guildId,
      onClose: closeProfile,
    });
  }
  return tmp4;
}
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/bot_profile/native/ConjureBotProfileOriginalCreator.tsx");

export default function ConjureBotProfileOriginalCreator(guildId) {
  guildId = guildId.guildId;
  const tmp2 = useConjureBotApplicationDefault(guildId.user, "ConjureBotProfileOriginalCreator");
  let tmp4Result = null;
  if (null != tmp2) {
    const obj = { application: tmp2, guildId: null };
    if (guildId == null) {
      guildId = null;
    }
    obj.guildId = guildId;
    tmp4Result = <BotOriginalCreator application={tmp2} guildId={null} />;
  }
  return tmp4Result;
}
