// === Module 10995: NativeDocumentPicker ===

// Module 10995 (NativeDocumentPicker)
import _mod10996 from "module_10996" /* 10996 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10996.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}