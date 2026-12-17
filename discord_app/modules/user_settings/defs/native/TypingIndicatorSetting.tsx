// === Module 17675: TypingIndicatorSetting ===

// Module 17675 (TypingIndicatorSetting)
import util from "util" /* 1114 */;
import _modDef4456 from "module_4456" /* 4456 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5148 */;
import dismissible_content from "dismissible_content" /* 5151 */;
import DismissiblePremiumNewBadgeDefault from "DismissiblePremiumNewBadge" /* 16916 */;
import CustomTypingIndicatorNewPresetsExperiment from "CustomTypingIndicatorNewPresetsExperiment" /* 17676 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
let DismissibleBadgeUtils = fn(16917);
let closure_5 = DismissibleBadgeUtils.createDismissibleBadgePreNavigationAction(fn(5151).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE, function useCanShowLaunchBadge() {
  return !CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled;
});
DismissibleBadgeUtils = fn(16917);
let closure_6 = DismissibleBadgeUtils.createDismissibleBadgePreNavigationAction(fn(5151).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_SETTINGS_BADGE, function useCanShowNewPresetsBadge() {
  return CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled;
});
const SettingBuilders = fn(11972);
const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4456["pT+BVM"]);
  },
  parent: null,
  IconComponent: fn(17677).ChatDotsIcon,
  useTrailing() {
    const obj = CustomTypingIndicatorNewPresetsExperiment;
    const DismissibleContent = dismissible_content.DismissibleContent;
    return <tmp2 dismissibleContent={obj.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled ? DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_SETTINGS_BADGE : DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE} newPremiumStyle />;
  },
  usePreNavigationAction() {
    enabled = enabled(17676).useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled;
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