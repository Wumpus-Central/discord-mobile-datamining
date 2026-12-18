// discord_app/modules/user_profile/native/useUserProfileEmbedUsers.tsx
import NativeChatCapabilities from "../../chat/native/NativeChatCapabilities.tsx";
import UserProfileEmbedUsers from "UserProfileEmbedUsers.tsx";
import UserProfileEmbedFrameFetchesDefault from "UserProfileEmbedFrameFetches.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import CollectiblesCategoryStore from "../../collectibles/CollectiblesCategoryStore.tsx";
import CollectiblesPurchaseStore from "../../collectibles/CollectiblesPurchaseStore.tsx";
import UserAffinitiesV2Store from "../../user_affinities/UserAffinitiesV2Store.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import SortedGuildStore from "../../../stores/SortedGuildStore.tsx";
import StreamerModeStore from "../../../stores/StreamerModeStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import UserProfileStore from "../UserProfileStore.tsx";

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
  const items1 = [
    require("ApexExperiment").ApexExperimentStore,
    UserStore,
    UserProfileStore,
    RelationshipStore,
    UserSettingsProtoStore,
    ref,
    CollectiblesPurchaseStore,
  ];
  const items2 = [memo, arg1];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items1,
    () => {
      if (memo.length > 0) {
        if (obj.nativeChatSupportsUserProfileEmbed()) {
          if (obj2.getIsUserProfileEmbedRenderingMobileEnabled(Messages)) {
            let NO_USER_PROFILE_EMBED_FRAME_SKU_IDS = UserProfileEmbedUsers.getUnloadedUserProfileEmbedFrameSkuIds(
              tmp,
              closure_1,
            );
          }
          return NO_USER_PROFILE_EMBED_FRAME_SKU_IDS;
        }
        obj = NativeChatCapabilities;
      }
      NO_USER_PROFILE_EMBED_FRAME_SKU_IDS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_FRAME_SKU_IDS;
    },
    items2,
  );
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
  const items4 = [
    require("ApexExperiment").ApexExperimentStore,
    UserStore,
    UserProfileStore,
    GuildMemberStore,
    ChannelStore,
    RelationshipStore,
    UserSettingsProtoStore,
    stateFromStoresArray,
    StreamerModeStore,
    UserAffinitiesV2Store,
    SortedGuildStore,
    ref,
    CollectiblesPurchaseStore,
  ];
  const items5 = [memo, arg1, arg2];
  return require("initialize").useStateFromStores(
    items4,
    () => {
      if (memo.length > 0) {
        if (obj.getIsUserProfileEmbedRenderingMobileEnabled(Messages)) {
          let NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.getUserProfileEmbedUsers(tmp, closure_1, closure_2);
        }
        return NO_USER_PROFILE_EMBED_USERS;
      }
      NO_USER_PROFILE_EMBED_USERS = UserProfileEmbedUsers.NO_USER_PROFILE_EMBED_USERS;
    },
    items5,
    require("UserProfileEmbedUsers").areUserProfileEmbedUsersEqual,
  );
}
