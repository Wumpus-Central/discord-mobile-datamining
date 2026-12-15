// === Module 9418: KeySerialization ===

// Module 9418 (KeySerialization)
import _modDef9419 from "module_9419" /* 9419 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9419.fromByteArray(uint8Array);
}