// discord_app/modules/conjure/remix/conjureCopyPlan.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import ConjureConnectionStore from "../connection/ConjureConnectionStore.tsx";
import ConjureRemix from "ConjureRemix.tsx";
import useIsConjureProjectLive from "../publish/useIsConjureProjectLive.tsx";
import conjureMoveSettling from "../server_share/conjureMoveSettling.tsx";
import conjureUserMessageLimit from "../chat/conjureUserMessageLimit.tsx";
import startConjureScopeMigration from "../server_share/startConjureScopeMigration.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyPlan.tsx");

export function conjureCopyConversionMessage(arg0, arg1) {
  let str = arg2;
  if (arg2 === undefined) {
    str = "";
  }
  let str2 = arg0;
  if (arg0 == null) {
    str2 = "";
  }
  const trimmed = str2.trim();
  let str3 = "this app";
  if ("" !== trimmed) {
    str3 = trimmed;
  }
  const intl = util.intl;
  if ("added" === arg1) {
    let S7cmxq = _modDef4499.nN91Bk;
  } else {
    S7cmxq = _modDef4499.S7cmxq;
  }
  const formatToPlainStringResult = intl.formatToPlainString(S7cmxq, { projectName: str3 });
  const trimmed1 = str.trim();
  let combined = formatToPlainStringResult;
  if ("" !== trimmed1) {
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + "\n\n" + trimmed1;
  }
  return combined;
}
export function conjureCopyChangesMaxLength() {
  let str = name;
  if (name === undefined) {
    str = "";
  }
  let str2 = str;
  if (str == null) {
    str2 = "";
  }
  const trimmed = str2.trim();
  let str3 = "this app";
  let str4 = "this app";
  if ("" !== trimmed) {
    str4 = trimmed;
  }
  const intl = util.intl;
  const formatToPlainStringResult = intl.formatToPlainString(_modDef4499.nN91Bk, { projectName: str4 });
  const trimmed1 = "".trim();
  let combined = formatToPlainStringResult;
  if ("" !== trimmed1) {
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + "\n\n" + trimmed1;
  }
  if (str == null) {
    str = "";
  }
  const trimmed2 = str.trim();
  if ("" !== trimmed2) {
    str3 = trimmed2;
  }
  const intl2 = util.intl;
  const formatToPlainStringResult1 = intl2.formatToPlainString(_modDef4499.S7cmxq, { projectName: str3 });
  const trimmed3 = "".trim();
  let combined1 = formatToPlainStringResult1;
  if ("" !== trimmed3) {
    const _HermesInternal2 = HermesInternal;
    combined1 = "" + formatToPlainStringResult1 + "\n\n" + trimmed3;
  }
  const bound = Math.max(combined.length, combined1.length);
  return conjureUserMessageLimit.CONJURE_USER_MESSAGE_MAX_LENGTH - bound - 2;
}
export function conjureCopyKeepsUpdates(install_scope, id1, arg2, arg3) {
  let str = arg3;
  if (arg3 === undefined) {
    str = "";
  }
  let tmp = arg2;
  if (arg2) {
    tmp = "" === str.trim();
  }
  if (tmp) {
    tmp = !ConjureRemix.conjureCopyChangesType(install_scope, id1);
  }
  return tmp;
}
export function conjureCopyAutoPublishes(install_scope, id1, arg2, arg3) {
  let str = arg3;
  if (arg3 === undefined) {
    str = "";
  }
  let isConjureProjectLiveResult = arg4;
  if (arg4 === undefined) {
    isConjureProjectLiveResult = useIsConjureProjectLive.isConjureProjectLive(install_scope);
  }
  if (str === undefined) {
    str = "";
  }
  let tmp4 = arg2;
  if (arg2) {
    tmp4 = "" === str.trim();
  }
  if (tmp4) {
    tmp4 = !ConjureRemix.conjureCopyChangesType(install_scope, id1);
  }
  let tmp7 = tmp4;
  if (tmp7) {
    tmp7 = null == id1 || isConjureProjectLiveResult;
    const tmp9 = null == id1 || isConjureProjectLiveResult;
  }
  return tmp7;
}
export function sendConjureCopyFirstMessage(name, id, id1, arg3) {
  let str = arg3;
  if (arg3 === undefined) {
    str = "";
  }
  const trimmed = str.trim();
  if (obj.conjureCopyChangesType(name, id1)) {
    let str3 = "removed";
    if (null != id1) {
      str3 = "added";
    }
    const result = conjureMoveSettling.startConjureMoveSettling(id);
    const tmp2Result = conjureMoveSettling;
    let str4 = name.name;
    let str5 = trimmed;
    if (trimmed === undefined) {
      str5 = "";
    }
    if (str4 == null) {
      str4 = "";
    }
    const trimmed1 = str4.trim();
    let str6 = "this app";
    if ("" !== trimmed1) {
      str6 = trimmed1;
    }
    const intl = util.intl;
    if ("added" === str3) {
      let S7cmxq = _modDef4499.nN91Bk;
    } else {
      S7cmxq = _modDef4499.S7cmxq;
    }
    const obj2 = { projectName: str6 };
    const formatToPlainStringResult = intl.formatToPlainString(S7cmxq, obj2);
    const trimmed2 = str5.trim();
    let combined = formatToPlainStringResult;
    if ("" !== trimmed2) {
      const _HermesInternal = HermesInternal;
      combined = "" + formatToPlainStringResult + "\n\n" + trimmed2;
    }
    return startConjureScopeMigration.sendConjureCopyConversion(id, trimmed, combined);
  } else {
    if ("" !== trimmed) {
      sendUserMessage(id, trimmed);
    }
    return Promise.resolve(true);
  }
  obj = ConjureRemix;
}
