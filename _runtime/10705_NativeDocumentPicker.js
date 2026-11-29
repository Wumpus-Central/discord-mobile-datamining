// === Module 10705: NativeDocumentPicker ===

// Module 10705 (NativeDocumentPicker)
import _mod10706 from "module_10706" /* 10706 */;

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod10706.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}