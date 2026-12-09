// === Module 10958: NativeDocumentPicker ===

// Module 10958 (NativeDocumentPicker)
import _mod10959 from "module_10959" /* 10959 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10959.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}