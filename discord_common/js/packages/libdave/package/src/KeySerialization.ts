// === Module 9234: KeySerialization ===

// Module 9234 (KeySerialization)
import _modDef9235 from "module_9235" /* 9235 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9235.fromByteArray(uint8Array);
}