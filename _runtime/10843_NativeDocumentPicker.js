// === Module 10843: NativeDocumentPicker ===

// Module 10843 (NativeDocumentPicker)
import _mod10844 from "module_10844" /* 10844 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10844.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}