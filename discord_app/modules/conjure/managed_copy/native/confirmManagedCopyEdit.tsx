// discord_app/modules/conjure/managed_copy/native/confirmManagedCopyEdit.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4497 from "../../intl/ConjureUntranslated.messages.js";
import AlertModal from "../../../../design/components/AlertModal/native/AlertModal.native.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

let c3 = false;
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/confirmManagedCopyEdit.tsx");

export default function confirmManagedCopyEdit(onConfirm) {
  if (!c3) {
    c3 = true;
    const obj2 = {
      key: "conjure-managed-copy-edit-confirm",
      title: null,
      content: null,
      confirmText: null,
      cancelText: null,
      variant: "primary",
      onConfirm: null,
      onCloseCallback: null,
    };
    const intl = util.intl;
    obj2.title = intl.string(_modDef4497["5+rrdk"]);
    const intl2 = util.intl;
    obj2.content = intl2.string(_modDef4497.vroUpo);
    const intl3 = util.intl;
    obj2.confirmText = intl3.string(_modDef4497.m6iDSK);
    const intl4 = util.intl;
    obj2.cancelText = intl4.string(util.t["ETE/oC"]);
    obj2.onConfirm = onConfirm;
    obj2.onCloseCallback = function onCloseCallback() {
      c3 = false;
    };
    AlertModal.showConfirmModal(obj2);
  }
}
