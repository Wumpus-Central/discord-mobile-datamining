// === Module 11097: NativeDocumentPicker ===

// Module 11097 (NativeDocumentPicker)
import _mod11098 from "module_11098" /* 11098 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11098.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}