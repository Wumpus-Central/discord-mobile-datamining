// === Module 12224: ShowSafetyToast ===

// Module 12224 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import ShieldIcon from "ShieldIcon" /* 11335 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/shared/ShowSafetyToast.native.tsx");

export function showSafetyToast(arg0) {
  ({ id, text } = arg0);
  const obj = ToastActionCreatorsDefault;
  obj.open(id, { text, icon: ShieldIcon.ShieldIcon, iconColor: "text-brand" });
}