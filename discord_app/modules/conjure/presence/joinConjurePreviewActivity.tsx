// === Module 19044: joinConjurePreviewActivity ===

// Module 19044 (joinConjurePreviewActivity)
import DispatcherDefault from "Dispatcher" /* 572 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8009 */;
import Constants from "Constants" /* 11217 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
const ActivityIntent = Constants.ActivityIntent;
const result = size.fileFinishedImporting("modules/conjure/presence/joinConjurePreviewActivity.tsx");

export default function joinConjurePreviewActivity(secret) {
  ({ applicationId, frameId } = secret);
  const conjureBuilderPreviewFrame = conjurePreviewSurface.getConjureBuilderPreviewFrame(applicationId);
  if (frameId == null) {
    let id = null;
    if (isLaunched(conjureBuilderPreviewFrame)) {
      id = conjureBuilderPreviewFrame.id;
    }
    frameId = id;
  }
  let flag = null != frameId;
  if (flag) {
    const obj3 = { type: "ACTIVITY_JOIN", applicationId, parentApplicationId: null, frameId, secret: secret.secret, intent: ActivityIntent.PLAY, embedded: true };
    DispatcherDefault.dispatch(obj3);
    flag = true;
  }
  return flag;
};