// discord_app/modules/conjure/model_settings/conjureModelSettingsConnection.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import conjureProjectSockets from "../connection/conjureProjectSockets.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/model_settings/conjureModelSettingsConnection.tsx");

export const modelSettingsFrameHandlers = {
  model_settings(tierSettings, projectId) {
    DispatcherDefault.dispatch({
      type: "CONJURE_MODEL_SETTINGS_SET",
      projectId: projectId.projectId,
      tierSettings: tierSettings.tier_settings,
      tiers: tierSettings.tiers,
      choices: tierSettings.choices,
    });
  },
};
export function sendModelSettings(projectId, arg1) {
  const conjureSocket = conjureProjectSockets.getConjureSocket(projectId);
  try {
    if (null == conjureSocket) {
      const _Error = Error;
      const error = new Error("Not connected");
      throw error;
    } else {
      conjureSocket.sendModelSettings(arg1);
    }
  } catch (err) {}
}
