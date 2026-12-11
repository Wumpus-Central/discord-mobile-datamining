// _runtime/11006_NativeDocumentPicker.js
import _mod11007 from "metro/11007__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11007.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
