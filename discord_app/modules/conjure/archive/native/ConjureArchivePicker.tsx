// discord_app/modules/conjure/archive/native/ConjureArchivePicker.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import FilePickerUtils from "../../../../utils/native/FilePickerUtils.tsx";
import ConjureAttachmentTypes from "../../chat/ConjureAttachmentTypes.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_5 = async function _pickConjureArchive() {
  await FilePickerUtils.handleDocumentSelection({ pickMultiple: false, extensions });
  closure_130_0 = value;
  if (closure_130_0 != null) {
    const first = closure_130_0[0];
  }
  closure_130_1 = first;
  if (null == closure_130_1) {
    return null;
  }
  let str3 = "application/octet-stream";
  if (null != closure_130_1.type) {
    str3 = "application/octet-stream";
    if ("" !== closure_130_1.type) {
      str3 = closure_130_1.type;
    }
  }
  closure_130_2 = str3;
  value = {};
  const _fetch = fetch;
  await fetch(closure_130_1.uri);
  await value.blob();
  value.bytes = value;
  let name = closure_130_1.name;
  if (name == null) {
    name = "archive.zip";
  }
  value.name = name;
  value.contentType = closure_130_2;
  return value;
};
let closure_4 = ["zip", "tar", "gz", "tgz", "bz2", "xz"];
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/archive/native/ConjureArchivePicker.tsx");

export function pickConjureArchive() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function describeConjureArchiveRejection(bytes) {
  let formatToPlainStringResult = null;
  if (!obj.isConjureAttachmentWithinLimit(bytes.bytes.size, bytes.contentType)) {
    const intl = util.intl;
    const obj2 = { size: null };
    const tmpResult = ConjureAttachmentTypes;
    obj2.size = tmpResult.formatConjureAttachmentLimit(
      ConjureAttachmentTypes.conjureAttachmentLimit(bytes.contentType),
    );
    formatToPlainStringResult = intl.formatToPlainString(_modDef4381.ThxcOX, obj2);
    const tmpResult2 = ConjureAttachmentTypes;
  }
  return formatToPlainStringResult;
}
