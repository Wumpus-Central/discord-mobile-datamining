// === Module 6656: NativePermissionUtils ===

// Module 6656 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6657 */;
import requestPermissionCore from "requestPermissionCore" /* 6658 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6659 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6662 */;
import size from "module_2" /* 2 */;

const ProcessArgs = ProcessArgs2.ProcessArgs;
if (ProcessArgs.isDiscordTestSet()) {
  let _default = requestPermissionCore.default;
} else {
  _default = mobile_NativePermissionUtils.default;
}
const result = size.fileFinishedImporting("modules/native_permissions/NativePermissionUtils.tsx");

export default _default;
export const NativePermissionsRequestOptions = NativePermissionBaseUtils.NativePermissionsRequestOptions;