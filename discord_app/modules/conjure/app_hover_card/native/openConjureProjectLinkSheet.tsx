// === Module 15510: openConjureProjectLinkSheet ===

// Module 15510 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 12824 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5765 */;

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