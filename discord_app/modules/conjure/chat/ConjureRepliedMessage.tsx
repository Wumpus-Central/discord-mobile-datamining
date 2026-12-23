// === Module 19632: ConjureRepliedMessage ===

// Module 19632 (ConjureRepliedMessage)
import conjureChatTurns from "conjureChatTurns" /* 7978 */;
import conjureChatHistory from "conjureChatHistory" /* 7980 */;
import size from "module_2" /* 2 */;

function hasDurableReplyId(id) {
  const isMatch = re2.test(id);
  let tmp2 = !isMatch;
  if (!isMatch) {
    tmp2 = !id.startsWith("optimistic:");
  }
  return tmp2;
}
function isUnreplyableRow(nextResult) {
  let tmp = true === nextResult.interrupted || true === nextResult.continued;
  if (!tmp) {
    tmp = "side_reply" === nextResult.kind;
  }
  if (!tmp) {
    tmp = "publish_notice" === nextResult.kind;
  }
  if (!tmp) {
    tmp = "project_event" === nextResult.kind;
  }
  return tmp;
}
function repliedMessageFromChatMessage(content, arg1) {
  let str = arg1;
  if (arg1 == null) {
    str = content.content;
  }
  if ("" !== str.trim()) {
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
            if (null != undefined) {
              const obj3 = { previewFallback: undefined };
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
  } else {
    const proposal = content.proposal;
    let summary;
    if (proposal != null) {
      summary = proposal.summary;
    }
    if (null == summary) {
      let joined;
      if (null != content.attachments) {
        if (content.attachments.length > 0) {
          const attachments = content.attachments;
          const mapped = attachments.map((name) => name.name);
          joined = mapped.join(", ");
        }
      }
    }
    joined = content.proposal.summary.trim();
  }
}
const re2 = /^m\d+$/;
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
export function conjureReplyPreviewFallback(proposal) {
  proposal = proposal.proposal;
  let summary;
  if (proposal != null) {
    summary = proposal.summary;
  }
  if (null != summary) {
    if ("" !== str.trim()) {
      let trimmed = proposal.proposal.summary.trim();
    }
    return trimmed;
  }
  if (null != proposal.attachments) {
    if (proposal.attachments.length > 0) {
      const attachments = proposal.attachments;
      const mapped = attachments.map((name) => name.name);
      trimmed = mapped.join(", ");
    }
  }
}
export function canReplyToConjureMessage(message, arg1) {
  let tmp = true === message.interrupted || true === message.continued;
  if (!tmp) {
    tmp = "side_reply" === message.kind;
  }
  if (!tmp) {
    tmp = "publish_notice" === message.kind;
  }
  if (!tmp) {
    tmp = "project_event" === message.kind;
  }
  if (!tmp) {
    if ("assistant" === message.role) {
      if (true !== message.continued) {
        if (null != message.turn_id) {
          const id = message.id;
          if (!id.startsWith(conjureChatHistory.TURN_ENTRY_PREFIX)) {
            const _HermesInternal = HermesInternal;
            let id2 = "" + conjureChatHistory.TURN_ENTRY_PREFIX + message.turn_id;
          }
          const isMatch = re2.test(id2);
          let tmp8 = !isMatch;
          if (!isMatch) {
            tmp8 = !id2.startsWith("optimistic:");
          }
          if (tmp8) {
            let str7 = arg1;
            if (arg1 == null) {
              str7 = message.content;
            }
            const trimmed = str7.trim();
            if ("user" === message.role) {
              let tmp17 = "" !== trimmed;
              if (!tmp17) {
                let tmp18 = null != message.attachments;
                if (tmp18) {
                  tmp18 = message.attachments.length > 0;
                }
                tmp17 = tmp18;
              }
              let turnSettledResult = tmp17;
            } else {
              turnSettledResult = conjureChatTurns.turnSettled(message);
              if (turnSettledResult) {
                let tmp15 = "" !== trimmed || null != message.proposal;
                if (!tmp15) {
                  let tmp16 = null != message.attachments;
                  if (tmp16) {
                    tmp16 = message.attachments.length > 0;
                  }
                  tmp15 = tmp16;
                }
                turnSettledResult = tmp15;
              }
            }
            return turnSettledResult;
          }
        }
      }
    }
    id2 = message.id;
  }
  return false;
}
export { repliedMessageFromChatMessage };
export function repliedMessagesById(memo) {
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