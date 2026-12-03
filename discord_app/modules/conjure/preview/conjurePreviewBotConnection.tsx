// discord_app/modules/conjure/preview/conjurePreviewBotConnection.tsx
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import conjureProjectSockets from "../connection/conjureProjectSockets.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

require = fn;
function settle(arg0) {
  items = map.get(arg0);
  if (items == null) {
    items = [];
  }
  map.delete(arg0);
  for (const item10011 of items) {
    let item10011Result = item10011();
    continue;
  }
}
let closure_5 = async function _refreshAfterConjurePreviewBotReady(arg0) {
  closure_2 = tmp3;
  closure_129_0 = closure_0;
  await ConjureActionCreators.getProject(closure_0);
  if (1 === tmp7) {
    c3 = 0;
    closure_130_4(closure_129_0);
    c5 = 3;
  } else if (arg0 === 1) {
    c5 = 3;
    throw value;
  } else if (arg0 !== 2) {
    c3 = 0;
  }
  return value;
};
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewBotConnection.tsx");

export const CONJURE_PREVIEW_BOT_WAIT_MS = 5000;
export function requestConjurePreviewBot(arg0) {
  closure_0 = arg0;
  return new Promise((arg0) => {
    let items1 = map.get(closure_0);
    if (items1 == null) {
      items1 = [];
    }
    items = [];
    items[HermesBuiltin.arraySpread(items1, 0)] = arg0;
    const result = map.set(closure_0, items);
    const timerId = setTimeout(arg0, 20000);
    if (
      !obj.sendOnConjureSocket(closure_0, "builder opened", (sendBuilderOpened) =>
        sendBuilderOpened.sendBuilderOpened(),
      )
    ) {
      settle(closure_0);
    }
    obj = conjureProjectSockets;
  });
}
export function refreshAfterConjurePreviewBotReady() {
  const self = this;
  const apply = closure_5.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
