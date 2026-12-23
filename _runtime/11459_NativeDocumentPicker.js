// _runtime/11459_NativeDocumentPicker.js
import _mod11460 from "metro/11460__.js";

require = arg1;
const dependencyMap = arg6;

export function isKnownType(kind) {
  ({ kind, value } = kind);
  const NativeDocumentPicker = _mod11460.NativeDocumentPicker;
  return NativeDocumentPicker.isKnownType(kind, value);
}
