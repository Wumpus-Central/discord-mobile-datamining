// === Module 9601: GameProfileReportButton ===

// Module 9601 (GameProfileReportButton)
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9397 */;
import GameDetectionReportModal from "GameDetectionReportModal" /* 9602 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileReportButton.tsx");

export default function GameProfileReportButton(applicationId) {
  applicationId = applicationId.applicationId;
  const trackAction = applicationId.trackAction;
  items = [applicationId, trackAction];
  const callback = noop.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.Feedback);
    const obj2 = ModalActionCreatorsDefault;
    const obj3 = { applicationId };
    obj2.pushLazy(asyncRequireImpl(9602, dependencyMap.paths), obj3, GameDetectionReportModal.MODAL_KEY);
  }, items);
  let obj = { variant: "secondary", size: "md", text: null, onPress: null };
  const intl = applicationId(1113).intl;
  obj.text = intl.string(applicationId(1113).t.qP2cXd);
  obj.onPress = callback;
  return jsx(applicationId(5773).Button, { variant: "secondary", size: "md", text: null, onPress: null });
};