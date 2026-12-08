// === Module 5596: isBluetoothHardwareId ===

// Module 5596 (isBluetoothHardwareId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/isBluetoothHardwareId.tsx");

export default function isBluetoothHardwareId(arg0) {
  let isMatch = null != arg0;
  if (isMatch) {
    isMatch = /^(?:BTHENUM|BTHHFENUM|BTHLEDEVICE|BTHLE)\\/i.test(arg0);
    const obj = /^(?:BTHENUM|BTHHFENUM|BTHLEDEVICE|BTHLE)\\/i;
  }
  return isMatch;
};