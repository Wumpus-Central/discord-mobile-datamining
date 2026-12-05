// discord_app/modules/conjure/preview_add_bot_prompt/useConjurePreviewAddBotPrompt.tsx
import conjureBotPermissions from "../publish/conjureBotPermissions.tsx";
import conjurePreviewAddBotPromptConnection from "conjurePreviewAddBotPromptConnection.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePreviewAddBotPromptStore from "ConjurePreviewAddBotPromptStore.tsx";

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview_add_bot_prompt/useConjurePreviewAddBotPrompt.tsx");

export function useConjurePreviewAddBotPrompt(projectId, guildId) {
  _require = projectId;
  closure_1 = guildId;
  items = [id];
  const items1 = [projectId];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let _prompt = null;
      if (null != closure_0) {
        _prompt = ConjurePreviewAddBotPromptStore.getPrompt(tmp);
      }
      return _prompt;
    },
    items1,
  );
  let obj = require("initialize");
  const items2 = [closure_6];
  const items3 = [projectId];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      let result = null;
      if (null != closure_0) {
        result = conjureBotPermissions.conjurePendingBotPermissions(ConjureProjectStore.getIntegrationStatus(tmp));
      }
      return result;
    },
    items3,
  );
  const items4 = [stateFromStores1];
  const memo = adding.useMemo(() => {
    if (null == stateFromStores1) {
      items = [];
    } else {
      items = conjureBotPermissions.conjureBotPermissionNames(tmp);
    }
    return items;
  }, items4);
  const tmp4 = memo(adding.useState(false), 2);
  adding = tmp4[0];
  closure_6 = tmp4[1];
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  if (id == null) {
    id = null;
  }
  const items5 = [id, guildId, projectId];
  const onAddBot = obj3.useCallback(
    stateFromStores1(function* () {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              projectId = tmp7;
              closure_128_0 = undefined;
              if (null != projectId) {
                if (null != id) {
                  closure_6(true);
                  c3 = 1;
                  const integrationStatus = closure_1_6.getIntegrationStatus(projectId);
                  if (obj14.approvesConjureProjectPermissions(integrationStatus)) {
                    let prop;
                    if (integrationStatus != null) {
                      prop = integrationStatus.integration_installed;
                    }
                    if (true !== prop) {
                      c4 = 3;
                      c5 = 1;
                      const obj5 = { value: projectId(tmp55[8]).requestConjurePreviewBot(projectId), done: false };
                      return obj5;
                    } else {
                      closure_128_0 = projectId(tmp55[6]).conjurePendingBotPermissions(
                        closure_1_6.getIntegrationStatus(closure_129_0),
                      );
                      if (null != closure_128_0) {
                        c4 = 4;
                        c5 = 1;
                        const obj9 = { value: tmp3(tmp55[9])(closure_129_0, closure_128_0), done: false };
                        return obj9;
                      }
                      const obj6 = projectId(tmp55[6]);
                    }
                  } else {
                    c4 = 2;
                    c5 = 1;
                    const obj11 = {
                      value: projectId(tmp55[7]).requestConjureInstallConsent(projectId, tmp3),
                      done: false,
                    };
                    return obj11;
                  }
                  obj14 = projectId(tmp55[6]);
                }
              }
              c5 = 3;
              return { value: "JSON", done: "JSON" };
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_129_6(false);
            throw tmp55;
          } else if (2 === tmp7) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_6(false);
              c5 = 3;
              const obj12 = { value, done: true };
              return obj12;
            }
          } else if (3 === tmp7) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_6(false);
              c5 = 3;
              const obj13 = { value, done: true };
              return obj13;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_6(false);
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          }
          c3 = 0;
          closure_129_6(false);
          let result = projectId(tmp55[10]).conjurePreviewBotAdded(closure_129_0);
          if (result) {
            _prompt = _prompt.getPrompt(closure_129_0);
            id = undefined;
            if (_prompt != null) {
              id = _prompt.id;
            }
            result = id === closure_129_7;
          }
          if (result) {
            const result1 = projectId(tmp55[10]).answerConjurePreviewAddBotPrompt(
              closure_129_0,
              closure_129_7,
              "added",
            );
            const obj8 = projectId(tmp55[10]);
          }
          const obj7 = projectId(tmp55[10]);
        } catch (tmp55) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp55;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items5,
  );
  const items6 = [id, projectId];
  const callback1 = obj3.useCallback(() => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = null != id;
    }
    if (tmp2) {
      const result = conjurePreviewAddBotPromptConnection.answerConjurePreviewAddBotPrompt(closure_0, id, "skipped");
    }
  }, items6);
  const items7 = [stateFromStores, memo, adding, onAddBot, callback1];
  return adding.useMemo(() => {
    let tmp2 = null;
    if (null != stateFromStores) {
      const obj = { prompt: tmp, permissions: memo, adding, onAddBot, onDismiss: callback1 };
      tmp2 = obj;
    }
    return tmp2;
  }, items7);
}
