// discord_app/modules/conjure/presence/joinConjurePreviewActivity.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import FramesConstants from "../../frames/FramesConstants.tsx";
import conjurePreviewSurface from "../preview/conjurePreviewSurface.tsx";
import Constants from "../../../../discord_common/js/shared/activities/Constants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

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
    const obj3 = {
      type: "ACTIVITY_JOIN",
      applicationId,
      parentApplicationId: null,
      frameId,
      secret: secret.secret,
      intent: ActivityIntent.PLAY,
      embedded: true,
    };
    DispatcherDefault.dispatch(obj3);
    flag = true;
  }
  return flag;
}
