// === Module 15236: openConjureProjectLinkSheet ===

// Module 15236 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15237 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5339 */;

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