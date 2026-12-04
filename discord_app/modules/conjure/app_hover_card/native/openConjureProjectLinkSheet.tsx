// === Module 14925: openConjureProjectLinkSheet ===

// Module 14925 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 14926 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5251 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureProjectLinkSheet.tsx");

export default function openConjureProjectLinkSheet(applicationId, ticket) {
  ModalActionCreatorsDefault.popAll();
  let guildId = SelectedGuildStore.getGuildId();
  if (guildId == null) {
    guildId = null;
  }
  openConjureAppProfileSheetDefault(applicationId, guildId, ticket);
};