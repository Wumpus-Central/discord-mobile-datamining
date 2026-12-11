// discord_app/modules/rpc/server/commands/links.tsx
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import embeddedActivityLocationUtils from "../../../activities/utils/embeddedActivityLocationUtils.tsx";
import CrossPlatformNativeUtilsDefault from "../../../../utils/CrossPlatformNativeUtils.native.tsx";
import RPCErrorDefault from "../../RPCError.tsx";
import openUserSettings from "../../../user_settings/core/native/openUserSettings.tsx";
import createRpcJoiSchemaObjectDefault from "../../helpers/createRpcJoiSchemaObject.tsx";
import RPCHelpers from "../../RPCHelpers.tsx";
import validateEmbeddedAppFrame from "../../helpers/validateEmbeddedAppFrame.tsx";
import createSocketGateDefault from "../../helpers/createSocketGate.tsx";
import socketFrameVisibility from "../../helpers/socketFrameVisibility.tsx";
import getEmbeddedActivityPopoutWindowKeyDefault from "../../../activities/getEmbeddedActivityPopoutWindowKey.tsx";
import internalDeepLinks from "../../helpers/internalDeepLinks.tsx";
import fetchIsLinkTrusted from "../../../activities/utils/fetchIsLinkTrusted.tsx";
import openActivityShareLinkModal from "../../../activities/openActivityShareLinkModal.native.tsx";
import getFrameChannelIdDefault from "../../helpers/getFrameChannelId.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import EmbeddedActivitiesStore from "../../../activities/EmbeddedActivitiesStore.tsx";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";

require = fn;
function trackExternalLink(application, arg1, arg2) {
  const str = new URL(arg1);
  let tmp = "client.vibeyard.tools" === str.hostname;
  if (tmp) {
    tmp = "/link" === str.pathname;
  }
  if (tmp) {
    str.search = "";
    str.hash = "";
    str.username = "";
    str.password = "";
  }
  application = application.application;
  let id;
  if (application != null) {
    id = application.id;
  }
  const obj = AnalyticsUtilsDefault;
  obj.track(constants3.RPC_OPEN_EXTERNAL_LINK_CALLED, { application_id: id, url: str.toString(), opened: true });
}
let closure_12 = async function _openExternalLink(arg0, arg1) {
  let application = arg0;
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const channelId = tmp3;
            application = tmp7;
            closure_130_0 = application;
            closure_130_1 = closure_1;
            closure_130_2 = undefined;
            closure_130_3 = undefined;
            closure_130_4 = undefined;
            closure_130_5 = undefined;
            application = application.application;
            let id;
            if (application != null) {
              id = application.id;
            }
            const application1 = application.getApplication(id);
            closure_130_2 = application1;
            currentEmbeddedActivity = currentEmbeddedActivity.getCurrentEmbeddedActivity();
            let _location;
            if (currentEmbeddedActivity != null) {
              _location = currentEmbeddedActivity.location;
            }
            const embeddedActivityLocationChannelId =
              embeddedActivityLocationUtils.getEmbeddedActivityLocationChannelId(_location);
            closure_130_3 = embeddedActivityLocationChannelId;
            let tmp46;
            if (PlatformUtils.isPlatformEmbedded) {
              const obj5 = { application: application1, channelId: embeddedActivityLocationChannelId };
              tmp46 = getEmbeddedActivityPopoutWindowKeyDefault(obj5);
            }
            let internalDeepLink = null;
            if (null != obj6.tryValidateEmbeddedAppFrame(application)) {
              internalDeepLink = internalDeepLinks.resolveInternalDeepLink(closure_1);
            }
            if (null != internalDeepLink) {
              if (null != tmp46) {
                CrossPlatformNativeUtilsDefault.focus(null, true);
              }
              if (obj9.openInternalDeepLink(internalDeepLink)) {
                trackExternalLink(tmp86, closure_1, true);
                c7 = 3;
                const obj12 = { value: { opened: true }, done: true };
                return obj12;
              }
              obj9 = internalDeepLinks;
            }
            c5 = 1;
            const _URL = URL;
            let str = new URL(closure_1);
            const str1 = str.toString();
            closure_130_4 = str1;
            if (null != tmp46) {
              CrossPlatformNativeUtilsDefault.focus(tmp46, true);
            }
            obj6 = validateEmbeddedAppFrame;
            let id1;
            if (application1 != null) {
              id1 = application1.id;
            }
            c6 = 2;
            c7 = 1;
            const obj13 = { value: fetchIsLinkTrusted.fetchIsLinkTrusted(id1, str1), done: false };
            return obj13;
          }
        } else if (1 === tmp7) {
          c5 = 0;
          const obj14 = { errorCode: closure_131_6.INVALID_COMMAND };
          const _HermesInternal = HermesInternal;
          const tmp282 = new closure_131_1(closure_131_2[19])(obj14, "Invalid URL: " + closure_130_1);
          throw tmp282;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj15 = { value, done: true };
          return obj15;
        } else {
          closure_130_5 = value;
          if (!obj16.isSocketFrameVisible(closure_130_0)) {
            c5 = 0;
            c7 = 3;
          }
          if (closure_130_5) {
            closure_131_1(closure_131_2[16])(closure_130_4);
            closure_131_11(closure_130_0, closure_130_4, true);
            let resolved = Promise.resolve({ opened: true });
          } else {
            resolved = new Promise((arg0) => {
              closure_0 = arg0;
              let obj = closure_1_0(application[17]);
              let obj2 = {
                href,
                shouldConfirm: true,
                onClick() {
                  return false;
                },
                onConfirm() {
                  closure_1(5946)(href);
                  const str = new URL(href);
                  let tmp5 = "client.vibeyard.tools" === str.hostname;
                  if (tmp5) {
                    tmp5 = "/link" === str.pathname;
                  }
                  if (tmp5) {
                    str.search = "";
                    str.hash = "";
                    str.username = "";
                    str.password = "";
                  }
                  application = closure_2_0.application;
                  let id;
                  if (application != null) {
                    id = application.id;
                  }
                  const tmpResult = closure_1(1258);
                  tmpResult.track(constants.RPC_OPEN_EXTERNAL_LINK_CALLED, {
                    application_id: id,
                    url: str.toString(),
                    opened: true,
                  });
                  closure_0({ opened: true });
                  const obj = { application_id: id, url: str.toString(), opened: true };
                },
                onCancel() {
                  const str = new URL(href);
                  let tmp2 = "client.vibeyard.tools" === str.hostname;
                  if (tmp2) {
                    tmp2 = "/link" === str.pathname;
                  }
                  if (tmp2) {
                    str.search = "";
                    str.hash = "";
                    str.username = "";
                    str.password = "";
                  }
                  application = closure_2_0.application;
                  let id;
                  if (application != null) {
                    id = application.id;
                  }
                  const obj = closure_1(1258);
                  obj.track(constants.RPC_OPEN_EXTERNAL_LINK_CALLED, {
                    application_id: id,
                    url: str.toString(),
                    opened: false,
                  });
                  closure_0({ opened: false });
                  const obj2 = { application_id: id, url: str.toString(), opened: false };
                },
              };
              return obj.handleClick(
                obj2,
                undefined,
                undefined,
                closure_1_0(application[18]).getActivitiesModalContextKey({ application, channelId }),
              );
            });
          }
          obj16 = closure_131_0(closure_131_2[15]);
        }
      } catch (tmp72) {
        const href = tmp72;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp72;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
let Constants = fn(5920);
({ RPC_AUTHENTICATED_SCOPE, RPC_SCOPE_CONFIG, RPC_EMBEDDED_APP_SCOPE } = Constants);
Constants = fn(1071);
({
  RPCCommands,
  RPCErrors: closure_6,
  UserSettingsSections: metroImportDefault,
  AnalyticEvents: closure_8,
} = Constants);
Constants = fn(2150);
const items = [,];
({ AM_HARMONY_PRD_APPLICATION_ID: arr[0], AM_HARMONY_STG_APPLICATION_ID: arr[1] } = Constants);
const set = new Set(items);
let closure_10 = createSocketGateDefault({ cooldownMs: 1000 });
let obj = {};
let CONTEXT_MENU_ICON_NAMES = fn(16379);
let obj3 = {
  scope: null,
  handler(socket) {
    socket = socket.socket;
    const url = socket.args.url;
    return (async () => {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          v3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const result = v3(14341).validatePostMessageTransport(socket.transport);
              const obj6 = v3(14341);
              const obj4 = { opened: false };
              if (obj7.isSocketFrameVisible(socket)) {
                c1 = 1;
                v3 = 1;
                const obj5 = {
                  value: closure_1_10.runExclusive(
                    socket,
                    () =>
                      (function openExternalLink() {
                        const self = this;
                        const apply = closure_1_12.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })(v3, closure_1_1),
                    obj4,
                  ),
                  done: false,
                };
                return obj5;
              } else {
                let tmp5 = obj4;
              }
              obj7 = v3(16397);
            }
          } else if (arg0 === 1) {
            v3 = 3;
            throw value;
          } else {
            tmp5 = value;
            if (arg0 === 2) {
              v3 = 3;
              const obj = { value, done: true };
              return obj;
            }
          }
          v3 = 3;
          const obj8 = { value: tmp5, done: true };
          return obj8;
        } catch (tmp7) {
          v3 = tmp;
          throw tmp7;
        }
      }
    })();
  },
};
const items1 = [RPC_AUTHENTICATED_SCOPE, RPC_EMBEDDED_APP_SCOPE];
obj3.scope = { [RPC_SCOPE_CONFIG.ANY]: items1 };
obj[RPCCommands.OPEN_EXTERNAL_LINK] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_EXTERNAL_LINK, obj3);
let obj4 = {
  validation(arg0) {
    return createRpcJoiSchemaObjectDefault(arg0);
  },
  scope: null,
  handler(socket) {
    socket = socket.socket;
    const result = RPCHelpers.validatePostMessageTransport(socket.transport);
    if (set.has(obj2.validateApplication(socket.application))) {
      const result1 = socketFrameVisibility.validateSocketFrameVisible(socket);
      const obj3 = { screen: constants2.CONNECTIONS };
      openUserSettings.openUserSettings(obj3);
      const tmpResult = socketFrameVisibility;
    } else {
      const obj4 = { errorCode: constants.UNAUTHORIZED_FOR_APPLICATION };
      const tmp9 = new RPCErrorDefault(obj4, "Command not available for this application");
      throw tmp9;
    }
    obj2 = RPCHelpers;
  },
};
const items2 = [RPC_AUTHENTICATED_SCOPE];
obj4.scope = { [RPC_SCOPE_CONFIG.ANY]: items2 };
obj[RPCCommands.NAVIGATE_TO_CONNECTIONS] = obj4;
CONTEXT_MENU_ICON_NAMES = fn(16379);
let obj6 = {
  scope: null,
  handler(socket) {
    socket = socket.socket;
    ({ custom_id: importDefault, message: dependencyMap, link_id: asyncGeneratorStep } = socket.args);
    let result = socket(14341).validatePostMessageTransport(socket.transport);
    let obj = socket(14341);
    const validateApplicationResult = socket(14341).validateApplication(socket.application);
    c4 = validateApplicationResult;
    if (null == validateApplicationResult) {
      const obj3 = { errorCode: constants.INVALID_COMMAND };
      const tmp23 = new RPCErrorDefault(obj3, "No application.");
      throw tmp23;
    } else {
      if (tmpResult.isEmbeddedApplication(socket.application)) {
        const result1 = tmp(16397).validateSocketFrameVisible(socket);
        const promise = new Promise((arg0) => {
          closure_0 = arg0;
          const obj2 = { applicationId, customId, linkId, channelId: null, message: null, onShare: null };
          let obj = openActivityShareLinkModal;
          const tmp = getFrameChannelIdDefault;
          obj2.channelId = tmp(validateEmbeddedAppFrame.tryValidateEmbeddedAppFrame(socket));
          obj2.message = message;
          obj2.onShare = function onShare(didSendMessage, didCopyLink) {
            let tmp2 = didCopyLink;
            if (!didCopyLink) {
              tmp2 = didSendMessage;
            }
            closure_0({ success: tmp2, didCopyLink, didSendMessage });
            const obj = { success: tmp2, didCopyLink, didSendMessage };
          };
          const result = obj.openActivityShareLinkModal(obj2);
        });
        return promise;
      } else {
        const obj4 = { errorCode: constants.INVALID_COMMAND };
        const tmp10 = new RPCErrorDefault(obj4, "This application cannot access this API");
        throw tmp10;
      }
      tmpResult = tmp(2157);
    }
    let obj2 = socket(14341);
  },
};
const items3 = [RPC_AUTHENTICATED_SCOPE];
obj6.scope = { [RPC_SCOPE_CONFIG.ANY]: items3 };
obj[RPCCommands.SHARE_LINK] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.SHARE_LINK, obj6);
const size = fn(2);
let result = size.fileFinishedImporting("modules/rpc/server/commands/links.tsx");

export default obj;
