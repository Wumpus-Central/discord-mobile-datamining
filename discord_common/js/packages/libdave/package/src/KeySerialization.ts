// === Module 9270: KeySerialization ===

// Module 9270 (KeySerialization)
import _modDef9271 from "module_9271" /* 9271 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9271.fromByteArray(uint8Array);
}