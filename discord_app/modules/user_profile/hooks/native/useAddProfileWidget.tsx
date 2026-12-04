// === Module 15663: useAddProfileWidget ===

// Module 15663 (useAddProfileWidget)
import util from "util" /* 1113 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8856 */;
import useOpenProfileSettingsDefault from "useOpenProfileSettings" /* 10282 */;
import WidgetUtils from "WidgetUtils" /* 14771 */;
import UserWidgetLimits from "UserWidgetLimits" /* 14773 */;
import noop from "module_19" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const Constants = fn(8741);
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