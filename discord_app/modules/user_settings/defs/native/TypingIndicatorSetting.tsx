// discord_app/modules/user_settings/defs/native/TypingIndicatorSetting.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4347 from "../../../custom_typing_indicator/intl/CustomTypingIndicator.messages.js";
import UserSettingsProtoActionCreators from "../../UserSettingsProtoActionCreators.tsx";
import dismissible_content from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import DismissiblePremiumNewBadgeDefault from "DismissiblePremiumNewBadge.tsx";
import CustomTypingIndicatorNewPresetsExperiment from "../../../custom_typing_indicator/CustomTypingIndicatorNewPresetsExperiment.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
let DismissibleBadgeUtils = fn(16692);
let closure_5 = DismissibleBadgeUtils.createDismissibleBadgePreNavigationAction(
  fn(5036).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE,
  function useCanShowLaunchBadge() {
    return !CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting")
      .enabled;
  },
);
DismissibleBadgeUtils = fn(16692);
let closure_6 = DismissibleBadgeUtils.createDismissibleBadgePreNavigationAction(
  fn(5036).DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_SETTINGS_BADGE,
  function useCanShowNewPresetsBadge() {
    return CustomTypingIndicatorNewPresetsExperiment.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting")
      .enabled;
  },
);
const SettingBuilders = fn(11818);
const route = SettingBuilders.createRoute({
  useTitle() {
    const intl = util.intl;
    return intl.string(_modDef4347["pT+BVM"]);
  },
  parent: null,
  IconComponent: fn(17438).ChatDotsIcon,
  useTrailing() {
    const obj = CustomTypingIndicatorNewPresetsExperiment;
    const DismissibleContent = dismissible_content.DismissibleContent;
    return (
      <tmp2
        dismissibleContent={
          obj.useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled
            ? DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_SETTINGS_BADGE
            : DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE
        }
        newPremiumStyle
      />
    );
  },
  usePreNavigationAction() {
    enabled = enabled(17437).useCustomTypingIndicatorNewPresetsConfig("TypingIndicatorSetting").enabled;
    const tmp = closure_5();
    closure_1 = tmp;
    const tmp2 = closure_6();
    dependencyMap = tmp2;
    items = [enabled, tmp, tmp2];
    return noop.useCallback(() => {
      closure_1();
      closure_2();
      if (enabled) {
        UserSettingsProtoActionCreators.addDismissedContent(
          dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_BADGE_PROFILE_PAGE,
        );
      }
      return true;
    }, items);
  },
  screen: {
    route: fn(1071).UserSettingsSections.TYPING_INDICATOR,
    getComponent() {
      return require("CustomTypingIndicatorEditScreen").default;
    },
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/TypingIndicatorSetting.tsx");

export default route;
