// discord_app/modules/rpc/server/commands/userProfile.tsx
import validateEmbeddedAppFrameDefault from "../../helpers/validateEmbeddedAppFrame.tsx";
import createSocketGateDefault from "../../helpers/createSocketGate.tsx";
import socketFrameVisibility from "../../helpers/socketFrameVisibility.tsx";
import getFrameProfileContextDefault from "../../helpers/getFrameProfileContext.tsx";
import userProfile from "../../helpers/userProfile.native.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function openUserProfileForSocket() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_6 = async function _openUserProfileForSocket(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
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
          let userId = closure_1;
          const tmp23 = validateEmbeddedAppFrameDefault(userId);
          const frame = tmp23.frame;
          let iframeId = tmp23.iframeId;
          ({ guildId: c3, channelId: c4 } = getFrameProfileContextDefault(frame));
          const tmp19 = userId;
          const tmp24 = getFrameProfileContextDefault(frame);
          if (obj8.isEmbeddedAppFrameVisible(frame)) {
            let tryAcquireResult = null;
            if (!tmp25Result.isAnyUserProfileOpen()) {
              tryAcquireResult = React4.tryAcquire(tmp19);
            }
            if (null == tryAcquireResult) {
              c4 = 3;
            } else {
              iframeId = {};
              const promise = new Promise((fn) => {
                userId = fn;
                c1 = false;
                iframeId = false;
                if (!obj.openUserProfile(obj2)) {
                  tryAcquireResult({ startCooldown: false });
                  fn(false);
                }
                obj = userId(iframeId[7]);
                obj2 = {
                  userId,
                  iframeId,
                  guildId,
                  channelId,
                  canOpen() {
                    const tmp = !closure_0(closure_2[6]).isEmbeddedAppFrameVisible(frame);
                    closure_2 = tmp;
                    return !tmp;
                  },
                  onOpen() {
                    if (!c1) {
                      tryAcquireResult({ startCooldown: false });
                      closure_0(true);
                    }
                  },
                  onClose() {
                    c1 = true;
                    let obj;
                    if (closure_2) {
                      obj = { startCooldown: false };
                    }
                    tryAcquireResult(obj);
                    closure_0(false);
                  },
                };
              });
              c3 = 1;
              c4 = 1;
              const obj5 = { value: promise, done: false };
              return obj5;
            }
            tmp25Result = userProfile;
          } else {
            c4 = 3;
            const obj6 = { value: { opened: false }, done: true };
            return obj6;
          }
          obj8 = socketFrameVisibility;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 !== 2) {
        iframeId.opened = value;
      }
      c4 = 3;
      let obj = { value, done: true };
      return obj;
    } catch (tmp14) {
      c4 = tmp;
      throw tmp14;
    }
  }
};
const RPCCommands = fn(1071).RPCCommands;
let closure_4 = createSocketGateDefault({ cooldownMs: 1000 });
let obj = {};
const CONTEXT_MENU_ICON_NAMES = fn(16379);
obj[RPCCommands.OPEN_USER_PROFILE] = CONTEXT_MENU_ICON_NAMES.createRPCCommand(RPCCommands.OPEN_USER_PROFILE, {
  scope: fn(5920).RPC_EMBEDDED_APP_SCOPE,
  handler(socket) {
    return openUserProfileForSocket(socket.socket, socket.args.user_id);
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/rpc/server/commands/userProfile.tsx");

export default obj;
export { openUserProfileForSocket };
