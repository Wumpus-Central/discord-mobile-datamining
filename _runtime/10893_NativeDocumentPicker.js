// === Module 10893: NativeDocumentPicker ===

// Module 10893 (NativeDocumentPicker)
import _mod10894 from "module_10894" /* 10894 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10894.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}