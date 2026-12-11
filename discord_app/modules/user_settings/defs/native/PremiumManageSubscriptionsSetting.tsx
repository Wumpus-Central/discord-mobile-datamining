// === Module 17031: PremiumManageSubscriptionsSetting ===

// Module 17031 (PremiumManageSubscriptionsSetting)
import util from "util" /* 1113 */;
import BlockedPaymentsCountryExperiment from "BlockedPaymentsCountryExperiment" /* 10251 */;
import openBlockedPaymentsCountryActionSheetDefault from "openBlockedPaymentsCountryActionSheet" /* 10280 */;
import noop from "module_19" /* 19 */;

require = fn;
const SettingBuilders = fn(11869);
const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(util.t["z5YcJ+"]);
  },
  parent: null,
  IconComponent: fn(17032).SubscriptionIcon,
  usePreNavigationAction: function useCanNavigateToPaymentSetting() {
    return noop.useCallback(() => {
      const isPaymentsBlocked = BlockedPaymentsCountryExperiment.getIsPaymentsBlocked();
      let flag = !isPaymentsBlocked;
      if (isPaymentsBlocked) {
        openBlockedPaymentsCountryActionSheetDefault();
        flag = false;
      }
      return flag;
    }, []);
  },
  usePredicate: fn(2180).useHasPremiumSubscriptionToDisplay,
  screen: {
    route: fn(1071).UserSettingsSections.PREMIUM_MANAGE_PLAN,
    getComponent() {
      return require("PremiumManagePlanScreen").default;
    }
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/PremiumManageSubscriptionsSetting.tsx");

export default route;