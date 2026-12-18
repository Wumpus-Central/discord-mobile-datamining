// === Module 15321: openConjureProjectLinkSheet ===

// Module 15321 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 12576 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5697 */;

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