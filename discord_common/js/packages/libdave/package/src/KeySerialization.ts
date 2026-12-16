// === Module 9424: KeySerialization ===

// Module 9424 (KeySerialization)
import _modDef9425 from "module_9425" /* 9425 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/libdave/package/src/KeySerialization.ts");

export function serializeKey(uint8Array) {
  return _modDef9425.fromByteArray(uint8Array);
}