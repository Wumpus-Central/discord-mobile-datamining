// === Module 17414: TypingIndicatorSetting ===

// Module 17414 (TypingIndicatorSetting)
import util from "util" /* 1113 */;
import _modDef4342 from "module_4342" /* 4342 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5018 */;
import dismissible_content from "dismissible_content" /* 5021 */;
import DismissiblePremiumNewBadgeDefault from "DismissiblePremiumNewBadge" /* 16656 */;
import CustomTypingIndicatorNewPresetsExperiment from "CustomTypingIndicatorNewPresetsExperiment" /* 17415 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let DismissibleBadgeUtils = fn(16657);
let closure_5 = DismissibleBadgeUtils.createDismissibleBadgePreNavigationAction(fn(5021).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE, function useCanShowLaunchBadge() {
  return !CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled;
});
DismissibleBadgeUtils = fn(16657);
let closure_6 = DismissibleBadgeUtils.createDismissibleBadgePreNavigationAction(fn(5021).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_SETTINGS_BADGE, function useCanShowNewPresetsBadge() {
  return CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled;
});
const SettingBuilders = fn(11785);
const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4342["pT+BVM"]);
  },
  parent: null,
  IconComponent: fn(17416).ChatDotsIcon,
  useTrailing() {
    const obj = CustomTypingIndicatorNewPresetsExperiment;
    const DismissibleContent = dismissible_content.DismissibleContent;
    return <tmp2 dismissibleContent={obj.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled ? DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_SETTINGS_BADGE : DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE} newPremiumStyle />;
  },
  usePreNavigationAction() {
    enabled = enabled(17415).useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled;
    const tmp = closure_5();
    closure_1 = tmp;
    const tmp2 = closure_6();
    dependencyMap = tmp2;
    items = [enabled, tmp, tmp2];
    return noop.useCallback(() => {
      closure_1();
      closure_2();
      if (enabled) {
        UserSettingsProtoActionCreators.addDismissedContent(dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE);
      }
      return true;
    }, items);
  },
  screen: {
    route: fn(1071).UserSettingsSections.TYPING_INDICATOR,
    getComponent() {
      return require("CustomTypingIndicatorEditScreen").default;
    }
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/TypingIndicatorSetting.tsx");

export default route;