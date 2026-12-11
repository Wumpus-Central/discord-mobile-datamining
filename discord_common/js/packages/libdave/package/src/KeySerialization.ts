// === Module 9342: KeySerialization ===

// Module 9342 (KeySerialization)
import _modDef9343 from "module_9343" /* 9343 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9343.fromByteArray(uint8Array);
}