// discord_app/modules/user_settings/defs/native/SelectWebBrowserSetting.tsx
import ConstantsIOS from "../../../../ConstantsIOS.tsx";
import util from "../../../../intl/index.native.tsx";
import BrowserManager from "../../../links/native/BrowserManager.tsx";
import SettingsConstants from "../../core/native/SettingsConstants.tsx";
import SettingBuilders from "../../../settings/native/renderer/SettingBuilders.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

function useWebBrowserSettingOptions() {
  items = [];
  if (obj.useBrowserManagerSupportsInAppBrowser()) {
    const obj2 = { label: null, value: null };
    const intl = util.intl;
    obj2.label = intl.string(util.t.YayR6P);
    obj2.value = ConstantsIOS.WebBrowserType.IN_APP;
    items.push(obj2);
  }
  const obj3 = { label: null, value: null };
  const intl2 = util.intl;
  obj3.label = intl2.string(util.t.kEfv89);
  obj3.value = ConstantsIOS.WebBrowserType.EXTERNAL;
  items.push(obj3);
  return items;
}
const radio = SettingBuilders.createRadio({
  hideTitle: true,
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["C+DkPu"]);
  },
  parent: SettingsConstants.MobileUserSettings.WEB_BROWSER,
  useValue: function useWebBrowserSettingValue() {
    return BrowserManager.useBrowserManagerSelectedBrowser();
  },
  onValueChange: function onWebBrowserSettingValueChange(arg0) {
    const result = BrowserManager.browserManagerSelectBrowser(Number(arg0));
  },
  useOptions: useWebBrowserSettingOptions,
});
let result = size.fileFinishedImporting("modules/user_settings/defs/native/SelectWebBrowserSetting.tsx");

export default radio;
export { useWebBrowserSettingOptions };
