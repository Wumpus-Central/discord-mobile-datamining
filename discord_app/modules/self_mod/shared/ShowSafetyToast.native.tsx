// === Module 11884: ShowSafetyToast ===

// Module 11884 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6037 */;
import ShieldIcon from "ShieldIcon" /* 10984 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/shared/ShowSafetyToast.native.tsx");

export function showSafetyToast(arg0) {
  ({ id, text } = arg0);
  const obj = ToastActionCreatorsDefault;
  obj.open(id, { text, icon: ShieldIcon.ShieldIcon, iconColor: "text-brand" });
}