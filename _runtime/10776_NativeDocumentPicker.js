// === Module 10776: NativeDocumentPicker ===

// Module 10776 (NativeDocumentPicker)
import _mod10777 from "module_10777" /* 10777 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10777.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}