// === Module 9538: KeySerialization ===

// Module 9538 (KeySerialization)
import _modDef9539 from "module_9539" /* 9539 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9539.fromByteArray(uint8Array);
}