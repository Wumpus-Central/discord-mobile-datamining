// discord_app/modules/rpc/native/server/commands/activities.tsx
import RPCErrorDefault from "../../../RPCError.tsx";
import instant_invite_InstantInviteUtils from "../../../../instant_invite/native/InstantInviteUtils.tsx";
import validateOpenInviteDialog from "../../../helpers/validateOpenInviteDialog.tsx";
import asyncGeneratorStep from "../../../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
let Constants = fn(5989);
({ RPC_AUTHENTICATED_SCOPE, RPC_LOCAL_SCOPE, RPC_SCOPE_CONFIG } = Constants);
Constants = fn(1071);
({ InstantInviteSources: closure_4, RPCCommands, RPCErrors: hasOwnProperty } = Constants);
const NativePermissionTypes = fn(6652).NativePermissionTypes;
let obj = {};
let CONTEXT_MENU_ICON_NAMES = fn(16502);
let obj3 = { scope: null, handler: null };
let obj4 = {};
const items = [fn(5947).OAuth2Scopes.RPC, RPC_LOCAL_SCOPE, RPC_AUTHENTICATED_SCOPE];
obj4[RPC_SCOPE_CONFIG.ANY] = items;
obj3.scope = obj4;
obj3.handler = function handler(socket) {
  socket = socket.socket;
  const result = validateOpenInviteDialog.validateOpenInviteDialog(socket);
  if (null != result.frameId) {
    const obj2 = { errorCode: constants2.UNKNOWN_ERROR };
    const tmp12 = new RPCErrorDefault(obj2, "Cannot support frames (yet)");
    throw tmp12;
  } else {
    const obj3 = { source: constants.ACTIVITY_INVITE, targetApplicationId: null };
    const id = socket.application.id;
    obj3.targetApplicationId = id;
    const result1 = instant_invite_InstantInviteUtils.showInstantInviteActionSheet(tmp4, obj3);
    const tmpResult = instant_invite_InstantInviteUtils;
  }
};
obj[RPCCommands.OPEN_INVITE_DIALOG] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_INVITE_DIALOG, obj3);
CONTEXT_MENU_ICON_NAMES = fn(16502);
let obj6 = { scope: null, handler: null };
let obj7 = {};
const items1 = [fn(5947).OAuth2Scopes.RPC, RPC_LOCAL_SCOPE, RPC_AUTHENTICATED_SCOPE];
obj7[RPC_SCOPE_CONFIG.ANY] = items1;
obj6.scope = obj7;
obj6.handler = function handler(socket) {
  socket = socket.socket;
  return (async () => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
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
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            socket = tmp7;
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            closure_128_2 = undefined;
            closure_128_3 = undefined;
            closure_128_4 = undefined;
            closure_128_5 = undefined;
            const id = socket.application.id;
            closure_128_0 = id;
            if (null == id) {
              const obj4 = { errorCode: constants.INVALID_COMMAND };
              const tmp90 = new tmp3(7861)(obj4, "No application.");
              throw tmp90;
            } else {
              const result = socket(16520).validateSocketFrameVisible(socket);
              let tmp61;
              if (tmp3(7855)(socket)) {
                tmp61 = tmp3(5508)(socket.context.surface);
              }
              closure_128_1 = tmp61;
              if (null == tmp61) {
                const obj5 = { errorCode: constants.UNKNOWN_ERROR };
                const tmp82 = new tmp3(7861)(obj5, "Unable to find selected channel");
                throw tmp82;
              } else {
                const obj6 = { mediaType: "photo", includeBase64: false, selectionLimit: 1 };
                closure_128_2 = obj6;
                if (!obj24.canUseAndroidPhotoPicker(obj6)) {
                  dependencyMap = 1;
                  c3 = 3;
                  c4 = 1;
                  const obj7 = { value: tmp3(6659).requestPermission(constants2.PHOTOS), done: false };
                  return obj7;
                }
                obj24 = tmp3(6653);
              }
              const obj22 = socket(16520);
            }
          }
        } else if (1 === tmp7) {
          dependencyMap = 0;
          const obj8 = { errorCode: constants.UNKNOWN_ERROR };
          const tmp56 = new tmp3(7861)(obj8, "Failed requesting photo permissions");
          throw tmp56;
        } else if (2 === tmp7) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_128_4 = value.assets[0];
            if (null == closure_128_4) {
              const obj10 = { errorCode: constants.UNKNOWN_ERROR };
              const tmp47 = new tmp3(7861)(obj10, "No image selected");
              throw tmp47;
            } else {
              const obj12 = { name: closure_128_4.fileName, type: closure_128_4.type, uri: closure_128_4.uri };
              c3 = 4;
              c4 = 1;
              const obj15 = {
                value: socket(10049).uploadImageAttachment(closure_128_0, closure_128_1, obj12),
                done: false,
              };
              return obj15;
            }
          }
        } else if (3 === tmp7) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 0;
            c4 = 3;
            const obj16 = { value, done: true };
            return obj16;
          } else {
            closure_128_3 = value;
            dependencyMap = 0;
            if (!closure_128_3) {
              const obj17 = { errorCode: constants.UNKNOWN_ERROR };
              const tmp38 = new tmp3(7861)(obj17, "Missing photo permissions");
              throw tmp38;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj18 = { value, done: true };
          return obj18;
        } else {
          closure_128_5 = value;
          if (null != closure_128_5) {
            if (null != closure_128_5.url) {
              if (!(closure_128_5 instanceof tmp3(5985))) {
                const obj = { image_url: closure_128_5.url };
                c4 = 3;
                const obj19 = { value: obj, done: true };
                return obj19;
              }
            }
          }
          const obj21 = { errorCode: constants.UNKNOWN_ERROR };
          const _JSON = JSON;
          const tmp212 = new tmp3(7861)(obj21, JSON.stringify(closure_128_5));
          throw tmp212;
        }
        const result1 = socket(16520).validateSocketFrameVisible(closure_129_0);
        const obj13 = socket(16520);
        c3 = 2;
        c4 = 1;
        const obj23 = { value: tmp3(6653).launchImageLibraryAsync(closure_128_2), done: false };
        return obj23;
      } catch (tmp92) {
        if (tmp4 === dependencyMap) {
          c4 = tmp2;
          throw tmp92;
        } else {
          c3 = tmp;
        }
      }
    }
  })();
};
obj[RPCCommands.INITIATE_IMAGE_UPLOAD] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(
  RPCCommands.INITIATE_IMAGE_UPLOAD,
  obj6,
);
const size = fn(2);
let result = size.fileFinishedImporting("modules/rpc/native/server/commands/activities.tsx");

export default obj;
