// === Module 18677: NPSSurveyInviteStore ===

// Module 18677 (NPSSurveyInviteStore)
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

const state = module_560.create(() => ({ isInviteVisible: false }));
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyInviteStore.tsx");

export function setNPSSurveyInviteVisible(isInviteVisible) {
  state.setState({ isInviteVisible });
}
export function useIsNPSSurveyInviteVisible() {
  return state((isInviteVisible) => isInviteVisible.isInviteVisible);
}