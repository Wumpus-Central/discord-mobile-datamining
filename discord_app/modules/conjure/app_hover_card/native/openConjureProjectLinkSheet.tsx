// === Module 14855: openConjureProjectLinkSheet ===

// Module 14855 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 14856 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5187 */;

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