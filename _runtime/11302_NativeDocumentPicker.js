// === Module 11302: NativeDocumentPicker ===

// Module 11302 (NativeDocumentPicker)
import _mod11303 from "module_11303" /* 11303 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11303.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}