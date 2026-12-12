// === Module 11019: NativeDocumentPicker ===

// Module 11019 (NativeDocumentPicker)
import _mod11020 from "module_11020" /* 11020 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11020.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}