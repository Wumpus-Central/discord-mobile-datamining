// discord_app/modules/conjure/destinations/openConjureDestinationShared.tsx
import router_utils from "../../routing/router_utils.tsx";
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import UserProfileApplicationWidgetTypes from "../../user_profile/UserProfileApplicationWidgetTypes.tsx";
import ChannelActionCreatorsDefault from "../../../actions/ChannelActionCreators.tsx";
import transitionToGuild from "../../routing/transitionToGuild.native.tsx";
import GuildSettingsActionCreatorsDefault from "../../guild_settings/GuildSettingsActionCreators.tsx";
import openFrameDefault from "../../frames/openFrame.tsx";
import WidgetStore from "../../user_profile/WidgetStore.tsx";

require = fn;
function prepareConjureProfileWidgetOffer(guildId, applicationId) {
  if (null == guildId) {
    if (null != applicationId) {
      _require = applicationId;
      if (WidgetStore.hasPendingChanges()) {
        let pendingWidgets = WidgetStore.getPendingWidgets();
        if (pendingWidgets == null) {
          pendingWidgets = [];
        }
        let savedWidgets = pendingWidgets;
      } else {
        savedWidgets = require("WidgetUtils").getSavedWidgets();
        const obj2 = require("WidgetUtils");
      }
      if (!savedWidgets.some((item) => UserProfileApplicationWidgetTypes.isApplicationWidgetWithId(item, closure_0))) {
        const result = require("conjureCopyWidgetOffer").setConjureCopyWidgetOffered(applicationId, true);
        const obj4 = require("conjureCopyWidgetOffer");
      }
      const obj5 = require("utils/FunctionUtils");
      obj5.ignoreErrors(require("ApplicationWidgetConfigActions").fetchWidgetConfigs(applicationId, { force: true }));
      const obj6 = require("ApplicationWidgetConfigActions");
    }
  } else {
    const conjureServerProfileWidgets = require("ConjureServerWidgetActionCreators").fetchConjureServerProfileWidgets();
    const obj = require("ConjureServerWidgetActionCreators");
  }
}
const Constants = fn(1071);
({ GuildSettingsSections: closure_4, Routes: hasOwnProperty } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestinationShared.tsx");

export { prepareConjureProfileWidgetOffer };
export function openSharedConjureDestination(type, transitionToGuildFirst) {
  type = type.type;
  if ("app_channel" !== type) {
    if ("voice_channel" !== type) {
      if ("server" === type) {
        transitionToGuild.transitionToGuild(type.guildId);
        return true;
      } else if ("bot_dm" === type) {
        const obj4 = { recipientIds: type.botUserId };
        ChannelActionCreatorsDefault.openPrivateChannel(obj4);
        return true;
      } else if ("activity" === type) {
        const obj6 = { applicationId: type.applicationId, channel: null };
        utils_FunctionUtils.ignoreErrors(openFrameDefault(obj6).launched);
        return true;
      } else if ("automod" === type) {
        GuildSettingsActionCreatorsDefault.open(type.guildId, constants.GUILD_AUTOMOD);
        return true;
      } else if ("profile_widget" === type) {
        let prop;
        if (transitionToGuildFirst != null) {
          prop = transitionToGuildFirst.transitionToGuildFirst;
        }
        if (tmp4) {
          transitionToGuild.transitionToGuild(type.guildId);
        }
        prepareConjureProfileWidgetOffer(type.guildId, type.applicationId);
        return false;
      } else {
        return false;
      }
    }
  }
  router_utils.transitionTo(hasOwnProperty.CHANNEL(type.guildId, type.channelId));
  return true;
}
