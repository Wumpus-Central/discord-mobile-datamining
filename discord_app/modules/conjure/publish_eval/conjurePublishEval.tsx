// discord_app/modules/conjure/publish_eval/conjurePublishEval.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef4381 from "../intl/ConjureUntranslated.messages.js";
import ConjurePublishEvalTypes from "ConjurePublishEvalTypes.tsx";
import conjurePublishEvalVisit2 from "conjurePublishEvalVisit.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";
import ConjurePublishEvalCooldownStore from "ConjurePublishEvalCooldownStore.tsx";
import ConjurePublishEvalStore from "ConjurePublishEvalStore.tsx";

const require = globalThis.__r;

require = fn;
function useConjurePublishEvalSoak(projectId, arg1) {
  closure_129_0 = projectId;
  items = [ConjurePublishEvalStore, UserStore, GuildStore];
  const items1 = [projectId];
  stateFromStores = stateFromStores(504).useStateFromStores(
    items,
    () => {
      const pending = ConjurePublishEvalStore.getPending();
      let projectId;
      if (pending != null) {
        projectId = pending.projectId;
      }
      let tmp3 = null;
      if (projectId === stateFromStores) {
        const currentUser = UserStore.getCurrentUser();
        let id;
        if (currentUser != null) {
          id = currentUser.id;
        }
        tmp3 = null;
        if (pending.userId === id) {
          const guild = GuildStore;
          const CONJURE_PUBLISH_EVAL_GUILD_IDS = ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_GUILD_IDS;
          tmp3 = null;
          if (CONJURE_PUBLISH_EVAL_GUILD_IDS.some((item) => null != guild.getGuild(item))) {
            tmp3 = pending;
          }
        }
      }
      return tmp3;
    },
    items1,
  );
  let result = null;
  if (null != stateFromStores) {
    result = tmp(10861).conjurePublishEvalShowAt(stateFromStores, arg1);
    const tmpResult = tmp(10861);
  }
  importDefault = result;
  const items2 = [stateFromStores, result];
  const memo = noop.useMemo(() => {
    if (null != stateFromStores) {
      if (null != result) {
        items = [tmp2 - tmp.createdAt, ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_EXPIRY_MS];
        let tmp3 = items;
      }
      return tmp3;
    }
    tmp3 = closure_12;
  }, items2);
  obj = stateFromStores(504);
  let createdAt;
  if (stateFromStores != null) {
    createdAt = stateFromStores.createdAt;
  }
  if (createdAt == null) {
    createdAt = null;
  }
  const conjureTipClock = stateFromStores(10862).useConjureTipClock(createdAt, memo);
  if (null != stateFromStores) {
    if (null != result) {
      if (!tmpResult4.isConjurePublishEvalExpired(stateFromStores, conjureTipClock)) {
        let obj2 = { active: stateFromStores, soaked: conjureTipClock >= result };
      }
      return obj2;
    }
  }
  obj2 = { active: null, soaked: false };
  const tmpResult3 = stateFromStores(10862);
}
let closure_16 = async function _submitConjurePublishEval(arg0, arg1, arg2) {
  let projectId = arg0;
  closure_1 = arg1;
  closure_2 = arg2;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value, arg2) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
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
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp3;
            closure_4 = tmp2;
            closure_132_0 = projectId;
            closure_132_1 = undefined;
            publishStatus = publishStatus.getPublishStatus(projectId.projectId);
            let publishedRevision;
            if (publishStatus != null) {
              publishedRevision = publishStatus.publishedRevision;
            }
            const obj6 = {
              publish_turn_id: projectId.publishTurnId,
              published_revision: null,
              quality: null,
              met_expectations: null,
              speed: null,
              feedback: null,
            };
            published_revision = publishedRevision;
            if (publishedRevision == null) {
              published_revision = null;
            }
            obj6.published_revision = published_revision;
            ({ quality: obj5.quality, metExpectations: obj5.met_expectations, speed: obj5.speed } = closure_1);
            const trimmed = closure_2.trim();
            obj6.feedback = trimmed.slice(
              0,
              require("ConjurePublishEvalTypes").CONJURE_PUBLISH_EVAL_FEEDBACK_MAX_LENGTH,
            );
            c6 = 1;
            c7 = 1;
            const obj7 = {
              value: require("conjurePublishEvalConnection").sendConjurePublishEval(projectId.projectId, obj6),
              done: false,
            };
            return obj7;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          closure_132_1 = value;
          if (!closure_132_1.ok) {
            if ("gone" !== closure_132_1.error) {
              if ("forbidden" !== closure_132_1.error) {
                const _Error = Error;
                const error = new Error(closure_132_1.error);
                throw error;
              }
            }
          }
          const obj14 = {
            type: "CONJURE_PUBLISH_EVAL_SUBMITTED",
            userId: closure_132_0.userId,
            projectId: closure_132_0.projectId,
            publishTurnId: closure_132_0.publishTurnId,
            stored: closure_132_1.ok,
          };
          closure_133_1(closure_133_2[13]).dispatch(obj14);
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp32) {
        c7 = tmp;
        throw tmp32;
      }
    }
  })();
};
let closure_12 = [];
let closure_14 = { quality: null, metExpectations: null, speed: null };
let obj = { quality: _modDef4381["N94/JU"], metExpectations: _modDef4381["7mnit0"], speed: _modDef4381["J/xftE"] };
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/publish_eval/conjurePublishEval.tsx");

export function isConjurePublishEvalUser() {
  closure_0 = GuildStore;
  const CONJURE_PUBLISH_EVAL_GUILD_IDS = ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_GUILD_IDS;
  return CONJURE_PUBLISH_EVAL_GUILD_IDS.some((item) => null != guild.getGuild(item));
}
export function getPendingConjurePublishEval() {
  const pending = ConjurePublishEvalStore.getPending();
  let tmp2 = null;
  if (null != pending) {
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    tmp2 = null;
    if (pending.userId === id) {
      closure_0 = GuildStore;
      const CONJURE_PUBLISH_EVAL_GUILD_IDS = ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_GUILD_IDS;
      tmp2 = null;
      if (CONJURE_PUBLISH_EVAL_GUILD_IDS.some((item) => null != guild.getGuild(item))) {
        const _Date = Date;
        let tmp10 = null;
        if (!tmp7Result.isConjurePublishEvalExpired(pending, Date.now())) {
          tmp10 = pending;
        }
        tmp2 = tmp10;
        tmp7Result = ConjurePublishEvalTypes;
      }
    }
  }
  return tmp2;
}
export function usePendingConjurePublishEval(arg0) {
  _require = arg0;
  items = [ConjurePublishEvalStore, UserStore, GuildStore];
  const items1 = [arg0];
  return require("initialize").useStateFromStores(
    items,
    () => {
      const pending = ConjurePublishEvalStore.getPending();
      let projectId;
      if (pending != null) {
        projectId = pending.projectId;
      }
      let tmp3 = null;
      if (projectId === stateFromStores) {
        const currentUser = UserStore.getCurrentUser();
        let id;
        if (currentUser != null) {
          id = currentUser.id;
        }
        tmp3 = null;
        if (pending.userId === id) {
          const guild = GuildStore;
          const CONJURE_PUBLISH_EVAL_GUILD_IDS = ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_GUILD_IDS;
          tmp3 = null;
          if (CONJURE_PUBLISH_EVAL_GUILD_IDS.some((item) => null != guild.getGuild(item))) {
            tmp3 = pending;
          }
        }
      }
      return tmp3;
    },
    items1,
  );
}
export function useActiveConjurePublishEval(projectId) {
  return useConjurePublishEvalSoak(projectId, 0).active;
}
export function useVisibleConjurePublishEval(projectId, arg1, stateFromStores3, arg3) {
  _require = projectId;
  const conjurePublishEvalVisit = require("conjurePublishEvalVisit").useConjurePublishEvalVisit(projectId, arg1);
  let num;
  if (conjurePublishEvalVisit != null) {
    num = conjurePublishEvalVisit.openedAt;
  }
  if (num == null) {
    num = 0;
  }
  const tmp2Result = useConjurePublishEvalSoak(projectId, num);
  const active = tmp2Result.active;
  let tmp4 = null != active;
  if (tmp4) {
    let shownEvalId;
    if (conjurePublishEvalVisit != null) {
      shownEvalId = conjurePublishEvalVisit.shownEvalId;
    }
    tmp4 = shownEvalId === active.publishTurnId;
  }
  let tmp6 = null;
  if (null != conjurePublishEvalVisit) {
    tmp6 = null;
    if (tmp2Result.soaked) {
      if (tmp4) {
        tmp6 = active;
      } else {
        tmp6 = null;
        if (!stateFromStores3) {
          tmp6 = null;
        }
      }
    }
  }
  let publishTurnId;
  if (tmp6 != null) {
    publishTurnId = tmp6.publishTurnId;
  }
  items = [projectId, publishTurnId];
  const effect = noop.useEffect(() => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = null != publishTurnId;
    }
    if (tmp2) {
      const result = conjurePublishEvalVisit2.markConjurePublishEvalShown(closure_0, publishTurnId);
    }
  }, items);
  return tmp6;
}
export function requestConjurePublishEval(projectId) {
  const currentUser = UserStore.getCurrentUser();
  let id1;
  if (currentUser != null) {
    id1 = currentUser.id;
  }
  if (null != id1) {
    closure_0 = GuildStore;
    let sum = dependencyMap;
    const CONJURE_PUBLISH_EVAL_GUILD_IDS = ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_GUILD_IDS;
    if (CONJURE_PUBLISH_EVAL_GUILD_IDS.some((item) => null != guild.getGuild(item))) {
      const submittedAt = ConjurePublishEvalCooldownStore.getSubmittedAt(id1, projectId);
      if (null != submittedAt) {
        const _Date = Date;
        const diff = Date.now() - submittedAt;
      }
      const _Date2 = Date;
      const timestamp = Date.now();
      const obj2 = { userId: id1, projectId, publishTurnId: null, createdAt: null, showAfter: null };
      const messages = ConjureChatStore.getMessages(projectId);
      let diff1 = length - 1;
      if (0 > diff1) {
        let id2;
        if (messages[messages.length - 1] != null) {
          id2 = tmp14.id;
        }
        if (id2 == null) {
          id2 = projectId;
        }
        const obj3 = { type: "CONJURE_PUBLISH_EVAL_PENDING", pending: null };
        obj2.publishTurnId = id2;
        obj2.createdAt = timestamp;
        sum = timestamp + ConjurePublishEvalTypes.CONJURE_PUBLISH_EVAL_SOAK_MS;
        obj2.showAfter = sum;
        obj3.pending = obj2;
        obj.dispatch(obj3);
      } else {
        while ("assistant" !== length.role) {
          diff1 = diff1 - 1;
        }
      }
      let id = length.turn_id;
      if (id == null) {
        id = length.id;
      }
      id2 = id;
      obj = DispatcherDefault;
    }
  }
}
export function dismissConjurePublishEval(userId) {
  DispatcherDefault.dispatch({
    type: "CONJURE_PUBLISH_EVAL_DISMISSED",
    userId: userId.userId,
    projectId: userId.projectId,
    publishTurnId: userId.publishTurnId,
  });
}
export function conjurePublishEvalDimensionLabel(dimension) {
  const intl = util.intl;
  return intl.string(obj[dimension]);
}
export function conjurePublishEvalScoreLabel(dimension, score) {
  const intl = util.intl;
  obj = { score, dimension: null };
  const intl2 = util.intl;
  obj.dimension = intl2.string(obj[dimension]);
  return intl.formatToPlainString(_modDef4381.fML8aJ, obj);
}
export function useConjurePublishEvalForm(pending) {
  _require = pending;
  [tmp2, importDefault] = first1(noop.useState(closure_14), 2);
  const tmp3 = first1(noop.useState(""), 2);
  const feedback = tmp3[0];
  const tmp5 = first1(noop.useState(false), 2);
  first1 = tmp5[0];
  asyncGeneratorStep = tmp5[1];
  const tmp7 = first1(noop.useState(false), 2);
  noop = tmp7[1];
  ({ quality, metExpectations, speed } = tmp2);
  let tmp8 = null;
  if (null != quality) {
    tmp8 = null;
    if (null != metExpectations) {
      tmp8 = null;
      if (null != speed) {
        let obj2 = { quality, metExpectations, speed };
        tmp8 = obj2;
      }
    }
  }
  obj2 = tmp8;
  const callback = obj.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    importDefault((arg0) => {
      obj = {};
      const merged = Object.assign(arg0);
      obj[closure_0] = closure_1;
      return obj;
    });
  }, []);
  items = [tmp8, feedback, pending, first1];
  const items1 = [pending];
  const callback1 = obj.useCallback(
    asyncGeneratorStep(async () => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp3;
              if (null != obj2) {
                if (!first1) {
                  closure_4(true);
                  closure_5(false);
                  c2 = 1;
                  c1 = 2;
                  c3 = 1;
                  const obj4 = {
                    value: (function submitConjurePublishEval() {
                      const self = this;
                      const apply = closure_1_16.apply;
                      if (typeof apply === "unknown") {
                        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                      } else {
                        applyArgumentsResult = apply(self, arguments);
                      }
                      return applyArgumentsResult;
                    })(closure_0, tmp13, first),
                    done: false,
                  };
                  return obj4;
                }
              }
            }
          } else {
            if (1 === tmp7) {
              c2 = 0;
              closure_128_5(true);
              closure_128_4(false);
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 !== 2) {
              c2 = 0;
            }
            c2 = 0;
            c3 = 3;
            obj = { value, done: true };
            return obj;
          }
          c3 = 3;
        } catch (tmp21) {
          if (tmp4 === c2) {
            c3 = tmp2;
            throw tmp21;
          } else {
            c1 = tmp;
          }
        }
      }
    }),
    items,
  );
  let obj3 = {
    dimensions: null,
    scores: null,
    setScore: null,
    feedback: null,
    setFeedback: null,
    canSubmit: null,
    submitting: null,
    error: null,
    submit: null,
    dismiss: null,
  };
  const callback2 = obj.useCallback(() => {
    DispatcherDefault.dispatch({
      type: "CONJURE_PUBLISH_EVAL_DISMISSED",
      userId: pending.userId,
      projectId: pending.projectId,
      publishTurnId: pending.publishTurnId,
    });
  }, items1);
  obj3.dimensions = require("ConjurePublishEvalTypes").CONJURE_PUBLISH_EVAL_DIMENSIONS;
  obj3.scores = tmp2;
  obj3.setScore = callback;
  obj3.feedback = feedback;
  obj3.setFeedback = tmp3[1];
  obj3.canSubmit = null != tmp8 && !first1;
  obj3.submitting = first1;
  let stringResult = null;
  if (tmp7[0]) {
    const intl = require("util").intl;
    stringResult = intl.string(require("../intl/ConjureUntranslated.messages.js").Nu6mEB);
  }
  obj3.error = stringResult;
  obj3.submit = callback1;
  obj3.dismiss = callback2;
  return obj3;
}
