// === Module 10842: NativeDocumentPicker ===

// Module 10842 (NativeDocumentPicker)
import _mod10843 from "module_10843" /* 10843 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10843.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}