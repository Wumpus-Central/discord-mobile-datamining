// === Module 17274: SelectWebBrowserSetting ===

// Module 17274 (SelectWebBrowserSetting)
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import util from "util" /* 1112 */;
import BrowserManager from "BrowserManager" /* 5888 */;
import SettingsConstants from "SettingsConstants" /* 8375 */;
import SettingBuilders from "SettingBuilders" /* 11617 */;
import size from "module_2" /* 2 */;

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
  useOptions: useWebBrowserSettingOptions
});
let result = size.fileFinishedImporting("modules/user_settings/defs/native/SelectWebBrowserSetting.tsx");

export default radio;
export { useWebBrowserSettingOptions };