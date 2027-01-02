// === Module 12463: ShowSafetyToast ===

// Module 12463 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import ShieldIcon from "ShieldIcon" /* 11384 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/shared/ShowSafetyToast.native.tsx");

export function showSafetyToast(arg0) {
  ({ id, text } = arg0);
  const obj = ToastActionCreatorsDefault;
  obj.open(id, { text, icon: ShieldIcon.ShieldIcon, iconColor: "text-brand" });
}