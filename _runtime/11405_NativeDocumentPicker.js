// === Module 11405: NativeDocumentPicker ===

// Module 11405 (NativeDocumentPicker)
import _mod11406 from "module_11406" /* 11406 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11406.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}