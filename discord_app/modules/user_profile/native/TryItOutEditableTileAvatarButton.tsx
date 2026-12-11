// discord_app/modules/user_profile/native/TryItOutEditableTileAvatarButton.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import UserProfileEditingAccessibilityUtils from "../UserProfileEditingAccessibilityUtils.tsx";
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserProfileSettingsStore from "../UserProfileSettingsStore.tsx";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileAvatarButton.tsx");

export default function TryItOutEditableTileAvatarButton(user) {
  user = user.user;
  items = [UserProfileSettingsStore];
  const stateFromStoresObject = initialize.useStateFromStoresObject(items, () => {
    const tryItOutAvatar = UserProfileSettingsStore.getTryItOutChanges().tryItOutAvatar;
    let pendingAvatar = tryItOutAvatar;
    if (tryItOutAvatar == null) {
      pendingAvatar = UserProfileSettingsStore.getPendingChanges().pendingAvatar;
    }
    return { avatarChange: pendingAvatar, enableSpinAnimation: null == tryItOutAvatar };
  });
  const avatarChange = stateFromStoresObject.avatarChange;
  const obj2 = { user, avatarChange, accessibilityValue: null, onPress: null, enableSpinAnimation: null };
  obj2.accessibilityValue = UserProfileEditingAccessibilityUtils.getAvatarAccessibleValue(avatarChange, user.avatar);
  obj2.onPress = user.onPress;
  obj2.enableSpinAnimation = stateFromStoresObject.enableSpinAnimation;
  return (
    <tmp2 user={user} avatarChange={avatarChange} accessibilityValue={null} onPress={null} enableSpinAnimation={null} />
  );
}
