// === Module 11626: useUserProfileEmbedUsers ===

// Module 11626 (useUserProfileEmbedUsers)
import UserProfileEmbedUsers from "UserProfileEmbedUsers" /* 11627 */;
import noop from "module_19" /* 19 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1232 */;
import ChannelStore from "ChannelStore" /* 5000 */;
import GuildMemberStore from "GuildMemberStore" /* 5063 */;
import RelationshipStore from "RelationshipStore" /* 5093 */;
import UserStore from "UserStore" /* 1388 */;
import UserProfileStore from "UserProfileStore" /* 7748 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/useUserProfileEmbedUsers.tsx");

export default function useUserProfileEmbedUsers(arg0, arg1, arg2) {
  _require = arg0;
  dependencyMap = arg1;
  noop = arg2;
  items = [arg0];
  const memo = noop.useMemo(() => UserProfileEmbedUsers.collectUserProfileEmbedUserIds(closure_0), items);
  const items1 = [require("ApexExperiment").ApexExperimentStore, UserStore, UserProfileStore, GuildMemberStore, ChannelStore, RelationshipStore, memo];
  const items2 = [memo, arg1, arg2];
  return require("initialize").useStateFromStores(items1, () => {
    if (memo.length > 0) {
      if (obj.getIsUserProfileEmbedRenderingMobileEnabled("Messages")) {
        let NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.getUserProfileEmbedUsers(tmp, closure_1, closure_2);
      }
      return NO_USER_PROFILE_EMBED_USERS;
    }
    NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_USERS;
  }, items2, require("UserProfileEmbedUsers").areUserProfileEmbedUsersEqual);
};