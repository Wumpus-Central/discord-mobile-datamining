// === Module 11408: NativeDocumentPicker ===

// Module 11408 (NativeDocumentPicker)
import _mod11409 from "module_11409" /* 11409 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11409.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}