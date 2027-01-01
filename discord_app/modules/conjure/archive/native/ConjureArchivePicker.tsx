// discord_app/modules/conjure/archive/native/ConjureArchivePicker.tsx
import FilePickerUtils from "../../../../utils/native/FilePickerUtils.tsx";
import conjureArchiveLimits from "../conjureArchiveLimits.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let closure_3 = async function _pickConjureArchive() {
  closure_3 = tmp2;
  const obj4 = { pickMultiple: false, extensions: null };
  closure_0 = 0;
  items = [];
  closure_0 = HermesBuiltin.arraySpread(conjureArchiveLimits.CONJURE_IMPORT_ARCHIVE_EXTENSIONS, closure_0);
  obj4.extensions = items;
  await FilePickerUtils.handleDocumentSelection(obj4);
  closure_131_0 = value;
  if (closure_131_0 != null) {
    const first = closure_131_0[0];
  }
  closure_131_1 = first;
  if (null == closure_131_1) {
    return null;
  }
  let str3 = "application/octet-stream";
  if (null != closure_131_1.type) {
    str3 = "application/octet-stream";
    if ("" !== closure_131_1.type) {
      str3 = closure_131_1.type;
    }
  }
  closure_131_2 = str3;
  value = {};
  const _fetch = fetch;
  await fetch(closure_131_1.uri);
  await value.blob();
  value.bytes = value;
  let name = closure_131_1.name;
  if (name == null) {
    name = "archive.zip";
  }
  value.name = name;
  value.contentType = closure_131_2;
  return value;
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/archive/native/ConjureArchivePicker.tsx");

export function pickConjureArchive() {
  const self = this;
  const apply = closure_3.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function describeConjureArchiveRejection(bytes) {
  return conjureArchiveLimits.describeConjureArchiveSizeRejection(bytes.bytes.size);
}
