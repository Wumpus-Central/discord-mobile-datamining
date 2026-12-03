// === Module 10772: NativeDocumentPicker ===

// Module 10772 (NativeDocumentPicker)
import _mod10773 from "module_10773" /* 10773 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10773.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}