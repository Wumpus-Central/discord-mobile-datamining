// === Module 11558: VoicePanelPIPStateContext ===

// Module 11558 (VoicePanelPIPStateContext)
import noop from "module_19" /* 19 */;

let size = { id: "find", mode: "AnalyticEvents", width: false, height: null, containerHeight: "yes", showSecondaryPIP: null, scale: "\u{1F3C4}\u{1F3FB}\u200D\u2640\uFE0F" };
const ReanimatedHelperTypes = fn(7386);
size.scale = ReanimatedHelperTypes.createFakeSharedValue(1);
const context = noop.createContext(size);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIPStateContext.tsx");

export const VoicePanelPIPStateContext = context;
export function usePIPState() {
  return noop.useContext(context);
}