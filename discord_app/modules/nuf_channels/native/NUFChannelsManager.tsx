// === Module 9127: NUFChannelsManager ===

// Module 9127 (NUFChannelsManager)
import Storage3 from "Storage" /* 510 */;
import FlagUtils from "FlagUtils" /* 1407 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2125 */;
import UserUtils from "UserUtils" /* 5297 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import RootNavigationRef from "RootNavigationRef" /* 5418 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import GuildMemberStore from "GuildMemberStore" /* 5154 */;
import GuildStore from "GuildStore" /* 5113 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5274 */;
import UserStore from "UserStore" /* 1389 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;

require = fn;
const GuildFeatures = fn(1071).GuildFeatures;
const GuildMemberFlags = fn(5160).GuildMemberFlags;
const WATERWHEELS = fn(1072).WATERWHEELS;
let c10 = "2020_02_nuf_channels";
let c11 = "2020_02_nuf_voice_channels";
class NUFChannelsManager extends tmp2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.actions = {
      LOGOUT() {
            return applyArgumentsResult.clear();
          }
    };
    applyArgumentsResult.handleNavigationStateChanged = function handleNavigationStateChanged() {
      if ("guilds" === obj.getCurrentNavigationRouteName()) {
        const guildId = SelectedGuildStore.getGuildId();
        if (guildId !== WATERWHEELS) {
          const guild = GuildStore.getGuild(guildId);
          let tmp5 = null != guildId;
          if (tmp5) {
            let hasItem;
            if (guild != null) {
              const features = guild.features;
              hasItem = features.has(GuildFeatures.HUB);
            }
            tmp5 = !hasItem;
          }
          let selfMember = null;
          if (null != guild) {
            selfMember = GuildMemberStore.getSelfMember(guild.id);
          }
          let hasItem1 = null != guild;
          if (hasItem1) {
            const features2 = guild.features;
            hasItem1 = features2.has(GuildFeatures.GUILD_ONBOARDING);
          }
          if (hasItem1) {
            let num;
            if (selfMember != null) {
              num = selfMember.flags;
            }
            if (num == null) {
              num = 0;
            }
            hasItem1 = FlagUtils.hasFlag(num, GuildMemberFlags.STARTED_ONBOARDING);
            const tmpResult = FlagUtils;
          }
          if (hasItem1) {
            let num2;
            if (selfMember != null) {
              num2 = selfMember.flags;
            }
            if (num2 == null) {
              num2 = 0;
            }
            hasItem1 = !FlagUtils.hasFlag(num2, GuildMemberFlags.COMPLETED_ONBOARDING);
            const tmpResult3 = FlagUtils;
          }
          if (tmp5) {
            tmp5 = !hasItem1;
          }
          if (tmp5) {
            const Storage = Storage3.Storage;
            value = Storage.get(c10);
            let isNewUserResult = !value;
            if (!value) {
              isNewUserResult = UserUtils.isNewUser(UserStore.getCurrentUser());
              const tmpResult4 = UserUtils;
            }
            if (isNewUserResult) {
              ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(9128, dependencyMap.paths), "NUFChannelsActionSheet");
              const Storage2 = Storage3.Storage;
              const result = Storage2.set(c10, true);
            }
            applyArgumentsResult.terminate();
          }
        }
      }
      obj = NavigationRouteUtils;
    };
    applyArgumentsResult.requiresVoiceChannelsOnboard = function requiresVoiceChannelsOnboard() {
      const Storage = applyArgumentsResult(510).Storage;
      value = Storage.get(closure_1_11);
      let isNewUserResult = !value;
      if (!value) {
        isNewUserResult = applyArgumentsResult(5297).isNewUser(currentUser.getCurrentUser());
        const tmpResult = applyArgumentsResult(5297);
      }
      return isNewUserResult;
    };
    applyArgumentsResult.handleVoiceChannelsOnboard = function handleVoiceChannelsOnboard() {
      const Storage = applyArgumentsResult(510).Storage;
      const result = Storage.set(closure_1_11, true);
    };
    applyArgumentsResult.clear = function clear() {
      const Storage = applyArgumentsResult(510).Storage;
      Storage.remove(closure_1_10);
      const Storage2 = applyArgumentsResult(510).Storage;
      Storage2.remove(closure_1_11);
    };
    return applyArgumentsResult;
  }
}
const prototype = NUFChannelsManager.prototype;
prototype["_initialize"] = function _initialize() {
  const Storage = Storage3.Storage;
  value = Storage.get(c10);
  let isNewUserResult = !value;
  if (!value) {
    isNewUserResult = UserUtils.isNewUser(UserStore.getCurrentUser());
    const tmpResult = UserUtils;
  }
  if (isNewUserResult) {
    const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
    if (rootNavigationRef != null) {
      const self = this;
      rootNavigationRef.addListener("state", this.handleNavigationStateChanged);
    }
    const tmpResult2 = RootNavigationRef;
  }
};
prototype["_terminate"] = function _terminate() {
  const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
  if (rootNavigationRef != null) {
    const self = this;
    rootNavigationRef.removeListener("state", this.handleNavigationStateChanged);
  }
};
const nUFChannelsManager = new NUFChannelsManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/nuf_channels/native/NUFChannelsManager.tsx");

export default nUFChannelsManager;