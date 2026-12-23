// === Module 11459: NativeDocumentPicker ===

// Module 11459 (NativeDocumentPicker)
import _mod11460 from "module_11460" /* 11460 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11460.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}