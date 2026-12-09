// discord_app/modules/user_profile/native/TryItOutEditableTileAvatarButton.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../UserProfileSettingsStore.tsx";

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
}
