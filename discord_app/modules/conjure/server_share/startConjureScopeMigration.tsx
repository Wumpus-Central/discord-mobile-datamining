// discord_app/modules/conjure/server_share/startConjureScopeMigration.tsx
import util from "../../../intl/index.native.tsx";
import retryAsyncDefault from "../../../../discord_common/js/packages/backoff/retryAsync.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import createNonce from "../../messages/createNonce.tsx";
import conjureUserMessageLimit from "../chat/conjureUserMessageLimit.tsx";
import conjureSendToProject from "../connection/conjureSendToProject.tsx";
import openConjureProjectInBuilderDefault from "../projects/openConjureProjectInBuilder.native.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

require = fn;
function sendWithRetry() {
  const self = this;
  const apply = closure_9.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_9 = async function _sendWithRetry(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          closure_131_2 = dependencyMap;
          closure_131_3 = undefined;
          closure_131_3 = createNonce.createNonce();
          c6 = 1;
          const obj4 = {
            maxAttempts: 2,
            delayMs() {
              return 1500;
            },
            beforeRetry() {
              return closure_0(7996).forgetEarlyTicket(closure_1_0);
            },
          };
          c7 = 2;
          c8 = 1;
          const obj5 = { value: retryAsyncDefault(() => dependencyMap(closure_1_3), obj4), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        c6 = 0;
        closure_131_4 = closure_5;
        const obj7 = { projectId: closure_131_0, err: closure_131_4 };
        closure_132_5.warn(closure_131_1, obj7);
        c8 = 3;
        return { value: false, done: true };
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        c8 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        c6 = 0;
        c8 = 3;
        return { value: true, done: true };
      }
    } catch (tmp17) {
      closure_5 = tmp17;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp17;
      } else {
        c7 = tmp;
      }
    }
  }
};
function sendConjureScopeMigration(id, removed) {
  obj = id(11049);
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(id.id);
  let publishState;
  if (publishStatus != null) {
    publishState = publishStatus.publishState;
  }
  const result = obj.conjureProjectHasBuild(id, publishState);
  const intl = tmp(1114).intl;
  const string = intl.string;
  if (result) {
    const stringResult = string(obj[removed]);
    const trim = "".trim;
    const trimmed = "".trim();
    let combined = stringResult;
    if ("" !== trimmed) {
      const _HermesInternal = HermesInternal;
      combined = "" + stringResult + "\n\n" + trimmed;
    }
  } else {
    string(obj2[removed]);
  }
  id = id.id;
  id(11323).watchConjureMoveTurn(
    id.id,
    sendWithRetry(id, "scope migration message failed", (nonce) =>
      conjureSendToProject.sendConjureMessageToProject(id, stringResult1, nonce),
    ),
  );
  const tmpResult = id(11323);
}
const logger = new fn(4).Logger("startConjureScopeMigration");
let obj = { added: _modDef4499.YXmrDJ, removed: _modDef4499.OYaecm, moved: _modDef4499.EmQX8f };
let obj2 = { added: _modDef4499.QxOTur, removed: _modDef4499.vmlwZE, moved: _modDef4499.Ot15Gc };
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_share/startConjureScopeMigration.tsx");

export default function startConjureScopeMigration(id, removed) {
  openConjureProjectInBuilderDefault(id);
  sendConjureScopeMigration(id, removed);
}
export function conjureScopeMigrationMessage(arg0) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "";
  }
  const intl = util.intl;
  const stringResult = intl.string(obj[arg0]);
  const trimmed = str.trim();
  let combined = stringResult;
  if ("" !== trimmed) {
    const _HermesInternal = HermesInternal;
    combined = "" + stringResult + "\n\n" + trimmed;
  }
  return combined;
}
export function conjureScopeMigrationRequestMaxLength() {
  const values = Object.values(obj);
  items = [
    ...values.map((item) => {
      const intl = util.intl;
      return intl.string(item).length;
    }),
  ];
  return conjureUserMessageLimit.CONJURE_USER_MESSAGE_MAX_LENGTH - Math.max.apply(items) - 2;
}
export function sendConjureScopeMigrationMessage(id, intl) {
  closure_0 = id;
  closure_1 = intl;
  return sendWithRetry(id, "scope migration message failed", (nonce) =>
    conjureSendToProject.sendConjureMessageToProject(id, stringResult1, nonce),
  );
}
export function sendConjureCopyConversion(id, trimmed, combined) {
  closure_0 = id;
  const changes = trimmed;
  const fallbackContent = combined;
  return sendWithRetry(id, "copy conversion message failed", (nonce) =>
    conjureSendToProject.sendConjureCopyConversionToProject(closure_0, { changes, fallbackContent, nonce }),
  );
}
export { sendConjureScopeMigration };
