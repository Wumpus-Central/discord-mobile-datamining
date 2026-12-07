// === Module 10930: NativeDocumentPicker ===

// Module 10930 (NativeDocumentPicker)
import _mod10931 from "module_10931" /* 10931 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10931.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}