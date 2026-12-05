// discord_app/modules/conjure/preview_add_bot_prompt/conjurePreviewAddBotPromptConnection.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import conjureProjectSockets from "../connection/conjureProjectSockets.tsx";
import conjureBotPermissions from "../publish/conjureBotPermissions.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
function conjurePreviewBotAdded(arg0) {
  const integrationStatus = ConjureProjectStore.getIntegrationStatus(arg0);
  let prop;
  if (integrationStatus != null) {
    prop = integrationStatus.integration_installed;
  }
  if (true !== prop) {
    return tmp3;
  } else {
    let obj = require;
    let result = dependencyMap;
    if (obj2.approvesConjureProjectPermissions(integrationStatus)) {
      obj = obj(7797);
      result = obj.conjurePendingBotPermissions(integrationStatus);
      let tmp5 = null == result;
    } else {
      tmp5 = true !== integrationStatus.bot_permissions_changed;
    }
    obj2 = conjureBotPermissions;
  }
}
let closure_7 = async function _answerIfBotReady(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: "JSON" };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_3 = tmp3;
          closure_2 = tmp7;
          closure_130_0 = closure_0;
          closure_130_1 = closure_1;
          closure_130_2 = true;
          c4 = 1;
          c5 = 2;
          c6 = 1;
          const obj6 = { value: ConjureActionCreators.getProject(closure_0), done: false };
          return obj6;
        }
      } else {
        if (1 === tmp7) {
          c4 = 0;
          closure_130_2 = false;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c4 = 0;
        }
        if (closure_131_6.get(closure_130_0) === closure_130_1.id) {
          if (!closure_130_2) {
            const obj7 = {
              type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET",
              projectId: closure_130_0,
              prompt: closure_130_1,
            };
            closure_131_1(closure_131_2[3]).dispatch(obj7);
            const obj2 = closure_131_1(closure_131_2[3]);
          }
          closure_131_8(closure_130_0, closure_130_1.id, "added");
        }
        c6 = 3;
      }
    } catch (tmp34) {
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp34;
      } else {
        c5 = tmp;
      }
    }
  }
};
function answerConjurePreviewAddBotPrompt(projectId, id, added, arg3) {
  closure_0 = id;
  closure_1 = added;
  items = arg3;
  if (arg3 === undefined) {
    items = [];
  }
  let flag = conjureProjectSockets.sendOnConjureSocket(projectId, "preview bot answer", (sendPreviewBotAnswer) =>
    sendPreviewBotAnswer.sendPreviewBotAnswer(closure_0, closure_1, items),
  );
  if (flag) {
    const obj3 = { type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET", projectId, prompt: null };
    DispatcherDefault.dispatch(obj3);
    flag = true;
  }
  return flag;
}
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/conjure/preview_add_bot_prompt/conjurePreviewAddBotPromptConnection.tsx",
);

export { conjurePreviewBotAdded };
export const previewAddBotPromptFrameHandlers = {
  preview_add_bot_prompt(prompt, projectId) {
    projectId = projectId.projectId;
    const _prompt = prompt.prompt;
    let id;
    if (_prompt != null) {
      id = _prompt.id;
    }
    if (id == null) {
      id = null;
    }
    const result = map.set(projectId, id);
    if (null != _prompt) {
      const integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
      let prop;
      if (integrationStatus != null) {
        prop = integrationStatus.integration_installed;
      }
      if (true !== prop) {
        if (tmp7) {
          (function answerIfBotReady() {
            const self = this;
            const apply = closure_1_7.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })(projectId, _prompt);
        }
      } else {
        let obj = require;
        let result1 = dependencyMap;
        if (obj2.approvesConjureProjectPermissions(integrationStatus)) {
          obj = obj(7797);
          result1 = obj.conjurePendingBotPermissions(integrationStatus);
          let tmp9 = null == result1;
        } else {
          tmp9 = true !== integrationStatus.bot_permissions_changed;
        }
        obj2 = conjureBotPermissions;
      }
    }
    DispatcherDefault.dispatch({ type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET", projectId, prompt: _prompt });
  },
};
export { answerConjurePreviewAddBotPrompt };
