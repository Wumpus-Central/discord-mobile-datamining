// === Module 16521: UserProfileEditableTileAvatarButton ===

// Module 16521 (UserProfileEditableTileAvatarButton)
import initialize from "initialize" /* 504 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7627 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7654 */;
import useOpenChangeAvatarActionSheetDefault from "useOpenChangeAvatarActionSheet" /* 16522 */;
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton" /* 16523 */;
import noop from "module_19" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8664 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarButton.tsx");

export default function UserProfileEditableTileAvatarButton(disabled) {
  const user = disabled.user;
  const tmp = useAnalyticsLocationsDefault;
  items = [UserProfileSettingsStore];
  const avatarChange = initialize.useStateFromStores(items, () => pendingChanges.getPendingChanges().pendingAvatar);
  const onPress = useOpenChangeAvatarActionSheetDefault({ user, analyticsLocations: tmp(AnalyticsLocationDefault.EDIT_AVATAR).analyticsLocations, isTryItOut: false });
  return jsx(EditableTileAvatarButtonDefault, { user, avatarChange, onPress, disabled: disabled.disabled });
};