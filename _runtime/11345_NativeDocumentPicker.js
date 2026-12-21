// === Module 11345: NativeDocumentPicker ===

// Module 11345 (NativeDocumentPicker)
import _mod11346 from "module_11346" /* 11346 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11346.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}