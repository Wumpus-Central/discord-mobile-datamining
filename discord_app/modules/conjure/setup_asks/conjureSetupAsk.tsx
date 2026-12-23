// discord_app/modules/conjure/setup_asks/conjureSetupAsk.tsx
import conjureChatTurns from "../chat/conjureChatTurns.tsx";
import conjureSettingsRequest from "../settings/conjureSettingsRequest.tsx";
import ConjureSecretRequestState from "../secrets/ConjureSecretRequestState.tsx";
import conjureSettingsAsks from "../settings/conjureSettingsAsks.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureSettingsStore from "../settings/ConjureSettingsStore.tsx";

const require = globalThis.__r;

require = fn;
function conjureSetupAskState(ask, settings) {
  if ("keys" === ask.kind) {
    ({ request, status } = ask);
    let secrets;
    if (settings != null) {
      secrets = settings.secrets;
    }
    if (secrets == null) {
      secrets = [];
    }
    const found = secrets.filter((set) => set.set);
    const fields = request.fields;
    let str5 = "saved";
    if ("received" !== status) {
      str5 = status;
    }
    const obj2 = { status: str5, presentation: "button", needed: null, form: null };
    let num2 = 0;
    if ("open" === status) {
      num2 = fields.filter((name) => !set.has(name.name)).length;
    }
    obj2.needed = num2;
    const obj3 = { kind: "keys", request };
    obj2.form = obj3;
    return obj2;
  } else {
    ({ request: request2, saved } = ask);
    ({ askId, superseded } = ask);
    conjureSettingsAsks;
    let str3 = "canceled";
    if (!ask.canceled) {
      let str = "saved";
      if (!tmp10) {
        let str2 = "open";
        if (superseded) {
          str2 = "superseded";
        }
        str = str2;
      }
      str3 = str;
    }
    const obj = {
      status: str3,
      presentation: conjureSettingsRequest.conjureSettingsRequestPresentation(request2, settings),
      needed: null,
      form: null,
    };
    let num = 0;
    if ("open" === str3) {
      num = conjureSettingsRequest.conjureSettingsRequestNeeded(request2, settings, saved);
      const tmp7Result2 = conjureSettingsRequest;
    }
    obj.needed = num;
    const obj4 = { kind: "settings", request: request2, askId };
    obj.form = obj4;
    return obj;
  }
}
function newestOpenSetupAsk(value, stateFromStores) {
  let tmp3;
  let tmp7;
  let tmp = savedSettingsRequests;
  if (savedSettingsRequests === undefined) {
    tmp = set;
  }
  let diff = value.length - 1;
  if (0 <= diff) {
    while (true) {
      tmp3 = value[diff];
      if (null != tmp3) {
        if ("assistant" === tmp3.role) {
          let obj12 = conjureChatTurns;
          let secretRequest;
          if (obj12.turnSettled(tmp3)) {
            secretRequest = tmp3.secretRequest;
          }
          if (null != secretRequest) {
            if (secretRequest.fields.length > 0) {
              let obj = { kind: "keys", request: secretRequest, status: null };
              let tmp15Result = ConjureSecretRequestState;
              let secrets;
              if (stateFromStores != null) {
                secrets = stateFromStores.secrets;
              }
              let result = tmp15Result.secretRequestStatuses(value, secrets);
              let str = result.get(tmp3.render_id);
              if (str == null) {
                str = "open";
              }
              obj.status = str;
              tmp7 = obj;
              if (null != tmp7) {
                break;
              }
            }
          }
          let tmp15Result6 = conjureSettingsAsks;
          let result1 = tmp15Result6.messageSettingsRequest(tmp3);
          tmp7 = null;
          if (null != result1) {
            let obj3 = {
              kind: "settings",
              request: result1,
              askId: null,
              canceled: null,
              saved: null,
              superseded: null,
            };
            ({ id: obj2.askId, setupRequestCanceled: obj2.canceled } = tmp3);
            let tmp15Result7 = conjureSettingsAsks;
            obj3.saved = tmp15Result7.conjureSettingsRequestSaved(tmp3.id, value, tmp);
            let tmp15Result8 = conjureSettingsAsks;
            let result2 = tmp15Result8.supersededSettingsRequests(value);
            obj3.superseded = result2.has(tmp3.id);
            tmp7 = obj3;
          }
        }
      }
      diff = diff - 1;
    }
    if (null != tmp3.turn_id) {
      if (null == tmp3.settled_at) {
        const tmp15Result9 = conjureChatTurns;
        const tmp9 = value[tmp15Result9.findTurnSegment(tmp15Result9, value, tmp3.turn_id)];
        let finished;
        if (tmp9 != null) {
          finished = tmp9.finished;
        }
        if (!finished) {
          return null;
        }
      }
    }
    const needed = conjureSetupAskState(tmp7, stateFromStores).needed;
    let tmp14 = null;
    if (needed > 0) {
      const obj4 = { id: conjureChatTurns.setupRequestId(tmp3), needed, form: tmp13 };
      tmp14 = obj4;
      const tmp15Result10 = conjureChatTurns;
    }
    return tmp14;
  }
  return null;
}
const set = new Set();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/setup_asks/conjureSetupAsk.tsx");

export { conjureSetupAskState };
export { newestOpenSetupAsk };
export function useConjureSetupAskBar(projectId, memo) {
  _require = projectId;
  closure_1 = memo;
  items = [ConjureSettingsStore];
  const items1 = [projectId];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureSettingsStore.getSettings(closure_0),
    items1,
  );
  let obj = require("initialize");
  const savedSettingsRequests = require("conjureSettingsAsks").useSavedSettingsRequests();
  const items2 = [memo, stateFromStores, savedSettingsRequests];
  memo = id.useMemo(() => newestOpenSetupAsk(closure_1, stateFromStores, savedSettingsRequests), items2);
  id = undefined;
  if (memo != null) {
    id = memo.id;
  }
  let obj4 = { ask: memo, dismiss: null };
  const items3 = [id, projectId];
  obj4.dismiss = id.useCallback(
    savedSettingsRequests(function* () {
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
          return { value: "JSON", done: null };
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
              const obj4 = { value, done: true };
              return obj4;
            } else {
              projectId = tmp7;
              closure_128_0 = undefined;
              if (null != id) {
                dependencyMap = 1;
                const obj5 = { method: "POST", query: null };
                const obj7 = { id };
                obj5.query = obj7;
                c3 = 2;
                c4 = 1;
                const obj9 = {
                  value: projectId(11165).fetchConjureWorker(projectId, "/agent/cancel-setup-request", obj5),
                  done: false,
                };
                return obj9;
              }
            }
          } else {
            if (1 === tmp7) {
              dependencyMap = 0;
              const obj10 = { text: null, variant: "critical" };
              const intl2 = projectId(1114).intl;
              obj10.text = intl2.string(tmp3(4497).FFdCVj);
              tmp3(8066).showToast(obj10);
              const obj6 = tmp3(8066);
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_128_0 = value;
              if (closure_128_0.ok) {
                const obj11 = {
                  type: "CONJURE_CHAT_SETUP_REQUEST_CANCELED",
                  projectId: closure_129_0,
                  id: closure_129_4,
                };
                tmp3(572).dispatch(obj11);
                const obj = tmp3(572);
                const obj12 = { text: null, variant: "success" };
                const intl = projectId(1114).intl;
                obj12.text = intl.string(tmp3(4497)["XXvWV+"]);
                tmp3(8066).showToast(obj12);
                dependencyMap = 0;
                const obj3 = tmp3(8066);
              } else {
                const _Error = Error;
                const _HermesInternal = HermesInternal;
                const error = new Error("Cancel setup request failed (" + closure_128_0.status + ")");
                throw error;
              }
            }
            dependencyMap = 0;
            c4 = 3;
            const obj13 = { value, done: true };
            return obj13;
          }
          c4 = 3;
        } catch (tmp39) {
          if (tmp4 === dependencyMap) {
            c4 = tmp2;
            throw tmp39;
          } else {
            c3 = tmp;
          }
        }
      }
    }),
    items3,
  );
  return obj4;
}
