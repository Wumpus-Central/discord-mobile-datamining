// discord_app/modules/rpc/native/server/commands/setRunsInBackground.tsx
import FramesActionCreatorsDefault from "../../../../frames/FramesActionCreators.native.tsx";
import validateConjureAppFrameDefault from "../../../helpers/validateConjureAppFrame.tsx";
import frameRunsInBackgroundDefault from "../../../../frames/frameRunsInBackground.tsx";
import FramesStore from "../../../../frames/FramesStore.tsx";
import UnsyncedUserSettingsStore from "../../../../user_settings/UnsyncedUserSettingsStore.tsx";

const Constants = fn(6084);
({ RPC_AUTHENTICATED_SCOPE, RPC_EMBEDDED_APP_SCOPE, RPC_SCOPE_CONFIG } = Constants);
const RPCCommands = fn(1071).RPCCommands;
const ActivityPanelModes = fn(5582).ActivityPanelModes;
const FrameIntent = fn(5580).FrameIntent;
const obj = {};
const CONTEXT_MENU_ICON_NAMES = fn(16922);
const obj3 = {
  scope: null,
  handler(args) {
    const enabled = args.args.enabled;
    const frame = validateConjureAppFrameDefault(args.socket).frame;
    const result = FramesActionCreatorsDefault.setFrameRunsInBackground(frame.id, enabled);
    let tmpResultResult = enabled;
    if (!enabled) {
      tmpResultResult = frameRunsInBackgroundDefault(FramesStore.getFrame(frame.id), UnsyncedUserSettingsStore);
      const tmpResult = frameRunsInBackgroundDefault;
    }
    if (!tmpResultResult) {
      tmpResultResult = frame.intent !== FrameIntent.INLINE;
    }
    if (!tmpResultResult) {
      tmpResultResult = frame.data.activityPanelMode !== ActivityPanelModes.PIP;
    }
    if (!tmpResultResult) {
      const mainFrame = FramesStore.getMainFrame();
      let id;
      if (mainFrame != null) {
        id = mainFrame.id;
      }
      tmpResultResult = id !== frame.id;
    }
    if (!tmpResultResult) {
      FramesActionCreatorsDefault.demoteMainFrame(frame.id);
      const tmpResult2 = FramesActionCreatorsDefault;
    }
    return { enabled };
  },
};
const items = [RPC_EMBEDDED_APP_SCOPE, RPC_AUTHENTICATED_SCOPE];
obj3.scope = { [RPC_SCOPE_CONFIG.ANY]: items };
obj[RPCCommands.SET_RUNS_IN_BACKGROUND] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(
  RPCCommands.SET_RUNS_IN_BACKGROUND,
  obj3,
);
const size = fn(2);
let result = size.fileFinishedImporting("modules/rpc/native/server/commands/setRunsInBackground.tsx");

export default obj;
