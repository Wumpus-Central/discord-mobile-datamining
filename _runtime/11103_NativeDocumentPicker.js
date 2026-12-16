// === Module 11103: NativeDocumentPicker ===

// Module 11103 (NativeDocumentPicker)
import _mod11104 from "module_11104" /* 11104 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11104.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}