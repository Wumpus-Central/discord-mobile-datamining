// discord_app/modules/conjure/destinations/openConjureDestinationShared.tsx
import router_utils from "../../routing/router_utils.tsx";
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import ApplicationWidgetConfigActions from "../../application_widget/ApplicationWidgetConfigActions.tsx";
import ChannelActionCreatorsDefault from "../../../actions/ChannelActionCreators.tsx";
import transitionToGuild from "../../routing/transitionToGuild.native.tsx";
import GuildSettingsActionCreatorsDefault from "../../guild_settings/GuildSettingsActionCreators.tsx";
import ConjureServerWidgetActionCreators from "../server_widgets/ConjureServerWidgetActionCreators.tsx";
import openFrameDefault from "../../frames/openFrame.tsx";
import Constants from "../../../Constants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

({ GuildSettingsSections: c3, Routes: closure_4 } = Constants);
const result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestinationShared.tsx");

export function prepareConjureProfileWidgetOffer(arg0, applicationId) {
  if (null == arg0) {
    if (null != applicationId) {
      const obj2 = utils_FunctionUtils;
      obj2.ignoreErrors(ApplicationWidgetConfigActions.fetchWidgetConfigs(applicationId, { force: true }));
    }
  } else {
    const conjureServerProfileWidgets = ConjureServerWidgetActionCreators.fetchConjureServerProfileWidgets();
  }
}
export function openSharedConjureDestination(type, transitionToGuildFirst) {
  type = type.type;
  if ("app_channel" !== type) {
    if ("voice_channel" !== type) {
      if ("server" === type) {
        transitionToGuild.transitionToGuild(type.guildId);
        return true;
      } else if ("bot_dm" === type) {
        const obj7 = { recipientIds: type.botUserId };
        ChannelActionCreatorsDefault.openPrivateChannel(obj7);
        return true;
      } else if ("activity" === type) {
        const obj9 = { applicationId: type.applicationId, channel: null };
        utils_FunctionUtils.ignoreErrors(openFrameDefault(obj9).launched);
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
        const applicationId = type.applicationId;
        if (null == type.guildId) {
          if (null != applicationId) {
            const obj3 = utils_FunctionUtils;
            obj3.ignoreErrors(ApplicationWidgetConfigActions.fetchWidgetConfigs(applicationId, { force: true }));
          }
        } else {
          const conjureServerProfileWidgets = ConjureServerWidgetActionCreators.fetchConjureServerProfileWidgets();
        }
        return false;
      } else if ("overlay" === type) {
        return false;
      }
    }
  }
  router_utils.transitionTo(React4.CHANNEL(type.guildId, type.channelId));
  return true;
}
