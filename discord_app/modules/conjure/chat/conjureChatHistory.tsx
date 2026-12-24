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
          if (null != tmp3.in_reply_to) {
            const diff = c4 - 1;
            let id1;
            if (tmp[diff] != null) {
              id1 = tmp78.id;
            }
            if (id1 === tmp3.in_reply_to) {
              const steered_after_seq = tmp[diff].steered_after_seq;
              if (null == steered_after_seq) {
                let obj = { indices: null, at: null };
                items = [diff];
                obj.indices = items;
                obj.at = tmp4[diff].created_at;
                closure_3.push(obj);
              }
              let obj2 = { indices: null, at: null, afterSeq: null };
              const items1 = [c4];
              obj2.indices = items1;
              obj2.at = tmp5.created_at;
              obj2.afterSeq = steered_after_seq;
              closure_3.push(obj2);
              return 0;
            }
          }
          let tmp80 = c4;
          if (c4 > 0) {
            const diff1 = c4 - 1;
            tmp80 = c4;
            if ("user" === tmp[diff1].role) {
              tmp80 = c4;
              if (null == tmp[diff1].steered_at) {
                let tmp81 = c4;
                tmp80 = c4;
                if (null == tmp[diff1].steered_after_seq) {
                  const diff2 = tmp81 - 1;
                  tmp80 = diff2;
                  while (0 < diff2) {
                    let tmp83 = created_at;
                    let diff3 = diff2 - 1;
                    tmp80 = diff2;
                    if ("user" !== created_at[diff3].role) {
                      break;
                    } else {
                      tmp80 = diff2;
                      if (null != tmp83[diff3].steered_at) {
                        break;
                      } else {
                        tmp81 = diff2;
                        tmp80 = diff2;
                        if (null != tmp83[diff3].steered_after_seq) {
                          break;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          const items2 = [];
          let sum = tmp80;
          if (tmp80 <= c4) {
            do {
              let arr3 = items2.push(sum);
              sum = sum + 1;
            } while (sum <= c4);
          }
          const created_at3 = num[tmp80].created_at;
          const _Number = Number;
          if (Number.isFinite(created_at3)) {
            const obj4 = { indices: items2, at: created_at3, afterSeq: created_at[tmp80].steered_after_seq };
            closure_3.push(obj4);
          }
          return 0;
        } else {
          const tmp98 = (function interruptionAt(created_at, created_at) {
            if ("publish_notice" === created_at.kind) {
              created_at = null;
              if (null != created_at.ts) {
                created_at = created_at.created_at;
              }
              let tmp2 = created_at;
            } else {
              tmp2 = null;
              if ("user" === created_at.role) {
                if (null != created_at.steered_after_seq) {
                  let created_at1 = created_at.created_at;
                } else {
                  created_at1 = created_at.steered_at;
                  if (created_at1 == null) {
                    created_at1 = null;
                  }
                }
              }
            }
            return tmp2;
          })(tmp3, tmp5);
          if (null != tmp98) {
            const obj5 = { indices: null, at: null, afterSeq: null };
            const items3 = [c4];
            obj5.indices = items3;
            obj5.at = tmp98;
            obj5.afterSeq = tmp3.steered_after_seq;
            closure_3.push(obj5);
            return 0;
          } else {
            const id2 = tmp5.id;
            const startsWithResult = id2.startsWith(length);
            let tmp6;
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
                    tmp6 = turn_id;
                  }
                }
              }
            }
            if (!startsWithResult) {
              if (null == tmp6) {
                return 0;
              }
            }
            let substr = tmp6;
            if (tmp6 == null) {
              const id3 = tmp5.id;
              substr = id3.slice(length.length);
            }
            if (null != tmp6) {
              let created_at2 = snowflakeTimeOf(tmp6);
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
                created_at2 = tmp5.created_at;
              }
              created_at = created_at2;
            } else {
              created_at = tmp5.created_at;
            }
            num = Infinity;
            if (null == tmp6) {
              let num2 = tmp5.settled_at;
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
                  const obj = {};
                  const merged = Object.assign(indices);
                  obj.indices = found;
                  obj.at = num[found[0]].created_at;
                  tmp = obj;
                }
                return tmp;
              }
            });
            const found1 = mapped.filter((afterSeq) => {
              if (null != afterSeq.afterSeq) {
                let tmp5 = created_at <= afterSeq.at;
                if (tmp5) {
                  tmp5 = afterSeq.at <= num;
                }
                let tmp2 = tmp5;
              } else {
                tmp2 = created_at < afterSeq.at;
                if (tmp2) {
                  tmp2 = afterSeq.at < num;
                }
              }
              return tmp2;
            });
            closure_3 = [];
            const items4 = [];
            HermesBuiltin.arraySpread(found1, 0);
            const sorted = items4.sort(
              (arg0, arg1) => num[arg0.indices[0]].created_at - num[arg1.indices[0]].created_at,
            );
            for (let num5 = 1; num5 < sorted.length; num5 = num5 + 1) {
              let tmp18 = sorted[num5];
              let tmp19 = sorted[num5 - 1];
              let tmp21 = "side_reply" === created_at[tmp18.indices[0]].kind;
              if (tmp21) {
                tmp21 = null != tmp18.afterSeq;
              }
              if (tmp21) {
                tmp21 = null != tmp19.afterSeq;
              }
              if (tmp21) {
                tmp21 = tmp18.afterSeq < tmp19.afterSeq;
              }
              if (tmp21) {
                let obj7 = {};
                let merged = Object.assign(tmp18);
                obj7.afterSeq = tmp19.afterSeq;
                sorted[num5] = obj7;
              }
            }
            let diff4 = sorted.length - 2;
            if (0 <= diff4) {
              while (true) {
                let tmp27 = sorted[diff4 + 1];
                let tmp28 = sorted[diff4];
                if (null != tmp28.afterSeq) {
                  if (null != tmp27.afterSeq) {
                    let tmp30 = tmp28.afterSeq > tmp27.afterSeq;
                    if (tmp30) {
                      let obj9 = {};
                      let merged1 = Object.assign(tmp28);
                      ({ at: obj3.at, afterSeq: obj3.afterSeq } = tmp27);
                      sorted[diff4] = obj9;
                    }
                    diff4 = diff4 - 1;
                    if (0 > diff4) {
                      break;
                    }
                  }
                }
                tmp30 = tmp28.at > tmp27.at;
              }
            }
            let tmp34 = null;
            if (0 !== sorted.length) {
              tmp34 = (function stepsAroundCuts(steps, sorted) {
                if (null == steps) {
                  return null;
                } else {
                  items = [[]];
                  HermesBuiltin.arraySpread(
                    sorted.map(() => []),
                    1,
                  );
                  created_at(sorted[2]);
                  num = 0;
                  const entries = steps.entries();
                  const obj2 = entries[Symbol.iterator]();
                  while (obj2 !== undefined) {
                    let tmp5 = closure_3(tmp2, 2);
                    [tmp6, tmp7] = tmp5;
                    if (num < sorted.length) {
                      do {
                        ({ afterSeq, at } = sorted[num]);
                        if (null != afterSeq) {
                          if (null != tmp7.turn_seq) {
                            let sum = num + 1;
                            num = sum;
                          }
                        }
                      } while (null != tmp7.ts);
                      obj2.return();
                      return null;
                    }
                    let tmp21 = tmp38[tmp6];
                    if (num > 0) {
                      if (tmp21 > 0) {
                        if (null == tmp7.segment) {
                          let obj = {};
                          let merged = Object.assign(tmp7);
                          obj.segment = tmp21;
                          let tmp26 = obj;
                          let tmp23Result = tmp23(tmp26);
                          continue;
                        }
                      }
                    }
                    tmp26 = tmp7;
                  }
                  return items;
                }
              })(tmp3.steps, sorted);
            }
            if (null != tmp34) {
              if (found1.every((item, index) => item === sorted[index])) {
                const substr1 = tmp34.slice(0, -1);
              }
              let entries = sorted.entries();
              const tmp38 = entries[Symbol.iterator]();
              while (true) {
                if (tmp38 === undefined) {
                  let obj10 = {};
                  let merged2 = Object.assign(tmp5);
                  obj10.turn_id = substr;
                  let obj8 = found(map[1]);
                  obj10.steps = obj8.replayTimeline(tmp34[sorted.length]);
                  obj10.created_at = tmp35;
                  num[c4] = obj10;
                } else {
                  let tmp44 = closure_3(tmp41, 2);
                  [tmp45, tmp46] = tmp44;
                  if (startsWithResult) {
                    let id = tmp5.id;
                  } else {
                    let _HermesInternal = HermesInternal;
                    id = "" + length + substr;
                  }
                  let _HermesInternal2 = HermesInternal;
                  let combined = "" + id + ":" + tmp45;
                  let obj11 = {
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
                  let obj6 = found(map[1]);
                  obj11.steps = obj6.replayTimeline(tmp34[tmp45]);
                  obj11.created_at = tmp35;
                  obj11.finished_at = tmp46.at;
                  let indices = found1[tmp45].indices;
                  let arr6 = indices;
                  let indices1 = tmp46.indices;
                  let tmp55 = obj11;
                  let mapped1 = indices1.map((item) => num[item]);
                  set = sorted.set;
                  let first1 = indices[0];
                  if (tmp34[tmp45].length > 0) {
                    let items5 = [tmp55];
                    let arraySpreadResult2 = HermesBuiltin.arraySpread(mapped1, 1);
                    let tmp59 = items5;
                  } else {
                    tmp59 = mapped1;
                  }
                  let result = set(first1, tmp59);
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
