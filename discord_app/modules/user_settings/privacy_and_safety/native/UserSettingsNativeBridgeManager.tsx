// discord_app/modules/user_settings/privacy_and_safety/native/UserSettingsNativeBridgeManager.tsx
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import NativeUserDefaultsModuleDefault from "../../../../../discord_common/js/packages/rtn-codegen/js/NativeUserDefaultsModule.tsx";
import UserSettingsProtoStore from "../../UserSettingsProtoStore.tsx";
import AutomaticLifecycleManager from "../../../../lib/AutomaticLifecycleManager.tsx";

require = fn;
const prototype = function UserSettingsNativeBridgeManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.saveExplicitContentSettingsToDisk = PlatformUtils.isIOS()
    ? () => {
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
      }
    : () => {};
  applyArgumentsResult.actions = {
    POST_CONNECTION_OPEN: applyArgumentsResult.saveExplicitContentSettingsToDisk,
    USER_SETTINGS_PROTO_UPDATE: applyArgumentsResult.saveExplicitContentSettingsToDisk,
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {}
const prototype1 = new prototype();
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/privacy_and_safety/native/UserSettingsNativeBridgeManager.tsx",
);

export default prototype1;
