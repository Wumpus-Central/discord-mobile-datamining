// === Module 12156: useUserProfileEmbedUsers ===

// Module 12156 (useUserProfileEmbedUsers)
import NativeChatCapabilities from "NativeChatCapabilities" /* 8752 */;
import UserProfileEmbedUsers from "UserProfileEmbedUsers" /* 12157 */;
import UserProfileEmbedFrameFetchesDefault from "UserProfileEmbedFrameFetches" /* 12166 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8422 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8438 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8710 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import SortedGuildStore from "SortedGuildStore" /* 6164 */;
import StreamerModeStore from "StreamerModeStore" /* 5500 */;
import UserStore from "UserStore" /* 1391 */;
import UserProfileStore from "UserProfileStore" /* 7925 */;

const require = globalThis.__r;

require = fn;
const Messages = "Messages";
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/useUserProfileEmbedUsers.tsx");

export default function useUserProfileEmbedUsers(arg0, arg1, arg2) {
  _require = arg0;
  closure_1 = arg1;
  dependencyMap = arg2;
  items = [arg0];
  memo = memo.useMemo(() => UserProfileEmbedUsers.collectUserProfileEmbedUserIds(closure_0), items);
  const items1 = [require("ApexExperiment").ApexExperimentStore, UserStore, UserProfileStore, RelationshipStore, UserSettingsProtoStore, ref, CollectiblesPurchaseStore];
  const items2 = [memo, arg1];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(items1, () => {
    if (memo.length > 0) {
      if (obj.nativeChatSupportsUserProfileEmbed()) {
        if (obj2.getIsUserProfileEmbedRenderingMobileEnabled(Messages)) {
          let NO_USER_PROFILE_EMBED_FRAME_SKU_IDS = UserProfileEmbedUsers.getUnloadedUserProfileEmbedFrameSkuIds(tmp, closure_1);
        }
        return NO_USER_PROFILE_EMBED_FRAME_SKU_IDS;
      }
      obj = NativeChatCapabilities;
    }
    NO_USER_PROFILE_EMBED_FRAME_SKU_IDS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_FRAME_SKU_IDS;
  }, items2);
  ref = memo.useRef(null);
  const effect = memo.useEffect(() => {
    const tmp = new UserProfileEmbedFrameFetchesDefault();
    closure_0 = tmp;
    closure_5.current = tmp;
    return () => closure_0.cancel();
  }, []);
  const items3 = [stateFromStoresArray];
  const effect1 = memo.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      current.queue(stateFromStoresArray);
    }
  }, items3);
  let obj = require("initialize");
  const items4 = [require("ApexExperiment").ApexExperimentStore, UserStore, UserProfileStore, GuildMemberStore, ChannelStore, RelationshipStore, UserSettingsProtoStore, stateFromStoresArray, StreamerModeStore, UserAffinitiesV2Store, SortedGuildStore, ref, CollectiblesPurchaseStore];
  const items5 = [memo, arg1, arg2];
  return require("initialize").useStateFromStores(items4, () => {
    if (memo.length > 0) {
      if (obj.getIsUserProfileEmbedRenderingMobileEnabled(Messages)) {
        let NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.getUserProfileEmbedUsers(tmp, closure_1, closure_2);
      }
      return NO_USER_PROFILE_EMBED_USERS;
    }
    NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_USERS;
  }, items5, require("UserProfileEmbedUsers").areUserProfileEmbedUsersEqual);
};