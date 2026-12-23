// === Module 9540: KeySerialization ===

// Module 9540 (KeySerialization)
import _modDef9541 from "module_9541" /* 9541 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9541.fromByteArray(uint8Array);
}