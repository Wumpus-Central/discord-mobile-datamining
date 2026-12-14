// === Module 11026: NativeDocumentPicker ===

// Module 11026 (NativeDocumentPicker)
import _mod11027 from "module_11027" /* 11027 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11027.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}