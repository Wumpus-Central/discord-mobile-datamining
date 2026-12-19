// discord_app/modules/rpc/helpers/validateEmbeddedAppFrame.tsx
import EmbeddedSurfaceUtils from "../../applications/utils/EmbeddedSurfaceUtils.tsx";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import getSocketFrameDefault from "getSocketFrame.tsx";
import isPostMessageSocketDefault from "isPostMessageSocket.tsx";
import RPCErrorDefault from "../RPCError.tsx";
import conjurePreviewSurface from "../../conjure/preview/conjurePreviewSurface.tsx";
import RPCHelpers from "../RPCHelpers.tsx";
import isShareSurfaceDefault from "../../frames/utils/isShareSurface.tsx";
import ConjureBuilderPreviewStore from "../../conjure/preview/ConjureBuilderPreviewStore.tsx";

require = fn;
function validateEmbeddedAppFrame(socket) {
  return validateFrame(socket, { anySurface: false, allowConjureMain: false });
}
function validateFrame(transport, arg1) {
  ({ anySurface, allowConjureMain } = arg1);
  const result = RPCHelpers.validatePostMessageTransport(transport.transport);
  RPCHelpers.validateApplication(transport.application);
  if (obj3.isEmbeddedApplication(transport.application)) {
    if (isPostMessageSocketDefault(transport)) {
      const tmp18 = getSocketFrameDefault(transport);
      if (anySurface) {
        let tmp25 = null;
        if (null != tmp18) {
          tmp25 = null;
          if (tmp18.applicationId === transport.application.id) {
            tmp25 = tmp18;
          }
        }
        let tmp20 = tmp25;
      } else {
        tmp20 = null;
        if (null != tmp18) {
          tmp20 = null;
          if (tmp18.applicationId === transport.application.id) {
            const type = tmp18.surface.type;
            if (EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL !== type) {
              if (EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL !== type) {
                tmp20 = tmp18;
                if (EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY !== type) {
                  if (EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN === type) {
                    if (allowConjureMain) {
                      if (!isShareSurfaceDefault(tmp18.surface)) {
                        tmp20 = tmp22;
                      }
                      tmp22 = tmp18;
                    }
                    tmp22 = null;
                  } else {
                    tmp20 = null;
                    if (EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO !== type) {
                      tmp20 = null;
                      if (EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL !== type) {
                        const surface = tmp18.surface;
                        tmp20 = null;
                      }
                    }
                  }
                }
              }
            }
            let tmp23 = tmp18;
            if (tmp18.surface.channelId === conjurePreviewSurface.CONJURE_UNKNOWN_CHANNEL) {
              let tmp24 = null;
              if (tmp21) {
                tmp24 = tmp18;
              }
              tmp23 = tmp24;
            }
            tmp20 = tmp23;
            tmp21 =
              tmp18.applicationId === ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() ||
              tmp18.data.runsInBackground;
          }
        }
      }
      if (null == tmp20) {
        const obj4 = { errorCode: RPCErrors.UNAUTHORIZED_FOR_APPLICATION };
        const tmp30 = new RPCErrorDefault(obj4, "Command not available for this application");
        throw tmp30;
      } else {
        const obj5 = { frame: tmp20, iframeId: transport.source.iframeId };
        return obj5;
      }
    } else {
      const obj6 = { errorCode: RPCErrors.INVALID_COMMAND };
      const tmp16 = new RPCErrorDefault(obj6, "command requires an embedded app frame");
      throw tmp16;
    }
  } else {
    const obj7 = { errorCode: RPCErrors.UNAUTHORIZED_FOR_APPLICATION };
    const tmp10 = new RPCErrorDefault(obj7, "This application cannot access this API");
    throw tmp10;
  }
  obj3 = EmbeddedSurfaceUtils;
}
const RPCErrors = fn(1071).RPCErrors;
const size = fn(2);
let result = size.fileFinishedImporting("modules/rpc/helpers/validateEmbeddedAppFrame.tsx");

export default validateEmbeddedAppFrame;
export function validateEmbeddedAppFeedbackFrame(socket) {
  return validateFrame(socket, { anySurface: false, allowConjureMain: true });
}
export function validateEmbeddedAppFrameOnAnySurface(socket) {
  return validateFrame(socket, { anySurface: true, allowConjureMain: false });
}
export function tryValidateEmbeddedAppFrame(socket) {
  try {
    return validateEmbeddedAppFrame(socket);
  } catch (tmp3) {
    if (tmp3 instanceof RPCErrorDefault) {
      return null;
    } else {
      throw tmp3;
    }
  }
}
