// === Module 15734: useAddProfileWidget ===

// Module 15734 (useAddProfileWidget)
import util from "util" /* 1113 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5898 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8828 */;
import useOpenProfileSettingsDefault from "useOpenProfileSettings" /* 10333 */;
import WidgetUtils from "WidgetUtils" /* 14837 */;
import UserWidgetLimits from "UserWidgetLimits" /* 14839 */;
import noop from "module_19" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const Constants = fn(8713);
({ TrackUserProfileEditActions: hasOwnProperty, UserProfileSections: closure_6 } = Constants);
const UserSettingsSections = fn(1071).UserSettingsSections;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/hooks/native/useAddProfileWidget.tsx");

export default function useAddProfileWidget() {
  const tmp = useOpenProfileSettingsDefault({ initialTab: constants2.WIDGETS });
  closure_0 = tmp;
  items = [tmp];
  return noop.useCallback((getProfileEditAnalyticsOptions) => {
    if (obj.addWidgetToPending(getProfileEditAnalyticsOptions)) {
      const obj2 = { userId: AuthenticationStore.getId(), action: constants.WIDGET_ADDED };
      const merged = Object.assign(getProfileEditAnalyticsOptions.getProfileEditAnalyticsOptions());
      const result = UserProfileAnalyticsUtils.trackUserProfileEditAction(obj2);
      const tmpResult = UserProfileAnalyticsUtils;
      ActionSheetActionCreatorsDefault.hideAllActionSheets();
      if (tmpResult3.getCurrentNavigationRouteName() !== UserSettingsSections.PROFILE_CUSTOMIZATION) {
        closure_0();
      }
      tmpResult3 = NavigationRouteUtils;
    } else {
      if (tmpResult4.isWidgetLimitReached()) {
        const obj4 = { text: null, variant: "critical" };
        const intl = util.intl;
        const obj5 = { maxWidgets: UserWidgetLimits.USER_WIDGETS_MAX_LENGTH };
        obj4.text = intl.formatToPlainString(util.t.PnKwcR, obj5);
        ToastActionCreatorsDefault.open("WIDGET_LIMIT_REACHED", obj4);
      }
      tmpResult4 = WidgetUtils;
    }
    obj = WidgetUtils;
  }, items);
};