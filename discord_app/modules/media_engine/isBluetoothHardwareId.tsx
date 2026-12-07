// discord_app/modules/media_engine/isBluetoothHardwareId.tsx
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/media_engine/isBluetoothHardwareId.tsx");

export default function isBluetoothHardwareId(arg0) {
  let isMatch = null != arg0;
  if (isMatch) {
    isMatch = /^(?:BTHENUM|BTHHFENUM|BTHLEDEVICE|BTHLE)\\/i.test(arg0);
    const obj = /^(?:BTHENUM|BTHHFENUM|BTHLEDEVICE|BTHLE)\\/i;
  }
  return isMatch;
}
