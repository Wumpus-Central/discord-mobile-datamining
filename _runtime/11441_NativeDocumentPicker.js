// === Module 11441: NativeDocumentPicker ===

// Module 11441 (NativeDocumentPicker)
import _mod11442 from "module_11442" /* 11442 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11442.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}