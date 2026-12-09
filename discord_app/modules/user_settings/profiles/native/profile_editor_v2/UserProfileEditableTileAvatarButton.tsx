// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarButton.tsx
import initialize from "../../../../../../discord_common/js/packages/flux/index.tsx";
import useAnalyticsLocationsDefault from "../../../../app_analytics/useAnalyticsLocations.tsx";
import AnalyticsLocationDefault from "../../../../app_analytics/AnalyticsLocation.tsx";
import useOpenChangeAvatarActionSheetDefault from "../../../../user_profile/hooks/native/useOpenChangeAvatarActionSheet.tsx";
import EditableTileAvatarButtonDefault from "../../../../user_profile/native/EditableTileAvatarButton.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarButton.tsx",
);

export default function UserProfileEditableTileAvatarButton(disabled) {
  const user = disabled.user;
  const tmp = useAnalyticsLocationsDefault;
  items = [UserProfileSettingsStore];
  const avatarChange = initialize.useStateFromStores(items, () => pendingChanges.getPendingChanges().pendingAvatar);
  const onPress = useOpenChangeAvatarActionSheetDefault({
    user,
    analyticsLocations: tmp(AnalyticsLocationDefault.EDIT_AVATAR).analyticsLocations,
    isTryItOut: false,
  });
  return jsx(EditableTileAvatarButtonDefault, { user, avatarChange, onPress, disabled: disabled.disabled });
}
