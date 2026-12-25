// === Module 1382: ClientInfoUtils ===

// Module 1382 (ClientInfoUtils)
import NativeClientInfoModuleDefault from "NativeClientInfoModule" /* 1361 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/native/ClientInfoUtils.tsx");

export function getConstants() {
  return NativeClientInfoModuleDefault.getConstants();
}
export function getBuildNumberLabel() {
  items = ["0", "123456", "1234567890"];
  let str = "36120500000000";
  if (items.includes("36120500000000")) {
    const _HermesInternal = HermesInternal;
    str = "dev (" + "36120500000000" + ")";
  }
  return str;
}