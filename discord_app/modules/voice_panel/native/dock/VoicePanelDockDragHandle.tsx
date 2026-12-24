// discord_app/modules/voice_panel/native/dock/VoicePanelDockDragHandle.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1662 from "../../../../../_runtime/metro/01662__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const VoicePanelDockConstants = fn(12141);
({ DOCK_DRAG_HANDLE_TOP, DOCK_DRAG_HANDLE_WIDTH } = VoicePanelDockConstants);
const jsx = fn(21).jsx;
const createStyles = fn(5398);
const obj2 = { dragHandle: null };
let size = {
  position: "absolute",
  top: DOCK_DRAG_HANDLE_TOP,
  alignSelf: "center",
  width: DOCK_DRAG_HANDLE_WIDTH,
  height: nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
};
obj2.dragHandle = size;
let closure_3 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockDragHandle.tsx");

export default function VoicePanelDockDragHandle(style) {
  const obj = { style: null, pointerEvents: "none" };
  items = [closure_3().dragHandle, style.style];
  obj.style = items;
  return jsx(_modDef1662.View, { style: null, pointerEvents: "none" });
}
