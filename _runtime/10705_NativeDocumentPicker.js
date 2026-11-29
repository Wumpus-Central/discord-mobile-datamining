// _runtime/10705_NativeDocumentPicker.js
import _mod10706 from "metro/10706__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10706.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
