// discord_app/modules/conjure/chat/conjureChatHistory.tsx
import SnowflakeUtilsDefault from "../../../utils/SnowflakeUtils.tsx";
import conjureStepTimeline from "conjureStepTimeline.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

require = fn;
function newMessage(assistant, content, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  ({ ts, id, userId, turnId, inReplyTo } = obj);
  if (id == null) {
    const sum = c7 + 1;
    c7 = sum;
    id = `m${tmp2}`;
  }
  const obj2 = { id, render_id: id, role: assistant, content };
  if (null != userId) {
    const obj3 = { user_id: userId };
    let obj4 = obj3;
  } else {
    obj4 = {};
  }
  const merged = Object.assign(obj4);
  if (null != turnId) {
    const obj5 = { turn_id: turnId };
    let obj6 = obj5;
  } else {
    obj6 = {};
  }
  const merged1 = Object.assign(obj6);
  if (null != inReplyTo) {
    const obj7 = { in_reply_to: inReplyTo };
    let obj8 = obj7;
  } else {
    obj8 = {};
  }
  const merged2 = Object.assign(obj8);
  obj2.steps = [];
  if (null != ts) {
    const _Date2 = Date;
    let parsed = Date.parse(ts);
  } else {
    const _Date = Date;
    parsed = Date.now();
  }
  obj2.created_at = parsed;
  obj2.attachments = obj.attachments;
  return obj2;
}
function newMessageFromHistory(ts) {
  const tmp = newMessage(ts.role, ts.content, {
    ts: ts.ts,
    id: ts.id,
    userId: ts.user_id,
    attachments: ts.attachments,
    inReplyTo: ts.in_reply_to,
  });
  const tmp2 = snowflakeTimeOf(ts.id);
  let tmp3 = null == tmp2;
  if (!tmp3) {
    tmp3 = "assistant" !== ts.role && null != ts.ts;
    const tmp4 = "assistant" !== ts.role && null != ts.ts;
  }
  if (!tmp3) {
    tmp.created_at = tmp2;
  }
  if ("assistant" === ts.role) {
    if (null != ts.ts) {
      const _Date = Date;
      const parsed = Date.parse(ts.ts);
      const _Number = Number;
      if (Number.isFinite(parsed)) {
        tmp.settled_at = parsed;
      }
    }
  }
  let tmp7 = null != ts.kind;
  if (tmp7) {
    tmp7 = "context_boundary" !== ts.kind;
  }
  if (tmp7) {
    tmp.kind = ts.kind;
  }
  if ("interrupted" === ts.kind) {
    tmp.interrupted = true;
    tmp.content = "";
    tmp.finished = true;
  }
  if (null != ts.proposal) {
    tmp.proposal = ts.proposal;
  }
  if (tmp8) {
    tmp.ideas = ts.ideas;
  }
  if (null != ts.publish_cta) {
    tmp.publishCta = ts.publish_cta;
  }
  if (null != ts.publish_notice) {
    tmp.publishNotice = ts.publish_notice;
  }
  if (null != ts.project_event) {
    tmp.projectEvent = ts.project_event;
  }
  if (tmp9) {
    tmp.clarification = ts.clarification;
  }
  if (null != ts.restore_proposal) {
    tmp.restoreProposal = ts.restore_proposal;
  }
  if (null != ts.publish_schedule_proposal) {
    tmp.publishScheduleProposal = ts.publish_schedule_proposal;
  }
  if (null != ts.app_build_request) {
    tmp.appBuildRequest = ts.app_build_request;
  }
  if (null != ts.server_change) {
    tmp.serverChange = ts.server_change;
  }
  if (null != ts.discord_access_request) {
    tmp.discordAccessRequest = ts.discord_access_request;
  }
  if (null != ts.source_sha) {
    tmp.sourceSha = ts.source_sha;
  }
  if (tmp10) {
    tmp.todos = ts.todos;
  }
  if (null != ts.steps) {
    tmp.steps = conjureStepTimeline.replayTimeline(ts.steps);
  } else if (null != ts.events) {
    const events = ts.events;
    tmp.steps = events.flatMap((type) => {
      if ("todos" === type.type) {
        const obj = { type: "step", kind: "todos", items: type.items };
        items = [obj];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }
  if (tmp13) {
    tmp.secretRequest = ts.secret_request;
  }
  if (ts.setup_request_canceled) {
    tmp.setupRequestCanceled = true;
  }
  if (null != ts.settings_request) {
    tmp.settingsRequest = ts.settings_request;
  }
  if (tmp14) {
    tmp.intake = ts.intake;
  }
  let steps = ts.steps;
  if (steps == null) {
    steps = [];
  }
  const iter = steps[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp16 = nextResult;
    let tmp17 = "publish_schedule_proposal" === nextResult.kind;
    if (tmp17) {
      tmp17 = null != tmp16.publish_schedule_proposal;
    }
    if (tmp17) {
      tmp.publishScheduleProposal = tmp16.publish_schedule_proposal;
    }
    let tmp21 = "awaiting_user" === tmp16.kind;
    if (tmp21) {
      tmp21 = "secrets" === tmp16.action;
    }
    if (tmp21) {
      let obj3 = { action: null };
      obj3.action = tmp16.action;
      tmp.awaitingUser = obj3;
    }
    continue;
  }
  return tmp;
}
function snowflakeTimeOf(id) {
  let startsWithResult;
  if (id != null) {
    startsWithResult = id.startsWith(length);
  }
  let substr = id;
  if (true === startsWithResult) {
    substr = id.slice(length.length);
  }
  let extractTimestampResult = null;
  if (null != substr) {
    extractTimestampResult = null;
    if (obj.isProbablyAValidSnowflake(substr)) {
      extractTimestampResult = SnowflakeUtilsDefault.extractTimestamp(substr);
      const tmp6Result = SnowflakeUtilsDefault;
    }
    obj = SnowflakeUtilsDefault;
  }
  return extractTimestampResult;
}
let c6 = "turn:";
let c7 = 0;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/conjureChatHistory.tsx");

export { newMessage };
export { newMessageFromHistory };
export function messagesFromHistory(entries) {
  let sum;
  let found = entries.filter((kind) => "context_boundary" !== kind.kind);
  let mapped = found.map(newMessageFromHistory);
  const map = new Map();
  closure_3 = [];
  c4 = 0;
  let num = 0;
  if (0 < mapped.length) {
    do {
      let tmp2 = (function _loop() {
        if ("side_reply" === created_at[c4].kind) {
          let tmp60 = c4;
          if (c4 > 0) {
            const diff = c4 - 1;
            tmp60 = c4;
            if ("user" === tmp[diff].role) {
              let tmp63 = c4;
              tmp60 = c4;
              if (null == tmp[diff].steered_at) {
                const diff1 = tmp63 - 1;
                tmp60 = diff1;
                while (0 < diff1) {
                  let diff2 = diff1 - 1;
                  tmp60 = diff1;
                  if ("user" !== created_at[diff2].role) {
                    break;
                  } else {
                    tmp63 = diff1;
                    tmp60 = diff1;
                    if (null != tmp65[diff2].steered_at) {
                      break;
                    }
                  }
                }
              }
            }
          }
          items = [];
          let sum = tmp60;
          if (tmp60 <= c4) {
            do {
              let arr = items.push(sum);
              sum = sum + 1;
            } while (sum <= c4);
          }
          const created_at3 = num[tmp60].created_at;
          const _Number = Number;
          if (Number.isFinite(created_at3)) {
            let obj = { indices: items, at: created_at3 };
            closure_3.push(obj);
          }
          return 0;
        } else {
          const tmp75 = (function interruptionAt(created_at, created_at) {
            if ("publish_notice" === created_at.kind) {
              created_at = null;
              if (null != created_at.ts) {
                created_at = created_at.created_at;
              }
              let tmp2 = created_at;
            } else {
              tmp2 = null;
              if ("user" === created_at.role) {
                let steered_at = created_at.steered_at;
                if (steered_at == null) {
                  steered_at = null;
                }
                tmp2 = steered_at;
              }
            }
            return tmp2;
          })(tmp3, tmp4);
          if (null != tmp75) {
            const obj2 = { indices: null, at: null };
            const items1 = [c4];
            obj2.indices = items1;
            obj2.at = tmp75;
            closure_3.push(obj2);
            return 0;
          } else {
            const id2 = tmp4.id;
            const startsWithResult = id2.startsWith(length);
            let tmp5;
            if (!startsWithResult) {
              if ("assistant" === tmp3.role) {
                if (null == tmp3.ts) {
                  if (null == tmp3.kind) {
                    const steps1 = tmp3.steps;
                    let turn_id;
                    if (steps1 != null) {
                      found = steps1.find((turn_id) => null != turn_id.turn_id);
                      if (found != null) {
                        turn_id = found.turn_id;
                      }
                    }
                    tmp5 = turn_id;
                  }
                }
              }
            }
            if (!startsWithResult) {
              if (null == tmp5) {
                return 0;
              }
            }
            let substr = tmp5;
            if (tmp5 == null) {
              const id1 = tmp4.id;
              substr = id1.slice(length.length);
            }
            if (null != tmp5) {
              let created_at2 = snowflakeTimeOf(tmp5);
              if (created_at2 == null) {
                const steps = tmp3.steps;
                let ts;
                if (steps != null) {
                  const first = steps[0];
                  if (first != null) {
                    ts = first.ts;
                  }
                }
                created_at2 = ts;
              }
              if (created_at2 == null) {
                created_at2 = tmp4.created_at;
              }
              created_at = created_at2;
            } else {
              created_at = tmp4.created_at;
            }
            num = Infinity;
            if (null == tmp5) {
              let num2 = tmp4.settled_at;
              if (num2 == null) {
                num2 = -Infinity;
              }
              num = num2;
            }
            mapped = closure_3.map((indices) => {
              if (indices.indices.length <= 1) {
                return indices;
              } else {
                indices = indices.indices;
                found = indices.filter((item) => {
                  indices = indices.indices;
                  let tmp = item === indices.at(-1);
                  if (!tmp) {
                    tmp = mapped[item].created_at > created_at;
                  }
                  return tmp;
                });
                let tmp = indices;
                if (0 !== found.length) {
                  const obj = { indices: found, at: num[found[0]].created_at };
                  tmp = obj;
                }
                return tmp;
              }
            });
            const found1 = mapped.filter((item) => {
              let tmp = created_at < item.at;
              if (tmp) {
                tmp = item.at < num;
              }
              return tmp;
            });
            closure_3 = [];
            const items2 = [];
            HermesBuiltin.arraySpread(found1, 0);
            const sorted = items2.sort((arg0, arg1) => arg0.at - arg1.at);
            let tmp18 = null;
            if (0 !== sorted.length) {
              tmp18 = (function stepsAroundTimes(steps, arr) {
                if (null == steps) {
                  return null;
                } else {
                  items = [[]];
                  HermesBuiltin.arraySpread(
                    arr.map(() => []),
                    1,
                  );
                  num = 0;
                  const iter = steps[Symbol.iterator]();
                  const nextResult = iter.next();
                  while (iter !== undefined) {
                    let tmp4 = nextResult;
                    if (null == nextResult.ts) {
                      iter.return();
                      return null;
                    } else {
                      if (num < arr.length) {
                        if (arr[num] <= tmp4.ts) {
                          let sum = num + 1;
                          num = sum;
                          while (sum < arr.length) {
                            if (arr[num] > tmp4.ts) {
                              break;
                            }
                          }
                        }
                      }
                      arr = items[num];
                      let arr2 = arr.push(tmp4);
                      continue;
                    }
                  }
                  return items;
                }
              })(tmp3.steps, tmp17);
            }
            if (null != tmp18) {
              if (found1.every((item, index) => item === sorted[index])) {
                const substr1 = tmp18.slice(0, -1);
              }
              const entries = sorted.entries();
              const tmp22 = entries[Symbol.iterator]();
              while (true) {
                if (tmp22 === undefined) {
                  let obj3 = {};
                  let merged = Object.assign(tmp4);
                  obj3.turn_id = substr;
                  let obj6 = found(map[1]);
                  obj3.steps = obj6.replayTimeline(tmp18[sorted.length]);
                  obj3.created_at = tmp19;
                  num[c4] = obj3;
                } else {
                  let tmp28 = closure_3(tmp25, 2);
                  [tmp29, tmp30] = tmp28;
                  if (startsWithResult) {
                    let id = tmp4.id;
                  } else {
                    let _HermesInternal = HermesInternal;
                    id = "" + length + substr;
                  }
                  let _HermesInternal2 = HermesInternal;
                  let combined = "" + id + ":" + tmp29;
                  let obj5 = {
                    id: combined,
                    render_id: combined,
                    role: "assistant",
                    content: "",
                    turn_id: substr,
                    steps: null,
                    created_at: null,
                    continued: true,
                    finished_at: null,
                  };
                  let obj4 = found(map[1]);
                  obj5.steps = obj4.replayTimeline(tmp18[tmp29]);
                  obj5.created_at = tmp19;
                  obj5.finished_at = tmp30.at;
                  let indices = found1[tmp29].indices;
                  let arr6 = indices;
                  let indices1 = tmp30.indices;
                  let tmp39 = obj5;
                  let mapped1 = indices1.map((item) => num[item]);
                  set = sorted.set;
                  let first1 = indices[0];
                  if (tmp18[tmp29].length > 0) {
                    let items3 = [tmp39];
                    let arraySpreadResult2 = HermesBuiltin.arraySpread(mapped1, 1);
                    let tmp43 = items3;
                  } else {
                    tmp43 = mapped1;
                  }
                  let result = set(first1, tmp43);
                  set = arr6.slice(1);
                  first1 = set[Symbol.iterator]();
                }
              }
            }
            return 0;
          }
        }
      })();
      sum = num + 1;
      c4 = sum;
      num = sum;
      length = mapped.length;
    } while (sum < length);
  }
  let flatMapResult = mapped;
  if (0 !== map.size) {
    flatMapResult = mapped.flatMap((item, index) => {
      value = map.get(index);
      if (value == null) {
        items = [item];
        value = items;
      }
      return value;
    });
  }
  return flatMapResult;
}
export const TURN_ENTRY_PREFIX = "turn:";
