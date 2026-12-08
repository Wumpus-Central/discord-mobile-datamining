// === Module 11604: VoicePanelPIPStateContext ===

// Module 11604 (VoicePanelPIPStateContext)
import noop from "module_19" /* 19 */;

let size = { id: "fill", mode: "AnalyticEvents", width: false, height: null, containerHeight: "body-xs/medium", showSecondaryPIP: "text-default", scale: null };
const ReanimatedHelperTypes = fn(7390);
size.scale = ReanimatedHelperTypes.createFakeSharedValue(1);
const context = noop.createContext(size);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIPStateContext.tsx");

export const VoicePanelPIPStateContext = context;
export function usePIPState() {
  return noop.useContext(context);
}