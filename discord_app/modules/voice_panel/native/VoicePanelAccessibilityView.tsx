// === Module 20312: VoicePanelAccessibilityView ===

// Module 20312 (VoicePanelAccessibilityView)
import useStateFromSharedValue from "useStateFromSharedValue" /* 8992 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11760 */;
import VoicePanelPIPStateContext from "VoicePanelPIPStateContext" /* 11771 */;
import noop from "module_19" /* 19 */;

require = fn;
const VoicePanelModes = fn(11761).VoicePanelModes;
const VoicePanelPIPModes = fn(20174).VoicePanelPIPModes;
const jsx = fn(21).jsx;
let closure_7 = noop.memo(fn(5806).AccessibilityViewAnimated);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelAccessibilityView.tsx");

export default function VoicePanelAccessibilityView(pointerEvents) {
  let str = pointerEvents.pointerEvents;
  if (str === undefined) {
    str = "box-none";
  }
  let accessibilityViewIsModal = pointerEvents.accessibilityViewIsModal;
  ({ nativeID, onAccessibilityEscape } = pointerEvents);
  const merged = Object.assign(pointerEvents, Object.assign({ style: 0, pointerEvents: 0, nativeID: 0, accessibilityViewIsModal: 0, onAccessibilityEscape: 0 }));
  const pIPState = VoicePanelPIPStateContext.usePIPState();
  const obj3 = { style: pointerEvents.style, pointerEvents: str, nativeID, accessibilityViewIsModal: null, onAccessibilityEscape: null };
  const derivedStateFromSharedValue = useStateFromSharedValue.useDerivedStateFromSharedValue(noop.useContext(VoicePanelStateContextDefault).mode, (arg0) => arg0 === constants.PIP);
  if (accessibilityViewIsModal) {
    accessibilityViewIsModal = pIPState.mode !== VoicePanelPIPModes.IN_APP;
  }
  if (accessibilityViewIsModal) {
    accessibilityViewIsModal = !derivedStateFromSharedValue;
  }
  obj3.accessibilityViewIsModal = accessibilityViewIsModal;
  obj3.onAccessibilityEscape = onAccessibilityEscape;
  const merged1 = Object.assign(merged);
  return <closure_7 style={pointerEvents.style} pointerEvents={str} nativeID={nativeID} accessibilityViewIsModal={null} onAccessibilityEscape={null} />;
};