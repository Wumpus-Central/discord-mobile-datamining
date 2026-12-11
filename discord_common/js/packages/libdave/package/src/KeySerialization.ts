// === Module 9331: KeySerialization ===

// Module 9331 (KeySerialization)
import _modDef9332 from "module_9332" /* 9332 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9332.fromByteArray(uint8Array);
}