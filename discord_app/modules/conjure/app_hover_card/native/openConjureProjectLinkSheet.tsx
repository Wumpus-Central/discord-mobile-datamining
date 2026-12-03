// discord_app/modules/conjure/app_hover_card/native/openConjureProjectLinkSheet.tsx
import ModalActionCreatorsDefault from "../../../../actions/ModalActionCreators.tsx";
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet.tsx";
import SelectedGuildStore from "../../../../stores/SelectedGuildStore.tsx";

const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureProjectLinkSheet.tsx");

export default function openConjureProjectLinkSheet(applicationId, ticket) {
  ModalActionCreatorsDefault.popAll();
  let guildId = SelectedGuildStore.getGuildId();
  if (guildId == null) {
    guildId = null;
  }
  openConjureAppProfileSheetDefault(applicationId, guildId, ticket);
}
