// === Module 16588: TryItOutEditableTileAvatarButton ===

// Module 16588 (TryItOutEditableTileAvatarButton)
import initialize from "initialize" /* 504 */;
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton" /* 16523 */;
import noop from "module_19" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8664 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileAvatarButton.tsx");

export default function TryItOutEditableTileAvatarButton(arg0) {
  ({ user, onPress } = arg0);
  items = [UserProfileSettingsStore];
  const stateFromStoresObject = initialize.useStateFromStoresObject(items, () => {
    const tryItOutAvatar = UserProfileSettingsStore.getTryItOutChanges().tryItOutAvatar;
    let pendingAvatar = tryItOutAvatar;
    if (tryItOutAvatar == null) {
      pendingAvatar = UserProfileSettingsStore.getPendingChanges().pendingAvatar;
    }
    return { avatarChange: pendingAvatar, enableSpinAnimation: null == tryItOutAvatar };
  });
  ({ avatarChange, enableSpinAnimation } = stateFromStoresObject);
  return jsx(EditableTileAvatarButtonDefault, { user, avatarChange, onPress, enableSpinAnimation });
};