// === Module 9279: KeySerialization ===

// Module 9279 (KeySerialization)
import _modDef9280 from "module_9280" /* 9280 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9280.fromByteArray(uint8Array);
}