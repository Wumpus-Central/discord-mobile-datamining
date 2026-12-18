// === Module 18971: SurveyInviteStore ===

// Module 18971 (SurveyInviteStore)
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const state = module_560.create(() => ({ isInviteVisible: false }));
const result = size.fileFinishedImporting("modules/qualtrics/native/SurveyInviteStore.tsx");

export function setSurveyInviteVisible(isInviteVisible) {
  state.setState({ isInviteVisible });
}
export function useIsSurveyInviteVisible() {
  return state((isInviteVisible) => isInviteVisible.isInviteVisible);
}