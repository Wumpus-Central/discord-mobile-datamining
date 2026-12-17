// === Module 11115: NativeDocumentPicker ===

// Module 11115 (NativeDocumentPicker)
import _mod11116 from "module_11116" /* 11116 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11116.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}