// discord_app/modules/voice_panel/native/pip/VoicePanelPIPStateContext.tsx
import noop from "../../../../../_runtime/metro/00019__.js";

let size = {
  id: "fileFinishedImporting",
  mode: "AnalyticEvents",
  width: false,
  height: null,
  containerHeight: "body-xs/medium",
  showSecondaryPIP: "text-default",
  scale: null,
};
const ReanimatedHelperTypes = fn(7610);
size.scale = ReanimatedHelperTypes.createFakeSharedValue(1);
const context = noop.createContext(size);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIPStateContext.tsx");

export const VoicePanelPIPStateContext = context;
export function usePIPState() {
  return noop.useContext(context);
}
