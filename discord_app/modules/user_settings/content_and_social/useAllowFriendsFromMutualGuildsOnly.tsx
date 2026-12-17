// === Module 18301: useAllowFriendsFromMutualGuildsOnly ===

// Module 18301 (useAllowFriendsFromMutualGuildsOnly)
import UserSettingsUtils from "UserSettingsUtils" /* 7450 */;
import noop from "module_19" /* 19 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/content_and_social/useAllowFriendsFromMutualGuildsOnly.tsx");

export function useAllowFriendsFromMutualGuildsOnly() {
  const FriendSourceFlagsSetting = setting(5143).FriendSourceFlagsSetting;
  setting = FriendSourceFlagsSetting.useSetting();
  items = [setting];
  const memo = noop.useMemo(() => UserSettingsUtils.computeFlags(setting), items);
  return memo.mutualGuilds && !memo.all;
}