// === Module 17614: AppIconsSetting ===

// Module 17614 (AppIconsSetting)
import Constants from "Constants" /* 1071 */;
import util from "util" /* 1113 */;
import dismissible_content from "dismissible_content" /* 5036 */;
import AppIconUtils from "AppIconUtils" /* 14027 */;
import SettingsItemAppIconDefault from "SettingsItemAppIcon" /* 17615 */;
import DismissibleBadgeUtils from "DismissibleBadgeUtils" /* 16692 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const dismissibleBadgeRouteProps = DismissibleBadgeUtils.createDismissibleBadgeRouteProps(dismissible_content.DismissibleContent.CUSTOM_APP_ICONS_NEW_BADGE);
({ useTrailing, usePreNavigationAction } = dismissibleBadgeRouteProps);
const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t.N4YDao);
  },
  parent: null,
  IconComponent: SettingsItemAppIconDefault,
  useTrailing,
  usePreNavigationAction,
  usePredicate() {
    return AppIconUtils.isAppIconsSupported();
  },
  screen: {
    route: Constants.UserSettingsSections.APP_ICONS,
    getComponent() {
      return require("UserSettingsAppIcons").default;
    }
  }
});
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AppIconsSetting.tsx");

export default route;