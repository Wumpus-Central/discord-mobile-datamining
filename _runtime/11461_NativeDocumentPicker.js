// === Module 11461: NativeDocumentPicker ===

// Module 11461 (NativeDocumentPicker)
import _mod11462 from "module_11462" /* 11462 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11462.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}