// discord_app/modules/user_profile/maybeFetchUserProfile.tsx
import utils_FunctionUtils from "../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import ConnectionsUtils from "../connections/ConnectionsUtils.tsx";
import UserActionCreators from "../../actions/UserActionCreators.tsx";
import CollectiblesActionCreators from "../collectibles/CollectiblesActionCreators.tsx";
import useAvatarColor from "../avatar/useAvatarColor.tsx";
import preloadUserBannerImageDefault from "preloadUserBannerImage.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildMemberStore from "../../stores/GuildMemberStore.tsx";
import UserProfileStore from "UserProfileStore.tsx";

require = fn;
let closure_7 = async function _waitForProfileFetch() {
  c2 = 0;
  c1 = 0;
  return (async (arg0) => {
    await value;
    return true;
  })();
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/maybeFetchUserProfile.tsx");

export default function maybeFetchUserProfile(id, guildIconURL, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ withMutualGuilds, type } = obj);
  if (withMutualGuilds === undefined) {
    withMutualGuilds = false;
  }
  let flag = obj.withMutualFriendsCount;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = obj.withMutualFriends;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = obj.waitForRefetch;
  if (flag3 === undefined) {
    flag3 = true;
  }
  const guildId = obj.guildId;
  if ("" === id) {
    return Promise.resolve(false);
  } else if (UserProfileStore.isFetchingProfile(id, guildId)) {
    return Promise.resolve(false);
  } else {
    const userProfile = UserProfileStore.getUserProfile(id);
    const guildMemberProfile = UserProfileStore.getGuildMemberProfile(id, guildId);
    let tmp7 = userProfile;
    if (null != guildId) {
      tmp7 = guildMemberProfile;
    }
    const _Date = Date;
    let num;
    const timestamp = Date.now();
    if (tmp7 != null) {
      num = tmp7.fetchEndedAt;
    }
    if (num == null) {
      num = 0;
    }
    let status;
    const diff = timestamp - num;
    if (tmp7 != null) {
      const fetchError = tmp7.fetchError;
      if (fetchError != null) {
        status = fetchError.status;
      }
    }
    let tmp12 = 404 === status;
    if (!tmp12) {
      let status1;
      if (tmp7 != null) {
        const fetchError2 = tmp7.fetchError;
        if (fetchError2 != null) {
          status1 = fetchError2.status;
        }
      }
      tmp12 = 429 === status1;
    }
    if (tmp12) {
      const _Date2 = Date;
      let num4;
      const timestamp1 = Date.now();
      if (tmp7 != null) {
        num4 = tmp7.fetchEndedAt;
      }
      if (num4 == null) {
        num4 = 0;
      }
      tmp12 = timestamp1 - num4 < 60000;
    }
    if (tmp12) {
      return Promise.resolve(false);
    } else {
      const mutualGuilds = UserProfileStore.getMutualGuilds(id);
      const mutualFriends = UserProfileStore.getMutualFriends(id);
      const tmp18 = null == guildId ? null == userProfile : null == guildMemberProfile;
      let tmp19 = !tmp18;
      if (!tmp18) {
        let tmp20 = diff >= 60000;
        if (!tmp20) {
          tmp20 = null == mutualGuilds && withMutualGuilds;
          const tmp21 = null == mutualGuilds && withMutualGuilds;
        }
        if (!tmp20) {
          tmp20 = null == mutualFriends && flag2;
          const tmp22 = null == mutualFriends && flag2;
        }
        if (!tmp20) {
          tmp20 = null == tmp17 && flag;
          const tmp23 = null == tmp17 && flag;
        }
        tmp19 = tmp20;
      }
      if (!tmp18) {
        if (!tmp19) {
          return Promise.resolve(false);
        }
      }
      if (null != guildId) {
        let profileEffect1;
        if (guildMemberProfile != null) {
          profileEffect1 = guildMemberProfile.profileEffect;
        }
        let profileEffect = profileEffect1;
      } else if (userProfile != null) {
        profileEffect = userProfile.profileEffect;
      }
      if (null != profileEffect) {
        const result = CollectiblesActionCreators.maybeFetchCollectiblesProduct(profileEffect.skuId);
      }
      if (null != guildId) {
        let profileFrame1;
        if (guildMemberProfile != null) {
          profileFrame1 = guildMemberProfile.profileFrame;
        }
        let profileFrame = profileFrame1;
      } else if (userProfile != null) {
        profileFrame = userProfile.profileFrame;
      }
      if (null != profileFrame) {
        const result1 = CollectiblesActionCreators.maybeFetchCollectiblesProduct(profileFrame.skuId);
      }
      if (null != guildIconURL) {
        useAvatarColor.maybeFetchColors(guildIconURL);
      }
      const obj5 = {
        type,
        withMutualGuilds,
        withMutualFriends: flag2,
        withMutualFriendsCount: flag,
        guildId,
        joinRequestId: tmp2,
        abortSignal: tmp3,
        connectionsRoleId: null,
      };
      let tmp36;
      if (null != guildId) {
        const obj7 = { guildMember: GuildMemberStore.getMember(guildId, id), channel: ChannelStore.getChannel(tmp) };
        const visibleConnectionsRole = ConnectionsUtils.getVisibleConnectionsRole(obj7);
        id = undefined;
        if (visibleConnectionsRole != null) {
          id = visibleConnectionsRole.id;
        }
        tmp36 = id;
      }
      obj5.connectionsRoleId = tmp36;
      const profile = UserActionCreators.fetchProfile(id, obj5, preloadUserBannerImageDefault);
      if (tmp19) {
        if (!flag3) {
          utils_FunctionUtils.ignoreErrors(profile);
          let resolved = Promise.resolve(true);
          const tmp43Result = utils_FunctionUtils;
        }
        return resolved;
      }
      resolved = (function waitForProfileFetch() {
        const self = this;
        const apply = closure_1_7.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(profile);
    }
  }
}
export function hasRecentProfileFetchFailure(userProfile) {
  let status;
  if (userProfile != null) {
    const fetchError = userProfile.fetchError;
    if (fetchError != null) {
      status = fetchError.status;
    }
  }
  let tmp2 = 404 === status;
  if (!tmp2) {
    let status1;
    if (userProfile != null) {
      const fetchError2 = userProfile.fetchError;
      if (fetchError2 != null) {
        status1 = fetchError2.status;
      }
    }
    tmp2 = 429 === status1;
  }
  if (tmp2) {
    const _Date = Date;
    let num2;
    const timestamp = Date.now();
    if (userProfile != null) {
      num2 = userProfile.fetchEndedAt;
    }
    if (num2 == null) {
      num2 = 0;
    }
    tmp2 = timestamp - num2 < 60000;
  }
  return tmp2;
}
