// discord_app/modules/conjure/chat/ConjureRepliedMessage.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import conjureChatTurns from "conjureChatTurns.tsx";
import conjureChatHistory from "conjureChatHistory.tsx";
import ConjureTimelineTree from "../agent_activity/ConjureTimelineTree.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function hasDurableReplyId(id) {
  const isMatch = re3.test(id);
  let tmp2 = !isMatch;
  if (!isMatch) {
    tmp2 = !id.startsWith("optimistic:");
  }
  return tmp2;
}
function isUnreplyableRow(nextResult) {
  let tmp = true === nextResult.interrupted || true === nextResult.continued;
  if (!tmp) {
    let tmp2 = "side_reply" === nextResult.kind;
    if (tmp2) {
      const id = nextResult.id;
      tmp2 = !id.startsWith("at:");
    }
    tmp = tmp2;
  }
  if (!tmp) {
    tmp = "publish_notice" === nextResult.kind;
  }
  if (!tmp) {
    let tmp3 = "project_event" === nextResult.kind;
    if (tmp3) {
      const projectEvent = nextResult.projectEvent;
      let type;
      if (projectEvent != null) {
        type = projectEvent.type;
      }
      tmp3 = "upstream_update_notice" !== type || true === nextResult.projectEvent.auto_applied;
      const tmp6 = "upstream_update_notice" !== type || true === nextResult.projectEvent.auto_applied;
    }
    tmp = tmp3;
  }
  return tmp;
}
function conjureReplyPreviewFallback(proposal) {
  proposal = proposal.proposal;
  let summary;
  if (proposal != null) {
    summary = proposal.summary;
  }
  if (null != summary) {
    if ("" !== str.trim()) {
      return proposal.proposal.summary.trim();
    }
    str = proposal.proposal.summary;
  }
  if (null != proposal.attachments) {
    if (proposal.attachments.length > 0) {
      const attachments = proposal.attachments;
      const mapped = attachments.map((name) => name.name);
      return mapped.join(", ");
    }
  }
  const projectEvent = proposal.projectEvent;
  let type;
  if (projectEvent != null) {
    type = projectEvent.type;
  }
  if ("upstream_update_notice" === type) {
    const source_name = proposal.projectEvent.source_name;
    if ("template" === proposal.projectEvent.source_kind) {
      if (null != source_name) {
        const intl4 = util.intl;
        const obj2 = { source: source_name };
        let formatToPlainStringResult = intl4.formatToPlainString(_modDef4499.fe4Sjl, obj2);
      } else {
        const intl3 = util.intl;
        formatToPlainStringResult = intl3.string(_modDef4499["8RsvL8"]);
      }
    } else {
      if (null != source_name) {
        const intl2 = util.intl;
        const obj = { source: source_name };
        let formatToPlainStringResult1 = intl2.formatToPlainString(_modDef4499["uYy/XJ"], obj);
      } else {
        const intl = util.intl;
        formatToPlainStringResult1 = intl.string(_modDef4499.wut0GX);
      }
      return formatToPlainStringResult1;
    }
  }
}
function repliedMessageFromChatMessage(content, arg1) {
  let str = arg1;
  if (arg1 == null) {
    str = content.content;
  }
  if ("" === str.trim()) {
    const tmp = conjureReplyPreviewFallback(content);
  }
  if ("assistant" === content.role) {
    if (true !== content.continued) {
      if (null != content.turn_id) {
        const id = content.id;
        if (!id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
          const _HermesInternal = HermesInternal;
          let id2 = "" + conjureChatHistory.TURN_ENTRY_PREFIX + content.turn_id;
        }
        const obj = { id: id2, role: content.role, content: str };
        if ("user" === content.role) {
          if (null != content.user_id) {
            const obj2 = { userId: content.user_id };
            let obj5 = obj2;
          }
          const merged = Object.assign(obj5);
          obj.createdAt = content.created_at;
          if (null != tmp) {
            const obj3 = { previewFallback: tmp };
            let obj4 = obj3;
          } else {
            obj4 = {};
          }
          const merged1 = Object.assign(obj4);
          return obj;
        }
        obj5 = {};
      }
    }
  }
  id2 = content.id;
}
function repliedMessagesById(memo) {
  const map = new Map();
  const iter = memo[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (!isUnreplyableRow(nextResult)) {
      let tmp6 = repliedMessageFromChatMessage(tmp2);
      let tmp7 = tmp6;
      if (hasDurableReplyId(tmp6.id)) {
        let result = map.set(tmp7.id, tmp7);
        let tmp8Result = tmp2.id !== tmp7.id;
        if (tmp8Result) {
          tmp8Result = hasDurableReplyId(tmp2.id);
        }
        if (tmp8Result) {
          let result1 = map.set(tmp2.id, tmp7);
        }
      }
    }
    continue;
  }
  return map;
}
const re3 = /^m\d+$/;
let result = size.fileFinishedImporting("modules/conjure/chat/ConjureRepliedMessage.tsx");

export function conjureMessageReplyId(role) {
  if ("assistant" === role.role) {
    if (true !== role.continued) {
      if (null != role.turn_id) {
        const id = role.id;
        if (!id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
          const _HermesInternal = HermesInternal;
          let id2 = "" + conjureChatHistory.TURN_ENTRY_PREFIX + role.turn_id;
        }
        return id2;
      }
    }
  }
  id2 = role.id;
}
export { conjureReplyPreviewFallback };
export function canReplyToConjureMessage(message, arg1) {
  let tmp = true === message.interrupted || true === message.continued;
  if (!tmp) {
    let tmp2 = "side_reply" === message.kind;
    if (tmp2) {
      const id = message.id;
      tmp2 = !id.startsWith("at:");
    }
    tmp = tmp2;
  }
  if (!tmp) {
    tmp = "publish_notice" === message.kind;
  }
  if (!tmp) {
    let tmp3 = "project_event" === message.kind;
    if (tmp3) {
      const projectEvent = message.projectEvent;
      let type;
      if (projectEvent != null) {
        type = projectEvent.type;
      }
      tmp3 = "upstream_update_notice" !== type || true === message.projectEvent.auto_applied;
      const tmp6 = "upstream_update_notice" !== type || true === message.projectEvent.auto_applied;
    }
    tmp = tmp3;
  }
  if (!tmp) {
    if ("assistant" === message.role) {
      if (true !== message.continued) {
        if (null != message.turn_id) {
          const id2 = message.id;
          if (!id2.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
            const _HermesInternal = HermesInternal;
            let id3 = "" + conjureChatHistory.TURN_ENTRY_PREFIX + message.turn_id;
          }
          const isMatch = re3.test(id3);
          let tmp13 = !isMatch;
          if (!isMatch) {
            tmp13 = !id3.startsWith("optimistic:");
          }
          if (tmp13) {
            let str9 = arg1;
            if (arg1 == null) {
              str9 = message.content;
            }
            const trimmed = str9.trim();
            if ("user" === message.role) {
              let tmp22 = "" !== trimmed;
              if (!tmp22) {
                let tmp23 = null != message.attachments;
                if (tmp23) {
                  tmp23 = message.attachments.length > 0;
                }
                tmp22 = tmp23;
              }
              let turnSettledResult = tmp22;
            } else {
              turnSettledResult = conjureChatTurns.turnSettled(message);
              if (turnSettledResult) {
                let tmp17 = "" !== trimmed || null != message.proposal;
                if (!tmp17) {
                  let tmp18 = null != message.attachments;
                  if (tmp18) {
                    tmp18 = message.attachments.length > 0;
                  }
                  tmp17 = tmp18;
                }
                if (!tmp17) {
                  const projectEvent2 = message.projectEvent;
                  let type1;
                  if (projectEvent2 != null) {
                    type1 = projectEvent2.type;
                  }
                  tmp17 = "upstream_update_notice" === type1 && true !== message.projectEvent.auto_applied;
                  const tmp20 = "upstream_update_notice" === type1 && true !== message.projectEvent.auto_applied;
                }
                turnSettledResult = tmp17;
              }
            }
            return turnSettledResult;
          }
        }
      }
    }
    id3 = message.id;
  }
  return false;
}
export { repliedMessageFromChatMessage };
export { repliedMessagesById };
export function repliesByMessage(memo) {
  function resolve(inReplyTo, arg1) {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = false;
    }
    if (null != inReplyTo) {
      return closure_1.get(inReplyTo);
    }
  }
  closure_1 = repliedMessagesById(memo);
  const map = new Map();
  set = new Set();
  let num = 0;
  c3 = 0;
  const iter = memo[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let obj3 = conjureChatTurns;
    if (!obj3.isCopyMarker(nextResult)) {
      let tmp6 = "user" === tmp2.role;
      if (!tmp6) {
        tmp6 = "queued" === tmp2.acknowledges;
      }
      let resolveResult = resolve(tmp2.in_reply_to, tmp6);
      let tmp9 = resolveResult;
      if (null != resolveResult) {
        let obj = { direct: null };
        obj.direct = tmp9;
        let result = map.set(tmp2.render_id, obj);
      }
      if ("user" !== tmp2.role) {
        let tmp20;
        let tmp3Result = ConjureTimelineTree;
        let streamedContentResult = tmp3Result.streamedContent(tmp2.steps);
        for (const item10079 of streamedContentResult) {
          if ("message" === item10079.type) {
            let resolveResult1 = resolve(item10079.inReplyTo);
            if (null != resolveResult1) {
              let obj6 = tmp20;
              if (tmp20 == null) {
                let _Map = Map;
                let tmp29 = new.target;
                let tmp30 = new.target;
                let map1 = new Map();
                tmp20 = map1;
                obj6 = map1;
              }
              let result1 = obj6.set(item10079.key, tmp28);
            }
            let id;
            num = 0;
            c3 = 0;
          }
          continue;
        }
        if (null != tmp20) {
          let obj2 = { direct: null, prose: null };
          obj2.direct = tmp9;
          obj2.prose = tmp20;
          let result2 = map.set(tmp2.render_id, obj2);
        }
        let obj8 = conjureChatTurns;
        let isOutsideTurnResult = obj8.isOutsideTurn(tmp2);
        let turnSettledResult = !isOutsideTurnResult;
        if (!isOutsideTurnResult) {
          turnSettledResult = true !== tmp2.continued;
        }
        if (turnSettledResult) {
          let tmp41Result = conjureChatTurns;
          turnSettledResult = tmp41Result.turnSettled(tmp2);
        }
        let isOutsideTurnResult1 = "" !== tmp2.content;
        let tmp48 = turnSettledResult;
        if (!isOutsideTurnResult1) {
          let tmp41Result3 = conjureChatTurns;
          isOutsideTurnResult1 = tmp41Result3.isOutsideTurn(tmp2);
        }
        if (!isOutsideTurnResult1) {
          isOutsideTurnResult1 = turnSettledResult;
        }
        if (!isOutsideTurnResult1) {
          let steps = tmp2.steps;
          isOutsideTurnResult1 = steps.some(ConjureTimelineTree.isTurnWorkFrame);
        }
        if (!isOutsideTurnResult1) {
          let tmp41Result4 = ConjureTimelineTree;
          isOutsideTurnResult1 = null != tmp41Result4.latestTodos(tmp2.steps);
        }
        if (isOutsideTurnResult1) {
          id = undefined;
          num = 0;
          c3 = 0;
        }
        if (tmp48) {
          let clearResult = set.clear();
        }
      } else {
        if (null != tmp2.user_id) {
          let addResult = set.add(tmp2.user_id);
        }
        id = tmp2.id;
        let sum = num + 1;
        num = sum;
        c3 = sum;
      }
    }
    continue;
  }
  return map;
}
