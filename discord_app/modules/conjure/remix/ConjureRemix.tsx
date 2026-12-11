// discord_app/modules/conjure/remix/ConjureRemix.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import ConjureActionCreators from "../projects/ConjureActionCreators.tsx";
import ConjureCreateErrors from "../create/ConjureCreateErrors.tsx";
import ConjureWorkerTickets from "../connection/ConjureWorkerTickets.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import Dispatcher from "../../../Dispatcher.tsx";

require = fn;
function startRemix(id, guildId, arg2, onReserved) {
  _require = id;
  ({ name, copy } = arg2);
  ({ preloadPreview: dependencyMap, shareTicket } = onReserved);
  onReserved = onReserved.onReserved;
  closure_5 = undefined;
  closure_12 = undefined;
  let nonce;
  closure_15 = async function _open() {
    const v0 = 0;
    await value;
    if (1 === tmp4) {
      if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        return { value, done: true };
      } else {
        closure_128_0 = value;
        if (null == closure_128_0) {
          c3 = 3;
          return { value: { ok: false, message: closure_129_7, kept: false }, done: true };
        } else if (true !== closure_128_0.remix_accepted) {
          dependencyMap = 2;
          c3 = 1;
          return {
            value: (function acceptOnOlderServer(id) {
              if (closure_8 == null) {
                const obj2 = c0(10818);
                let tmp;
                if (null != closure_1_3) {
                  const obj = { share_ticket: tmp7 };
                  tmp = obj;
                }
                const obj3 = c0(7822);
                closure_8 = obj2
                  .acceptRemix(c0(7822).mintRemixTicket(v0.id, tmp), id, closure_1_1)
                  .catch(() => "rejected");
                const acceptRemixResult = obj2.acceptRemix(c0(7822).mintRemixTicket(v0.id, tmp), id, closure_1_1);
              }
              return closure_8;
            })(closure_128_0.id),
            done: false,
          };
        }
      }
    } else if (2 === tmp4) {
      if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        return { value, done: true };
      } else {
        closure_128_1 = value;
        if ("unreachable" === closure_128_1) {
          closure_129_8 = null;
          closure_129_10 = false;
          c3 = 3;
          return { value: { ok: false, message: closure_129_6, kept: true }, done: true };
        } else if ("rejected" === closure_128_1) {
          if (closure_129_5 != null) {
            tmp36();
          }
          closure_1_5(closure_128_0.id);
          v0(dependencyMap[11]);
          dependencyMap = 3;
          c3 = 1;
          return {
            value: v0(dependencyMap[11])
              .deleteProject(closure_128_0.id)
              .catch(() => {}),
            done: false,
          };
        }
      }
    } else if (arg0 === 1) {
      c3 = 3;
      throw value;
    } else if (arg0 === 2) {
      c3 = 3;
      return { value, done: true };
    } else {
      c3 = 3;
      return { value: { ok: false, message: closure_129_6, kept: false }, done: true };
    }
    return { ok: true, projectId: closure_128_0.id, guildId: closure_129_12 };
  };
  const intl = require("util").intl;
  const stringResult = intl.string(copy(4381).Cn8H0Y);
  c6 = stringResult;
  map = stringResult;
  c8 = null;
  closure_9 = null;
  c10 = false;
  c11 = false;
  let tmp4 = null;
  if (null != guildId) {
    const guild = onReserved.getGuild(guildId);
    let tmp7 = null;
    if (null != guild) {
      tmp7 = null;
      if (tmpResult.canStartConjureProject(guild, "ConjureRemix")) {
        tmp7 = guildId;
      }
      tmpResult = tmp(7736);
    }
    tmp4 = tmp7;
  }
  closure_12 = tmp4;
  nonce = require("createNonce").createNonce();
  let result = map.set(nonce, (projectId, ws_ticket) => {
    map.delete(nonce);
    closure_9 = projectId;
    set.add(projectId);
    const result = ConjureWorkerTickets.rememberCreatedProjectTicket(projectId, ws_ticket);
    closure_0 = projectId;
    Dispatcher.dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId, starting: true });
    const timerId = setTimeout(
      () => copy(572).dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: id, starting: false }),
      30000,
    );
    timestampProducer(projectId);
    if (onReserved != null) {
      tmp7(projectId, closure_12);
    }
    const obj3 = { type: "CONJURE_REMIX_STARTING_SET", projectId, starting: true };
  });
  const tmpResult3 = require("createNonce");
  let obj = { name };
  if (null != tmp4) {
    let obj2 = { guild_id: tmp4 };
    let obj3 = obj2;
  } else {
    obj3 = {};
  }
  const merged = Object.assign(obj3);
  obj.remix_source_project_id = id.id;
  obj.remix_share_ticket = shareTicket;
  obj.remix_copy = copy;
  obj.nonce = nonce;
  const remix = require("ConjureActionCreators").createRemix(obj);
  remix.then(
    (id) => {
      map.delete(nonce);
      set.delete(id.id);
      if (null != id.remix_preview) {
        ConjureActionCreators.applyRemixPreview(id.id, id.remix_preview);
        if (!c11) {
          let tmp7;
          if (dependencyMap != null) {
            tmp7 = dependencyMap(id);
          }
          closure_5 = tmp7;
        }
      }
      if (null == closure_9) {
        id = id.id;
        const obj3 = { type: "CONJURE_REMIX_STARTING_SET", projectId: id, starting: true };
        Dispatcher.dispatch(obj3);
        const _setTimeout = setTimeout;
        const timerId = setTimeout(
          () => copy(572).dispatch({ type: "CONJURE_REMIX_STARTING_SET", projectId: id, starting: false }),
          30000,
        );
      }
      timestampProducer(id.id);
      return id;
    },
    (reason) => {
      let tmp3 = reason instanceof ConjureCreateErrors.ConjureCreateError;
      if (tmp3) {
        tmp3 = "project_limit" === reason.reason;
      }
      if (tmp3) {
        const conjureCreateErrorMessage = ConjureCreateErrors.getConjureCreateErrorMessage(reason);
        const tmpResult = ConjureCreateErrors;
      }
      map.delete(nonce);
      if (null != closure_9) {
        set.delete(closure_9);
        hasOwnProperty(closure_9);
      }
      return null;
    },
  );
  return {
    guildId,
    name,
    copy,
    open() {
      const self = this;
      const apply = closure_15.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    },
    abandon() {
      let tmp = c10;
      if (!c10) {
        tmp = c11;
      }
      if (!tmp) {
        c11 = true;
        promise.then((id) => {
          if (closure_1_5 != null) {
            tmp();
          }
          if (null != id) {
            closure_5(id.id);
          }
        });
      }
    },
  };
}
const ConjureConnectionStore = fn(7858);
({ closeConnection: hasOwnProperty, ensureConnection: closure_6 } = ConjureConnectionStore);
let map = new Map();
const set = new Set();
const subscription = Dispatcher.subscribe("CONJURE_PROJECT_CREATE_PROGRESS", (nonce) => {
  ({ projectId, wsTicket } = nonce);
  value = map.get(nonce.nonce);
  if (value != null) {
    value(projectId, wsTicket);
  }
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/ConjureRemix.tsx");

export function isValidCopyName(str) {
  return str.trim().length >= ConjureProjectTypes.MIN_PROJECT_NAME_LENGTH;
}
export function conjureCopyChangesType(install_scope, id) {
  return ("guild" === install_scope.install_scope) !== (null != id);
}
export const CONJURE_REMIX_STARTING_MAX_MS = 30000;
export function isConjureRemixCreating(c1) {
  return set.has(c1);
}
export function createConjureRemix(c0, arg1, shareTicket) {
  closure_0 = c0;
  closure_1 = arg1;
  closure_2 = shareTicket;
  closure_5 = async function _confirm(arg0) {
    if (c8 === 2) {
      c8 = 3;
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
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_4 = tmp3;
            closure_3 = tmp7;
            closure_131_1 = undefined;
            closure_131_2 = undefined;
            closure_131_3 = undefined;
            closure_131_0 = closure_0;
            ({ name: closure_131_1, copy: closure_131_2 } = closure_1);
            closure_131_3 = closure_2;
            closure_131_4 = undefined;
            closure_131_5 = undefined;
            closure_131_6 = undefined;
            c7 = 1;
            c8 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === tmp7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else if (closure_132_4) {
            c8 = 3;
            return { value: null, done: true };
          } else {
            closure_132_4 = true;
            closure_131_4 = closure_131_1.trim();
            closure_131_5 = true === closure_131_2;
            c6 = 1;
            let guildId;
            if (closure_132_3 != null) {
              guildId = closure_132_3.guildId;
            }
            let tmp26 = guildId === closure_131_0;
            if (tmp26) {
              tmp26 = closure_132_3.name === closure_131_4;
            }
            if (tmp26) {
              tmp26 = closure_132_3.copy === closure_131_5;
            }
            if (!tmp26) {
              if (closure_132_3 != null) {
                obj3.abandon();
              }
              const obj6 = { name: closure_131_4, copy: closure_131_5 };
              const obj7 = { preloadPreview: closure_132_1, shareTicket: closure_132_2, onReserved: closure_131_3 };
              closure_132_3 = startRemix(closure_132_0, closure_131_0, obj6, obj7);
              obj3 = closure_132_3;
            }
            c7 = 3;
            c8 = 1;
            const obj8 = { value: closure_132_3.open(), done: false };
            return obj8;
          }
        } else if (2 === tmp7) {
          c6 = 0;
          closure_132_4 = false;
          throw closure_5;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          closure_132_4 = false;
          c8 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          closure_131_6 = value;
          let kept = closure_131_6.ok;
          if (!kept) {
            kept = closure_131_6.kept;
          }
          if (!kept) {
            closure_132_3 = null;
          }
          c6 = 0;
          closure_132_4 = false;
          c8 = 3;
          const obj = { value: closure_131_6, done: true };
          return obj;
        }
      } catch (tmp53) {
        closure_5 = tmp53;
        if (tmp4 === c6) {
          c8 = tmp2;
          throw tmp53;
        } else {
          c7 = tmp;
        }
      }
    }
  };
  c3 = null;
  c4 = false;
  return {
    confirm(arg0, arg1, arg2) {
      const self = this;
      const apply = closure_5.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    },
    dismiss() {
      let abandonResult;
      if (_null != null) {
        abandonResult = _null.abandon();
      }
      return abandonResult;
    },
  };
}
