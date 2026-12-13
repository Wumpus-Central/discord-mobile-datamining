// discord_app/modules/qualtrics/native/SurveyInviteStore.tsx
import 00560__ from "../../../../_runtime/metro/00560__.js";
import size from "../../../../_runtime/metro/00002__.js";

const state = module_560.create(() => ({ isInviteVisible: false }));
const result = size.fileFinishedImporting("modules/qualtrics/native/SurveyInviteStore.tsx");

export function setSurveyInviteVisible(isInviteVisible) {
  state.setState({ isInviteVisible });
}
export function useIsSurveyInviteVisible() {
  return state((isInviteVisible) => isInviteVisible.isInviteVisible);
}