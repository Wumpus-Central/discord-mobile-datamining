// discord_app/modules/conversations/ConversationsActionCreators.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import HTTPUtils from "../../../discord_common/js/packages/http-utils/HTTPUtils.tsx";
import MessageActionCreatorsDefault from "../../actions/MessageActionCreators.tsx";
import QualtricsActionCreatorsDefault from "../qualtrics/QualtricsActionCreators.tsx";
import SurveyActionTypes from "../../../discord_common/js/shared/shared-constants/SurveyActionTypes.tsx";
import ConversationsAnalytics2 from "ConversationsAnalytics.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import ChannelConversationsStore from "ChannelConversationsStore.tsx";
import ConversationStore from "ConversationStore.tsx";
import SelectedConversationStore from "SelectedConversationStore.tsx";
import TopicalNavigationSurveyStore from "TopicalNavigationSurveyStore.tsx";

require = fn;
let closure_12 = async function _fetchChannelConversations(arg0) {
  let hydrateMessages = arg0;
  c8 = 0;
  c9 = 0;
  c7 = 0;
  let iter = (async (arg0) => {
    if (c9 === 2) {
      c9 = 3;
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
        c9 = 2;
        if (0 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_6 = tmp3;
            closure_5 = tmp7;
            closure_133_0 = undefined;
            closure_133_1 = undefined;
            closure_133_2 = undefined;
            closure_133_3 = undefined;
            closure_133_4 = undefined;
            closure_133_5 = undefined;
            closure_133_6 = undefined;
            hydrateMessages = undefined;
            ({
              channelId: closure_133_0,
              guildId: closure_133_1,
              direction: closure_133_2,
              anchor: closure_133_3,
              limit: limit2,
            } = hydrateMessages);
            if (limit2 === undefined) {
              limit2 = FETCH_LIMIT;
            }
            closure_133_4 = limit2;
            ({ isJump: closure_133_5, throwOnError } = hydrateMessages);
            if (throwOnError === undefined) {
              throwOnError = false;
            }
            closure_133_6 = throwOnError;
            hydrateMessages = hydrateMessages.hydrateMessages;
            closure_133_8 = undefined;
            closure_133_9 = undefined;
            closure_133_10 = undefined;
            closure_133_11 = undefined;
            let conversations;
            c8 = 1;
            c9 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === tmp7) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              if (obj15.isTopicalNavEnabled(closure_133_1, "fetch_channel_conversations")) {
                let limit1;
                if (hydrateMessages != null) {
                  limit1 = hydrateMessages.limit;
                }
                c1 = limit1;
                if (limit1 == null) {
                  c1 = null;
                }
                const _HermesInternal = HermesInternal;
                closure_133_8 =
                  ("" + tmp43 + ":" + tmp44 + ":" + tmp45 + ":" + true === closure_133_5 + ":" + c1 + ":" + null) !=
                  hydrateMessages;
                if (!closure_134_4.isListFetchPending(closure_133_0, closure_133_8)) {
                  const sum = closure_134_10 + 1;
                  closure_134_10 = sum;
                  closure_133_9 = sum;
                  const obj6 = {
                    type: "CHANNEL_CONVERSATIONS_FETCH_START",
                    guildId: closure_133_1,
                    requestId: closure_133_9,
                    channelId: closure_133_0,
                    direction: closure_133_2,
                    requestKey: closure_133_8,
                    isJump: null,
                  };
                  isJump = closure_133_5;
                  if (closure_133_5 == null) {
                    isJump = false;
                  }
                  obj6.isJump = isJump;
                  closure_134_1(closure_134_2[8]).dispatch(obj6);
                  const obj8 = { limit: closure_133_4 };
                  closure_133_10 = obj8;
                  if (null != closure_133_3) {
                    if ("before" === closure_133_2) {
                      closure_133_10.before = closure_133_3;
                    } else if ("after" === closure_133_2) {
                      closure_133_10.after = closure_133_3;
                    } else {
                      closure_133_10.around = closure_133_3;
                    }
                  }
                  if (null != hydrateMessages) {
                    closure_133_10.include_messages = true;
                    const limit = hydrateMessages.limit;
                    message_limit = limit;
                    if (limit == null) {
                      message_limit = undefined;
                    }
                    closure_133_10.message_limit = message_limit;
                  }
                  c7 = 1;
                  const HTTP = closure_134_0(closure_134_2[9]).HTTP;
                  const request = {
                    url: closure_134_9.CHANNEL_CONVERSATIONS(closure_133_0),
                    query: closure_133_10,
                    oldFormErrors: true,
                    rejectWithError: true,
                  };
                  c8 = 3;
                  c9 = 1;
                  const obj9 = { value: HTTP.get(request), done: false };
                  return obj9;
                }
              }
              obj15 = closure_134_0(closure_134_2[7]);
            }
          } else if (2 === tmp7) {
            c7 = 0;
            if (closure_134_4.isListFetchPending(closure_133_0, closure_133_8, closure_133_9)) {
              const obj10 = {
                type: "CHANNEL_CONVERSATIONS_FETCH_FAILURE",
                requestId: closure_133_9,
                channelId: closure_133_0,
                requestKey: closure_133_8,
              };
              closure_134_1(closure_134_2[8]).dispatch(obj10);
              if (closure_133_6) {
                const _Error = Error;
                const error = new Error("Failed to fetch conversations");
                throw error;
              }
              const obj5 = closure_134_1(closure_134_2[8]);
            } else {
              c9 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c9 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            closure_133_11 = value;
            if (closure_134_4.isListFetchPending(closure_133_0, closure_133_8, closure_133_9)) {
              conversations = closure_133_11.body.conversations;
              const obj12 = {
                type: "CHANNEL_CONVERSATIONS_FETCH_SUCCESS",
                requestId: closure_133_9,
                channelId: closure_133_0,
                rawConversations: conversations,
                direction: closure_133_2,
                requestKey: closure_133_8,
                anchor: closure_133_3,
                isJump: null,
                fullyHydrated: false,
              };
              isJump2 = closure_133_5;
              if (closure_133_5 == null) {
                isJump2 = false;
              }
              obj12.isJump = isJump2;
              closure_134_1(closure_134_2[8]).dispatch(obj12);
              c7 = 0;
              c9 = 3;
              const obj13 = { value: conversations, done: true };
              return obj13;
            } else {
              c7 = 0;
              c9 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          }
          c9 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp98) {
        if (tmp4 === c7) {
          c9 = tmp2;
          throw tmp98;
        } else {
          c8 = tmp;
        }
      }
    }
  })();
  iter.next();
  return iter;
};
function fetchConversation(channelId, parseConversationIdResult) {
  DispatcherDefault.dispatch({ type: "CONVERSATION_PREVIEW_OPEN", conversationId: parseConversationIdResult });
  closure_0 = channelId;
  importDefault = parseConversationIdResult;
  dependencyMap = undefined;
  if (null != ConversationStore.getConversation(parseConversationIdResult)) {
    let resolved = Promise.resolve();
  } else {
    value = map.get(parseConversationIdResult);
    if (null != value) {
      if (ConversationStore.getRecordRequestId(parseConversationIdResult) === value.requestId) {
        resolved = value.promise;
      }
    }
    const sum = c10 + 1;
    c10 = sum;
    dependencyMap = sum;
    const obj4 = {
      type: "CONVERSATION_FETCH_START",
      channelId,
      conversationId: parseConversationIdResult,
      requestId: sum,
    };
    DispatcherDefault.dispatch(obj4);
    resolved = (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
              channelId = tmp8;
              closure_128_0 = undefined;
              c3 = 2;
              const HTTP = channelId(tmp78[9]).HTTP;
              const obj4 = {
                url: Endpoints.CHANNEL_CONVERSATION(channelId, tmp4),
                oldFormErrors: true,
                rejectWithError: true,
              };
              c4 = 3;
              c5 = 1;
              const obj5 = { value: HTTP.get(obj4), done: false };
              return obj5;
            }
          } else if (1 === tmp8) {
            c3 = 0;
            value = map.get(closure_129_1);
            let requestId;
            if (value != null) {
              requestId = value.requestId;
            }
            if (requestId === closure_129_2) {
              map.delete(closure_129_1);
            }
            throw tmp78;
          } else {
            if (2 === tmp8) {
              c3 = 1;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value5 = map.get(closure_129_1);
                let requestId1;
                if (value5 != null) {
                  requestId1 = value5.requestId;
                }
                if (requestId1 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj6 = {
                  type: "CONVERSATION_FETCH_FAILURE",
                  conversationId: closure_129_1,
                  requestId: closure_129_2,
                };
                tmp4(tmp78[8]).dispatch(obj6);
                const obj8 = tmp4(tmp78[8]);
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const value6 = map.get(closure_129_1);
              let requestId2;
              if (value6 != null) {
                requestId2 = value6.requestId;
              }
              if (requestId2 === closure_129_2) {
                map.delete(closure_129_1);
              }
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_128_0 = value;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value7 = map.get(closure_129_1);
                let requestId3;
                if (value7 != null) {
                  requestId3 = value7.requestId;
                }
                if (requestId3 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj9 = {
                  type: "CONVERSATION_FETCH_SUCCESS",
                  channelId: closure_129_0,
                  rawConversation: closure_128_0.body,
                  requestId: closure_129_2,
                };
                tmp4(tmp78[8]).dispatch(obj9);
                c3 = 1;
                const obj = tmp4(tmp78[8]);
              }
            }
            c3 = 0;
            const value8 = map.get(closure_129_1);
            let requestId4;
            if (value8 != null) {
              requestId4 = value8.requestId;
            }
            if (requestId4 === closure_129_2) {
              map.delete(closure_129_1);
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp78) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp78;
          } else if (tmp2 === tmp80) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
    const obj5 = { requestId: sum, promise: resolved };
    const result = map.set(parseConversationIdResult, obj5);
    const tmpResult = DispatcherDefault;
  }
  return resolved;
}
function loadConversation(channelId, conversationId) {
  importDefault = conversationId;
  if (null != ConversationStore.getConversation(conversationId)) {
    return Promise.resolve();
  } else {
    value = map.get(conversationId);
    if (null != value) {
      if (ConversationStore.getRecordRequestId(conversationId) === value.requestId) {
        return value.promise;
      }
    }
    const sum = c10 + 1;
    c10 = sum;
    dependencyMap = sum;
    let obj3 = { type: "CONVERSATION_FETCH_START", channelId, conversationId, requestId: sum };
    DispatcherDefault.dispatch(obj3);
    const tmp7 = (async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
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
              channelId = tmp8;
              closure_128_0 = undefined;
              c3 = 2;
              const HTTP = channelId(tmp78[9]).HTTP;
              const obj4 = {
                url: Endpoints.CHANNEL_CONVERSATION(channelId, tmp4),
                oldFormErrors: true,
                rejectWithError: true,
              };
              c4 = 3;
              c5 = 1;
              const obj5 = { value: HTTP.get(obj4), done: false };
              return obj5;
            }
          } else if (1 === tmp8) {
            c3 = 0;
            value = map.get(closure_129_1);
            let requestId;
            if (value != null) {
              requestId = value.requestId;
            }
            if (requestId === closure_129_2) {
              map.delete(closure_129_1);
            }
            throw tmp78;
          } else {
            if (2 === tmp8) {
              c3 = 1;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value5 = map.get(closure_129_1);
                let requestId1;
                if (value5 != null) {
                  requestId1 = value5.requestId;
                }
                if (requestId1 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj6 = {
                  type: "CONVERSATION_FETCH_FAILURE",
                  conversationId: closure_129_1,
                  requestId: closure_129_2,
                };
                tmp4(tmp78[8]).dispatch(obj6);
                const obj8 = tmp4(tmp78[8]);
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const value6 = map.get(closure_129_1);
              let requestId2;
              if (value6 != null) {
                requestId2 = value6.requestId;
              }
              if (requestId2 === closure_129_2) {
                map.delete(closure_129_1);
              }
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_128_0 = value;
              if (c5.getRecordRequestId(closure_129_1) !== closure_129_2) {
                c3 = 0;
                const value7 = map.get(closure_129_1);
                let requestId3;
                if (value7 != null) {
                  requestId3 = value7.requestId;
                }
                if (requestId3 === closure_129_2) {
                  map.delete(closure_129_1);
                }
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              } else {
                const obj9 = {
                  type: "CONVERSATION_FETCH_SUCCESS",
                  channelId: closure_129_0,
                  rawConversation: closure_128_0.body,
                  requestId: closure_129_2,
                };
                tmp4(tmp78[8]).dispatch(obj9);
                c3 = 1;
                const obj = tmp4(tmp78[8]);
              }
            }
            c3 = 0;
            const value8 = map.get(closure_129_1);
            let requestId4;
            if (value8 != null) {
              requestId4 = value8.requestId;
            }
            if (requestId4 === closure_129_2) {
              map.delete(closure_129_1);
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp78) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp78;
          } else if (tmp2 === tmp80) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    })();
    let obj4 = { requestId: sum, promise: tmp7 };
    const result = map.set(conversationId, obj4);
    return tmp7;
  }
}
let closure_15 = async function _hydrateSelectedConversation(arg0) {
  if (c6 === 2) {
    c6 = 3;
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp2;
          closure_131_0 = closure_0;
          closure_131_1 = closure_1;
          if ("preview" === closure_2) {
            fetchConversation(closure_0, closure_1);
          } else {
            loadConversation(closure_0, closure_1);
          }
          c5 = 1;
          c6 = 1;
        }
      } else if (arg0 === 1) {
        c6 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        if (closure_132_6.getSelectedConversationId(closure_131_0) === closure_131_1) {
          closure_132_16(closure_131_0, closure_131_1, {});
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      }
    } catch (tmp25) {
      c6 = tmp;
      throw tmp25;
    }
  }
};
function fetchConversationMessages() {
  const self = this;
  const apply = closure_17.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_17 = async function _fetchConversationMessages() {
  let previewLimit = arg2;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0, value, arg2) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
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
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_4 = tmp3;
            closure_3 = tmp7;
            closure_131_0 = channelId;
            closure_131_1 = conversationId;
            closure_131_2 = undefined;
            closure_131_3 = undefined;
            closure_131_4 = undefined;
            previewLimit = previewLimit.previewLimit;
            let tmp34 = null == previewLimit;
            closure_131_2 = tmp34;
            ({ includeMessageReferences, includeReactions } = previewLimit);
            if (null != ConversationStore.getConversation(conversationId)) {
              if (tmp34) {
                let isFullyHydratedResult = ConversationStore.isFullyHydrated(conversationId);
              } else {
                isFullyHydratedResult = null != ConversationStore.getHydratedMessages(conversationId);
              }
              if (!isFullyHydratedResult) {
                if (!ConversationStore.isConversationFetchPending(conversationId, tmp34)) {
                  sum = sum + 1;
                  closure_131_3 = sum;
                  const obj6 = {
                    type: "CONVERSATION_MESSAGES_FETCH_START",
                    requestId: sum,
                    channelId,
                    conversationId,
                    full: tmp34,
                  };
                  DispatcherDefault.dispatch(obj6);
                  c5 = 1;
                  const HTTP = HTTPUtils.HTTP;
                  const request = {
                    url: Endpoints.CHANNEL_CONVERSATION_MESSAGES(channelId, conversationId),
                    query: null,
                    oldFormErrors: true,
                    rejectWithError: true,
                  };
                  const obj7 = { limit: previewLimit, include_message_references: null, include_reactions: null };
                  let tmp33 = tmp34;
                  if (!tmp34) {
                    tmp33 = includeMessageReferences;
                  }
                  obj7.include_message_references = tmp33;
                  if (!tmp34) {
                    tmp34 = includeReactions;
                  }
                  obj7.include_reactions = tmp34;
                  request.query = obj7;
                  c6 = 2;
                  c7 = 1;
                  const obj8 = { value: HTTP.get(request), done: false };
                  return obj8;
                }
              }
            }
          }
        } else {
          if (1 === tmp7) {
            c5 = 0;
            if (closure_132_5.getHydrationRequestId(closure_131_1, closure_131_2) !== closure_131_3) {
              c7 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              const obj9 = {
                type: "CONVERSATION_MESSAGES_FETCH_FAILURE",
                requestId: closure_131_3,
                channelId: closure_131_0,
                conversationId: closure_131_1,
                full: closure_131_2,
              };
              closure_132_1(closure_132_2[8]).dispatch(obj9);
              const obj2 = closure_132_1(closure_132_2[8]);
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_131_4 = value;
            if (closure_132_5.getHydrationRequestId(closure_131_1, closure_131_2) === closure_131_3) {
              const obj10 = {
                type: "CONVERSATION_MESSAGES_FETCH_SUCCESS",
                requestId: closure_131_3,
                channelId: closure_131_0,
                conversationId: closure_131_1,
                messages: closure_131_4.body.messages,
                messageReferences: closure_131_4.body.reference_messages,
                fullyHydrated: closure_131_2,
              };
              closure_132_1(closure_132_2[8]).dispatch(obj10);
              c5 = 0;
              const obj11 = closure_132_1(closure_132_2[8]);
            }
          }
          c5 = 0;
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
        c7 = 3;
      } catch (tmp35) {
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp35;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
const FETCH_LIMIT = fn(5807).FETCH_LIMIT;
const Endpoints = fn(1071).Endpoints;
let c10 = 0;
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conversations/ConversationsActionCreators.tsx");

export function fetchChannelConversations() {
  const self = this;
  const apply = closure_12.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { fetchConversation };
export function toggleConversationHighlighting() {
  DispatcherDefault.dispatch({ type: "CONVERSATIONS_TOGGLE_HIGHLIGHTING" });
}
export function setSelectedConversation(channelId, id, shouldJump) {
  let flag = shouldJump.shouldJump;
  if (flag === undefined) {
    flag = true;
  }
  if (null != id) {
    const obj = { type: "SET_SELECTED_CONVERSATION", channelId, conversationId: id };
    DispatcherDefault.dispatch(obj);
    (function hydrateSelectedConversation() {
      const self = this;
      const apply = closure_1_15.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    })(channelId, id, shouldJump.cacheType);
    if (flag) {
      const conversation = ConversationStore.getConversation(id);
      let startMessageId;
      if (conversation != null) {
        startMessageId = conversation.startMessageId;
      }
      if (null != startMessageId) {
        const obj2 = { channelId, messageId: startMessageId, flash: false };
        MessageActionCreatorsDefault.jumpToMessage(obj2);
        const tmp6Result = MessageActionCreatorsDefault;
      }
    }
  }
}
export function clearConversationSelection(channelId, conversationId) {
  DispatcherDefault.dispatch({ type: "CLEAR_CONVERSATION_SELECTION", channelId, conversationId });
}
export function requestConversationFocus(messageId) {
  DispatcherDefault.dispatch({ type: "CONVERSATION_FOCUS_REQUEST", messageId });
}
export function setConversationFeedbackRating(channelId, conversationId, down) {
  DispatcherDefault.dispatch({ type: "SET_CONVERSATION_FEEDBACK_RATING", channelId, conversationId, rating: down });
}
export { fetchConversationMessages };
export function trackTopicalNavigationEntrypointImpression(id, stateFromStores1) {
  const ConversationsAnalytics = ConversationsAnalytics2.ConversationsAnalytics;
  const result = ConversationsAnalytics.trackEntrypointImpression({
    channelId: id,
    conversationCount: stateFromStores1,
  });
  if (TopicalNavigationSurveyStore.shouldTriggerOnNextExposure()) {
    QualtricsActionCreatorsDefault.fireSurveyAction(
      SurveyActionTypes.SurveyActionTypes.TOPICAL_NAVIGATION_MULTIPLE_IMPRESSIONS,
    );
  }
  DispatcherDefault.dispatch({ type: "TOPICAL_NAVIGATION_ENTRYPOINT_IMPRESSION" });
  const obj = { channelId: id, conversationCount: stateFromStores1 };
}
