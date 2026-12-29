// === Module 11464: NativeDocumentPicker ===

// Module 11464 (NativeDocumentPicker)
import _mod11465 from "module_11465" /* 11465 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11465.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}