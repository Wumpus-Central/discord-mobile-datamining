// === Module 16477: ConjureBotProfileOriginalCreator ===

// Module 16477 (ConjureBotProfileOriginalCreator)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ConjureAppProfileCreator from "ConjureAppProfileCreator" /* 11359 */;
import useConjureBotApplicationDefault from "useConjureBotApplication" /* 16373 */;
import useConjureBotProfileFooterDefault from "useConjureBotProfileFooter" /* 16375 */;
import noop from "module_19" /* 19 */;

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
    tmp4 = jsx(ConjureAppProfileCreator.ConjureAppOriginalCreator, { originalCreator: tmp2.originalCreator, guildId, onClose: closeProfile });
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
};