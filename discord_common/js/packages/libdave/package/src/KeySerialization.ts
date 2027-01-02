// === Module 9545: KeySerialization ===

// Module 9545 (KeySerialization)
import _modDef9546 from "module_9546" /* 9546 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9546.fromByteArray(uint8Array);
}