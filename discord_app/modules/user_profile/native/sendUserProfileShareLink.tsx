// discord_app/modules/user_profile/native/sendUserProfileShareLink.tsx
import MessageActionCreatorsDefault from "../../../actions/MessageActionCreators.tsx";
import MessageParserDefault from "../../messages/MessageParser.tsx";
import formatResults from "../../share/formatResults.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";

require = fn;
let closure_6 = async function _resolveUserProfileShareDestinations() {
  closure_1 = tmp2;
  closure_129_0 = _require;
  await Promise.allSettled(closure_0.map(formatResults.getOrResolveChannelIdFromDestinationId));
  return value.map((status, index) => {
    const obj = { destination: closure_1_0[index], channelId: null };
    let tmp = null;
    if ("fulfilled" === status.status) {
      value = status.value;
      if (value == null) {
        value = null;
      }
      tmp = value;
    }
    obj.channelId = tmp;
    return obj;
  });
};
let closure_7 = async function _sendToChannel(arg0) {
  if (c2 === 2) {
    c2 = 3;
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
      c2 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else if (null == closure_0) {
          c2 = 3;
          return { value: false, done: true };
        } else {
          channel = channel.getChannel(tmp16);
          let flag = null != channel;
          if (flag) {
            const obj3 = MessageActionCreatorsDefault;
            const id = channel.id;
            const obj6 = { location: constants.USER_PROFILE };
            c3 = 1;
            c2 = 1;
            const obj7 = {
              value: obj3.sendMessage(id, MessageParserDefault.parse(channel, tmp17), false, obj6),
              done: false,
            };
            return obj7;
          }
        }
      } else if (arg0 === 1) {
        c2 = 3;
        throw value;
      } else {
        flag = true;
        if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        }
      }
      c2 = 3;
      const obj8 = { value: flag, done: true };
      return obj8;
    } catch (tmp11) {
      c2 = tmp;
      throw tmp11;
    }
  }
};
let closure_8 = async function _sendUserProfileShareLink() {
  closure_2 = tmp4;
  closure_130_0 = _require;
  closure_130_1 = closure_1;
  await Promise.allSettled(
    closure_0.map((channelId) =>
      (function sendToChannel() {
        const self = this;
        const apply = closure_1_7.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(channelId.channelId, closure_1_1),
    ),
  );
  closure_130_2 = value;
  closure_130_3 = { sentDestinations: [], failedDestinations: [] };
  const item = closure_130_2.forEach((status, index) => {
    const destination = closure_1_0[index].destination;
    if ("fulfilled" === status.status) {
      if (status.value) {
        const sentDestinations = closure_1_3.sentDestinations;
        sentDestinations.push(destination);
      }
    }
    const failedDestinations = closure_1_3.failedDestinations;
    failedDestinations.push(destination);
  });
  return closure_130_3;
};
const MessageSendLocation = fn(5247).MessageSendLocation;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/sendUserProfileShareLink.tsx");

export default function sendUserProfileShareLink() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function resolveUserProfileShareDestinations() {
  const self = this;
  const apply = closure_6.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
