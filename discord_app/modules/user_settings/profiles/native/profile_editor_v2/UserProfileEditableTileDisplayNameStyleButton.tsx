// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileDisplayNameStyleButton.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../../utils/AnalyticsUtils.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const Constants = fn(1071);
({ AnalyticEvents: hasOwnProperty, UserSettingsSections: closure_6 } = Constants);
const jsx = fn(21).jsx;
const createStyles = fn(5396);
let obj2 = {
  preview: { maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8 },
};
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileDisplayNameStyleButton.tsx",
);

export default function _default(disabled) {
  ({ user, guildId } = disabled);
  const tmp = closure_8();
  const nativeStackNavigation = guildId(1509).useNativeStackNavigation();
  const obj = guildId(1509);
  const displayNameAfterSave = guildId(17054).useDisplayNameAfterSave(user, guildId);
  const obj2 = guildId(17054);
  const guildMemberOrUserPendingDisplayNameStyles = guildId(8905).useGuildMemberOrUserPendingDisplayNameStyles(
    user,
    guildId,
  );
  ({ userDisplayNameStyles, guildDisplayNameStyles, pendingDisplayNameStyles } =
    guildMemberOrUserPendingDisplayNameStyles);
  const obj3 = guildId(8905);
  let profilePreviewValue = guildId(8905).getProfilePreviewValue({
    userValue: userDisplayNameStyles,
    guildValue: guildDisplayNameStyles,
    pendingValue: pendingDisplayNameStyles,
    guildId,
  });
  items = [nativeStackNavigation, guildId];
  const callback = noop.useCallback(() => {
    AnalyticsUtilsDefault.track(constants.DISPLAY_NAME_STYLES_FROM_SETTINGS);
    nativeStackNavigation.navigate(constants2.DISPLAY_NAME_STYLES, { guildId });
  }, items);
  const obj5 = {
    variant: "growingBar",
    onPress: callback,
    disabled: disabled.disabled,
    accessibilityLabel: null,
    accessibilityValue: null,
    children: null,
  };
  const obj4 = guildId(8905);
  const intl = guildId(1114).intl;
  obj5.accessibilityLabel = intl.string(guildId(1114).t.vKBV4A);
  const tmp10 = nativeStackNavigation(17046);
  obj5.accessibilityValue = guildId(17047).getDisplayNameStyleAccessibleValue(profilePreviewValue);
  const obj7 = {
    style: tmp.preview,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj8 = {
    userId: user.id,
    userName: displayNameAfterSave,
    pendingDisplayNameStyles: null,
    ignoreDisabledStylesSetting: true,
    effectDisplayType: null,
    variant: "heading-xl/semibold",
    defaultColor: "text-muted",
    lineClamp: 1,
  };
  const obj6 = guildId(17047);
  if (profilePreviewValue == null) {
    profilePreviewValue = null;
  }
  obj8.pendingDisplayNameStyles = profilePreviewValue;
  obj8.effectDisplayType = guildId(10665).EffectDisplayType.STATIC;
  obj7.children = jsx(nativeStackNavigation(10664), {
    userId: user.id,
    userName: displayNameAfterSave,
    pendingDisplayNameStyles: null,
    ignoreDisabledStylesSetting: true,
    effectDisplayType: null,
    variant: "heading-xl/semibold",
    defaultColor: "text-muted",
    lineClamp: 1,
  });
  obj5.children = (
    <View style={tmp.preview} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {null}
    </View>
  );
  return (
    <tmp10
      variant="growingBar"
      onPress={callback}
      disabled={disabled.disabled}
      accessibilityLabel={null}
      accessibilityValue={null}
    >
      {null}
    </tmp10>
  );
}
