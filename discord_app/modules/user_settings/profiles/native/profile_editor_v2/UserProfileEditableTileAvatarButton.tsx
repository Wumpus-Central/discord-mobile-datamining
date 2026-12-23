// === Module 17049: UserProfileEditableTileAvatarButton ===

// Module 17049 (UserProfileEditableTileAvatarButton)
import noop from "module_19" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8897 */;
import GuildMemberStore from "GuildMemberStore" /* 5309 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarButton.tsx");

export default function UserProfileEditableTileAvatarButton(disabled) {
  ({ user, guildId } = disabled);
  const tmp = guildId(7832);
  items = [UserProfileSettingsStore, GuildMemberStore];
  const items1 = [guildId, user];
  const stateFromStoresObject = user(504).useStateFromStoresObject(items, () => {
    const obj = { pendingAvatar: UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatar, currentProfileAvatarHash: null };
    if (null != guildId) {
      const member = GuildMemberStore.getMember(guildId, user.id);
      let avatar1;
      if (member != null) {
        avatar1 = member.avatar;
      }
      let avatar = avatar1;
    } else {
      avatar = user.avatar;
    }
    obj.currentProfileAvatarHash = avatar;
    return obj;
  }, items1);
  ({ pendingAvatar, currentProfileAvatarHash } = stateFromStoresObject);
  let obj = user(504);
  const accessibilityValue = user(17047).getAvatarAccessibleValue(avatarChange, currentProfileAvatarHash);
  const onPress = guildId(17050)({ user, guildId, analyticsLocations: tmp(guildId(7859).EDIT_AVATAR).analyticsLocations, isTryItOut: false, isUserProfileEditingRefresh: true });
  return jsx(guildId(17051), { user, guildId, avatarChange, accessibilityValue, onPress, disabled: disabled.disabled });
};