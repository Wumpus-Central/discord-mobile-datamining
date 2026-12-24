// === Module 15131: openConjureDevicePermissionSettings ===

// Module 15131 (openConjureDevicePermissionSettings)
import asyncRequireImpl from "asyncRequireImpl" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ConjureDevicePermissionSettingsSheet from "ConjureDevicePermissionSettingsSheet" /* 15132 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/device_permissions/openConjureDevicePermissionSettings.native.tsx");

export default function _default(arg0) {
  ({ applicationId, appName } = arg0);
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequireImpl(15132, dependencyMap.paths), ConjureDevicePermissionSettingsSheet.CONJURE_DEVICE_PERMISSION_SETTINGS_SHEET_KEY, { applicationId, appName });
};