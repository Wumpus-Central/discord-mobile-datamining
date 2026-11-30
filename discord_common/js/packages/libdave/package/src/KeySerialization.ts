// === Module 8680: KeySerialization ===

// Module 8680 (KeySerialization)
import _modDef8681 from "module_8681" /* 8681 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef8681.fromByteArray(uint8Array);
}