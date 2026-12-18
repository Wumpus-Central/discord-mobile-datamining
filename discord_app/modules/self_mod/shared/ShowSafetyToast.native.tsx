// === Module 11905: ShowSafetyToast ===

// Module 11905 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6046 */;
import ShieldIcon from "ShieldIcon" /* 11005 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/shared/ShowSafetyToast.native.tsx");

export function showSafetyToast(arg0) {
  ({ id, text } = arg0);
  const obj = ToastActionCreatorsDefault;
  obj.open(id, { text, icon: ShieldIcon.ShieldIcon, iconColor: "text-brand" });
}