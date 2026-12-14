// _runtime/11026_NativeDocumentPicker.js
import _mod11027 from "metro/11027__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11027.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
