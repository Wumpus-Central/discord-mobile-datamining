// === Module 10940: NativeDocumentPicker ===

// Module 10940 (NativeDocumentPicker)
import _mod10941 from "module_10941" /* 10941 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10941.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}