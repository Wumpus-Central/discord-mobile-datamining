// discord_app/modules/rpc/helpers/validateConjureAppFrame.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import RPCErrorDefault from "../RPCError.tsx";
import ApplicationIntegrationType from "../../../../discord_common/js/shared/shared-constants/ApplicationIntegrationType.tsx";
import isConjureApplicationDefault from "../../conjure/shared/isConjureApplication.tsx";
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame.tsx";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ConjureProjectStore from "../../conjure/projects/ConjureProjectStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";

require = fn;
const RPCErrors = fn(1071).RPCErrors;
const size = fn(2);
let result = size.fileFinishedImporting("modules/rpc/helpers/validateConjureAppFrame.tsx");

export default function validateConjureAppFrame(arg0) {
  const tmp3 = validateEmbeddedAppFrameDefault(arg0);
  if (isConjureApplicationDefault(tmp3.frame.applicationId)) {
    return tmp3;
  } else {
    const obj = { errorCode: RPCErrors.UNAUTHORIZED_FOR_APPLICATION };
    const tmp8 = new RPCErrorDefault(obj, "Only a Conjure app can use this API");
    throw tmp8;
  }
}
export const isConjureApplication = isConjureApplicationDefault;
export function isUserScopedConjureApplication(applicationId) {
  const result = ConjureProjectStore.findProjectByApplicationId(applicationId);
  if (null != result) {
    return "user" === result.install_scope;
  } else {
    const application = ApplicationStore.getApplication(applicationId);
    let prop;
    if (application != null) {
      prop = application.integrationTypesConfig;
    }
    let result1 = null != prop;
    if (result1) {
      result1 = application.supportsIntegrationTypes(
        ApplicationIntegrationType.ApplicationIntegrationType.USER_INSTALL,
      );
    }
    if (result1) {
      result1 = !application.supportsIntegrationTypes(
        ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL,
      );
    }
    return result1;
  }
}
export function isVoiceChannelInFrameGuild(surface, channelId) {
  let guildId;
  if (surface.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY) {
    guildId = surface.surface.guildId;
  }
  const channel = ChannelStore.getChannel(channelId);
  return null != guildId && null != channel && channel.isGuildVocal() && channel.getGuildId() === guildId;
}
