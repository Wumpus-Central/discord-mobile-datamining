// === Module 11872: ShowSafetyToast ===

// Module 11872 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
import ShieldIcon from "ShieldIcon" /* 10972 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/shared/ShowSafetyToast.native.tsx");

export function showSafetyToast(arg0) {
  ({ id, text } = arg0);
  const obj = ToastActionCreatorsDefault;
  obj.open(id, { text, icon: ShieldIcon.ShieldIcon, iconColor: "text-brand" });
}