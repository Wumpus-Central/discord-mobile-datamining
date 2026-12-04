// === Module 6559: NativePermissionUtils ===

// Module 6559 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6560 */;
import requestPermissionCore from "requestPermissionCore" /* 6561 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6562 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6565 */;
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