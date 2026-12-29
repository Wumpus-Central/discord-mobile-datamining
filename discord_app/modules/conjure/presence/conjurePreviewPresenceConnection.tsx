// discord_app/modules/conjure/presence/conjurePreviewPresenceConnection.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import conjureProjectSockets from "../connection/conjureProjectSockets.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/presence/conjurePreviewPresenceConnection.tsx");

export const previewPresenceFrameHandlers = {
  preview_activities(arg0, projectId) {
    const obj2 = { type: "CONJURE_PREVIEW_ACTIVITIES_SET", projectId: projectId.projectId, entries: null };
    const entries = arg0.entries;
    obj2.entries = entries.map((userId) => ({ userId: userId.user_id, activity: userId.activity }));
    DispatcherDefault.dispatch(obj2);
  },
};
export function sendConjurePreviewActivity(projectId, stateFromStores1) {
  const conjureSocket = conjureProjectSockets.getConjureSocket(projectId);
  let sendPreviewActivityResult = null != conjureSocket;
  if (sendPreviewActivityResult) {
    sendPreviewActivityResult = conjureSocket.sendPreviewActivity(stateFromStores1);
  }
  return sendPreviewActivityResult;
}
