// === Module 11105: NativeDocumentPicker ===

// Module 11105 (NativeDocumentPicker)
import _mod11106 from "module_11106" /* 11106 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11106.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}