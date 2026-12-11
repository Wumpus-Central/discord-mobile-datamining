// === Module 11006: NativeDocumentPicker ===

// Module 11006 (NativeDocumentPicker)
import _mod11007 from "module_11007" /* 11007 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11007.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}