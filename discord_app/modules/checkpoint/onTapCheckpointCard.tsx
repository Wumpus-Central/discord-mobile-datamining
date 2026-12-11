// discord_app/modules/checkpoint/onTapCheckpointCard.tsx
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ChannelStore from "../../stores/ChannelStore.tsx";

const require = fn;
let closure_4 = async function _onTapCheckpointCard(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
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
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          ({ message: closure_129_0, authorId: closure_129_1 } = closure_0);
          c3 = 1;
          c4 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            if (obj8.getIsCheckpointEnabled("onTapCheckpointCard")) {
              const result = closure_130_0(closure_130_1[3]).trackCheckpoint2026CardClicked(
                closure_129_1,
                closure_130_3.getChannel(closure_129_0.channel_id),
              );
              const obj2 = closure_130_0(closure_130_1[3]);
              c3 = 2;
              c4 = 1;
              const obj7 = { value: closure_130_0(closure_130_1[4]).openCheckpoint("message_component"), done: false };
              return obj7;
            }
            obj8 = closure_130_0(closure_130_1[2]);
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp17) {
      c4 = tmp;
      throw tmp17;
    }
  }
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/checkpoint/onTapCheckpointCard.tsx");

export function onTapCheckpointCard() {
  const self = this;
  const apply = closure_4.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
