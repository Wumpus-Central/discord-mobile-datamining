// === Module 21396: UserSettingsNativeBridgeManager ===

// Module 21396 (UserSettingsNativeBridgeManager)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import NativeUserDefaultsModuleDefault from "NativeUserDefaultsModule" /* 10034 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;

require = fn;
const prototype = function UserSettingsNativeBridgeManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.saveExplicitContentSettingsToDisk = PlatformUtils.isIOS() ? (() => {
    settings = settings.settings;
    if (settings != null) {
      const textAndImages = settings.textAndImages;
      if (textAndImages != null) {
        const explicitContentSettings = textAndImages.explicitContentSettings;
      }
    }
    const obj = NativeUserDefaultsModuleDefault;
    if (obj != null) {
      const _JSON = JSON;
      let json = JSON.stringify(explicitContentSettings);
      if (json == null) {
        json = null;
      }
      const result = obj.setExplicitContentSettingsJSONString(json);
    }
  }) : (() => {

  });
  applyArgumentsResult.actions = { POST_CONNECTION_OPEN: applyArgumentsResult.saveExplicitContentSettingsToDisk, USER_SETTINGS_PROTO_UPDATE: applyArgumentsResult.saveExplicitContentSettingsToDisk };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {
}
const prototype1 = new prototype();
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/privacy_and_safety/native/UserSettingsNativeBridgeManager.tsx");

export default prototype1;