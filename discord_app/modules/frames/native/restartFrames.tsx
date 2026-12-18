// === Module 14886: restartFrames ===

// Module 14886 (restartFrames)
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10018 */;
import FramesStore from "FramesStore" /* 5508 */;

function restartFrame(frame, arg1) {
  if (tmp) {
    FramesActionCreatorsDefault.refreshProxyTicket(frame.id, arg1).catch(() => {

    });
    const refreshProxyTicketResult = FramesActionCreatorsDefault.refreshProxyTicket(frame.id, arg1);
  }
  tmp = isLaunched(frame) && !frame.data.proxyTicketRefreshing;
}
const isLaunched = fn(5509).isLaunched;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/native/restartFrames.tsx");

export { restartFrame };
export function restartAppFrames(application_id, arg1) {
  if (null != application_id) {
    const allFrames = FramesStore.getAllFrames();
    for (const item10011 of allFrames) {
      if (item10011.applicationId === arg0) {
        let tmp8 = restartFrame(tmp5, arg1);
      }
      continue;
    }
  }
}