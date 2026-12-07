// === Module 15040: openConjureProjectLinkSheet ===

// Module 15040 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15041 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5219 */;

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