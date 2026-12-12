// discord_app/modules/user_profile/hooks/native/useAddProfileWidget.tsx
import util from "../../../../intl/index.native.tsx";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import UserProfileAnalyticsUtils from "../../UserProfileAnalyticsUtils.tsx";
import useOpenProfileSettingsDefault from "../../../profile_customization/useOpenProfileSettings.tsx";
import WidgetUtils from "../../WidgetUtils.tsx";
import UserWidgetLimits from "../../../../../discord_common/js/shared/shared-constants/UserWidgetLimits.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../../stores/AuthenticationStore.tsx";

require = fn;
const Constants = fn(8790);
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
}
