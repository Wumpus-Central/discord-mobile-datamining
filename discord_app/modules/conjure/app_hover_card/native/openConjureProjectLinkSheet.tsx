// === Module 15123: openConjureProjectLinkSheet ===

// Module 15123 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15124 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5270 */;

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