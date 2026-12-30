// === Module 11482: NativeDocumentPicker ===

// Module 11482 (NativeDocumentPicker)
import _mod11483 from "module_11483" /* 11483 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11483.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}