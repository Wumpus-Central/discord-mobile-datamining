// === Module 9542: KeySerialization ===

// Module 9542 (KeySerialization)
import _modDef9543 from "module_9543" /* 9543 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9543.fromByteArray(uint8Array);
}