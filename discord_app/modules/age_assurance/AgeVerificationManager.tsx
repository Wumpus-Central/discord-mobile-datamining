// discord_app/modules/age_assurance/AgeVerificationManager.tsx
import LoggerDefault from "../debug/Logger.tsx";
import MessageEmbedTypes from "../../../discord_common/js/shared/shared-constants/MessageEmbedTypes.tsx";
import UserSettingsProtoActionCreators from "../user_settings/UserSettingsProtoActionCreators.tsx";
import AgeVerificationUtils from "AgeVerificationUtils.tsx";
import RegionalFeatureConfigUtils from "../regional_feature_config/RegionalFeatureConfigUtils.tsx";
import MessageActionCreatorsDefault from "../../actions/MessageActionCreators.tsx";
import ChannelMessagesDefault from "../../lib/ChannelMessages.tsx";
import ManualReviewActionCreators from "ManualReviewActionCreators.tsx";
import SettingsDefaultFeature from "../../../discord_common/js/shared/shared-constants/SettingsDefaultFeature.tsx";
import AgeVerificationSystemNotificationUtils from "AgeVerificationSystemNotificationUtils.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ChannelSectionStore from "../../stores/ChannelSectionStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import MessageStore from "../../stores/MessageStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import AutomaticLifecycleManager from "../../lib/AutomaticLifecycleManager.tsx";

require = fn;
function handleMessageCreate(channelId) {
  const message = MessageStore.getMessage(channelId.channelId, channelId.message.id);
  let type;
  if (message != null) {
    const embeds = message.embeds;
    if (embeds != null) {
      const first = embeds[0];
      if (first != null) {
        type = first.type;
      }
    }
  }
  if (type === MessageEmbedTypes.MessageEmbedTypes.AGE_VERIFICATION_SYSTEM_NOTIFICATION) {
    let found;
    if (message != null) {
      const embeds2 = message.embeds;
      if (embeds2 != null) {
        const first1 = embeds2[0];
        if (first1 != null) {
          const fields = first1.fields;
          if (fields != null) {
            found = fields.find(
              (rawName) =>
                rawName.rawName ===
                AgeVerificationSystemNotificationUtils.AgeVerificationSystemNotificationEmbedKeys.CONTENT_TYPE,
            );
          }
        }
      }
    }
    let rawValue;
    if (found != null) {
      rawValue = found.rawValue;
    }
    if (
      rawValue ===
      AgeVerificationSystemNotificationUtils.AgeVerificationSystemNotificationContentType.MANUAL_REVIEW_SUBMITTED
    ) {
      const result = ManualReviewActionCreators.invalidateAgeVerificationCaches();
      const tmp4Result = ManualReviewActionCreators;
    }
  }
}
function handleLoadChannelMessages(channelId) {
  const messages = MessageActionCreatorsDefault.fetchMessages({ channelId, limit });
}
let closure_15 = async function _handleReloadSettings() {
  closure_1 = tmp3;
  const PreloadedUserSettingsActionCreators = UserSettingsProtoActionCreators.PreloadedUserSettingsActionCreators;
  await PreloadedUserSettingsActionCreators.loadIfNecessary(true);
  if (1 === tmp7) {
    c3 = 0;
    closure_128_0 = closure_2;
    closure_129_12.warn("Error reloading settings", closure_128_0);
    c5 = 3;
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
const transformUser = fn(1389).transformUser;
const Constants = fn(1071);
({ ChannelTypes: closure_10, MAX_MESSAGES_PER_CHANNEL: closure_11 } = Constants);
let closure_12 = new LoggerDefault("AgeVerificationManager");
const prototype = function AgeVerificationManager() {
  let applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  require = applyArgumentsResult;
  applyArgumentsResult._previousAgeVerificationStatus = null;
  applyArgumentsResult.handlePostConnectionOpen = function handlePostConnectionOpen() {
    const currentUser = UserStore.getCurrentUser();
    let prop;
    if (currentUser != null) {
      prop = currentUser.ageVerificationStatus;
    }
    if (prop == null) {
      prop = null;
    }
    applyArgumentsResult._previousAgeVerificationStatus = prop;
  };
  applyArgumentsResult.handleCurrentUserUpdate = function handleCurrentUserUpdate(user) {
    let prop = transformUser(user.user).ageVerificationStatus;
    if (prop == null) {
      prop = null;
    }
    let isAdultStatusResult = tmp5;
    if (applyArgumentsResult._previousAgeVerificationStatus !== prop) {
      isAdultStatusResult = AgeVerificationUtils.isAdultStatus(prop);
    }
    if (applyArgumentsResult._previousAgeVerificationStatus !== prop) {
      const result = ManualReviewActionCreators.invalidateManualReviewCache();
    }
    try {
      if (isAdultStatusResult) {
        if (
          obj3.isSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.PROFILE_VISIBILITY_FRIENDS_ONLY)
        ) {
          (function handleReloadSettings() {
            const self = this;
            const apply = closure_1_15.apply;
            if (typeof apply === "unknown") {
              applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })();
        }
        obj3 = RegionalFeatureConfigUtils;
        const item = ChannelMessagesDefault.forEach((channelId) => closure_1_1(6506).clear(channelId.channelId));
        const channelId = SelectedChannelStore.getChannelId();
        if (null != channelId) {
          handleLoadChannelMessages(tmp22);
          (function handleLoadForumPosts(arg0) {
            channel = channel.getChannel(arg0);
            let type;
            if (channel != null) {
              type = channel.type;
            }
            let tmp4 = type !== constants.GUILD_FORUM;
            if (tmp4) {
              let type1;
              if (channel != null) {
                type1 = channel.type;
              }
              tmp4 = type1 !== tmp3.GUILD_MEDIA;
            }
            if (!tmp4) {
              closure_1_0(11508).preloadForumThreads(channel);
              const obj = closure_1_0(11508);
            }
          })(tmp22);
          const currentSidebarChannelId = ChannelSectionStore.getCurrentSidebarChannelId(tmp22);
          if (null != currentSidebarChannelId) {
            handleLoadChannelMessages(currentSidebarChannelId);
          }
        }
      }
      applyArgumentsResult._previousAgeVerificationStatus = prop;
    } catch (tmp31) {
      tmp._previousAgeVerificationStatus = tmp2;
      throw tmp31;
    }
  };
  applyArgumentsResult.actions = {
    POST_CONNECTION_OPEN: applyArgumentsResult.handlePostConnectionOpen,
    CURRENT_USER_UPDATE: applyArgumentsResult.handleCurrentUserUpdate,
    MESSAGE_CREATE: handleMessageCreate,
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp4 {}
const prototype1 = new prototype();
const size = fn(2);
let result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationManager.tsx");

export default prototype1;
