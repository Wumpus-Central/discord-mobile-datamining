// === Module 16715: validateConjureAppFrame ===

// Module 16715 (validateConjureAppFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import RPCErrorDefault from "RPCError" /* 7861 */;
import ApplicationIntegrationType from "ApplicationIntegrationType" /* 7970 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11059 */;
import validateEmbeddedAppFrameDefault from "validateEmbeddedAppFrame" /* 16713 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import ChannelStore from "ChannelStore" /* 5151 */;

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
};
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
      result1 = application.supportsIntegrationTypes(ApplicationIntegrationType.ApplicationIntegrationType.USER_INSTALL);
    }
    if (result1) {
      result1 = !application.supportsIntegrationTypes(ApplicationIntegrationType.ApplicationIntegrationType.GUILD_INSTALL);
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