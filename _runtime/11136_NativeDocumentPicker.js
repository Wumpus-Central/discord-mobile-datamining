// === Module 11136: NativeDocumentPicker ===

// Module 11136 (NativeDocumentPicker)
import _mod11137 from "module_11137" /* 11137 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11137.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}