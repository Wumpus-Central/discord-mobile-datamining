// discord_app/modules/conjure/connection/ConjureConnectionStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import conjureProjectSockets from "conjureProjectSockets.tsx";
import conjureMediaTickets from "conjureMediaTickets.tsx";
import ConjurePlatformUtilsDefault from "../shared/ConjurePlatformUtils.native.tsx";
import createNonce from "../../messages/createNonce.tsx";
import conjurePublishConnection from "../publish/conjurePublishConnection.tsx";
import conjurePublishEvalConnection from "../publish_eval/conjurePublishEvalConnection.tsx";
import conjurePreviewConnection from "../preview/conjurePreviewConnection.tsx";
import conjurePreviewClaims from "../preview/conjurePreviewClaims.tsx";
import conjureChatConnection from "../chat/conjureChatConnection.tsx";
import conjurePublishScheduleRequests from "../publish_schedule/conjurePublishScheduleRequests.tsx";
import conjureLinkEmbeds from "../chat/conjureLinkEmbeds.tsx";
import conjurePreviewBotConnection from "../preview/conjurePreviewBotConnection.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";
import ConjureDebugStore from "../debug/ConjureDebugStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
function setConnState(projectId, open) {
  let tmp = "closed" !== open;
  if (tmp) {
    tmp = "failed" !== open;
  }
  if (!tmp) {
    ConjurePlatformUtilsDefault.endPreviewFocus(projectId);
  }
  DispatcherDefault.dispatch({ type: "CONJURE_CHAT_CONN_STATE", projectId, connState: open });
  const obj3 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: open };
}
function appendLocalUserMessage(projectId, appended) {
  ({ nonce, startedAt } = appended);
  ({ content, inReplyTo, attachments } = appended);
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const result = map2.set(nonce, id);
  const obj3 = {
    type: "CONJURE_CHAT_MESSAGE_APPEND",
    projectId,
    content,
    id: "" + c15 + nonce,
    userId: null,
    timestamp: null,
    inReplyTo: null,
    attachments: null,
  };
  const currentUser1 = UserStore.getCurrentUser();
  let id1;
  if (currentUser1 != null) {
    id1 = currentUser1.id;
  }
  obj3.userId = id1;
  if (startedAt == null) {
    const _Date = Date;
    startedAt = Date.now();
  }
  obj2 = DispatcherDefault;
  obj3.timestamp = new Date(startedAt).toISOString();
  obj3.inReplyTo = inReplyTo;
  obj3.attachments = attachments;
  obj2.dispatch(obj3);
  const date = new Date(startedAt);
}
function appendFailedUserMessage(projectId, appended, message) {
  if (!appended.appended) {
    appendLocalUserMessage(projectId, appended);
  }
  conjureChatConnection.sendFailedStep(projectId, message);
}
function failPendingSends(projectId, value, message) {
  value.pendingSends = [];
  while (tmp !== undefined) {
    let tmp4 = appendFailedUserMessage(projectId, tmp2, message);
    continue;
  }
  tmp = value.pendingSends[Symbol.iterator]();
}
function handleEvent(projectId, pendingEvents, type) {
  if (!set3.has(type.type)) {
    if (!set2.has(type.type)) {
      if ("open" !== map1.get(projectId)) {
        const pendingEvents1 = pendingEvents.pendingEvents;
        pendingEvents1.push(type);
      }
    }
    obj = { projectId, ws: pendingEvents.ws };
    type = type.type;
    if ("history_page" === type) {
      if (type.requested === map4.get(projectId)) {
        map4.delete(projectId);
        if (true !== type.failed) {
          let obj3 = { type: "CONJURE_CHAT_HISTORY_PREPEND", projectId, entries: null, cursor: null };
          let messages = type.messages;
          if (messages == null) {
            messages = [];
          }
          obj3.entries = messages.slice();
          let tmp68 = null;
          if (true === type.has_more) {
            let cursor = type.cursor;
            if (cursor == null) {
              cursor = null;
            }
            tmp68 = cursor;
          }
          obj3.cursor = tmp68;
          DispatcherDefault.dispatch(obj3);
        }
      }
    } else if ("hello" === type) {
      pendingEvents.helloSeen = true;
      pendingEvents.debugOnDemand = true === type.debug_on_demand;
      pendingEvents.builderClosedSupported = true === type.builder_closed;
      pendingEvents.turnReleaseSupported = true === type.turn_released;
      const backoff = pendingEvents.backoff;
      backoff.succeed();
      if (true === type.heartbeat) {
        const heartbeat = pendingEvents.heartbeat;
        heartbeat.start();
      }
      if (map5.has(projectId)) {
        announceBuilder(pendingEvents);
      } else {
        announceBuilderClosed(pendingEvents);
      }
    } else if ("preview_bot_ready" === type) {
      let obj5 = { type: "CONJURE_PREVIEW_BOT_READY", projectId };
      DispatcherDefault.dispatch(obj5);
      if (type.checked) {
        let result = conjurePreviewBotConnection.refreshAfterConjurePreviewBotReady(projectId);
      }
    } else if ("history" === type) {
      let messages1 = type.messages;
      if (messages1 == null) {
        messages1 = [];
      }
      const pendingSends = pendingEvents.pendingSends;
      const substr = messages1.slice();
      const found = pendingSends.filter((appended) => appended.appended);
      let mapped = found.map((nonce) => "" + closure_1_15 + nonce.nonce);
      let obj6 = { type: "CONJURE_CHAT_HISTORY_SET", projectId, entries: substr, cursor: null, degraded: null };
      let tmp29 = null;
      if (true === type.has_more) {
        let cursor1 = type.cursor;
        if (cursor1 == null) {
          cursor1 = null;
        }
        tmp29 = cursor1;
      }
      obj6.cursor = tmp29;
      obj6.degraded = true === type.degraded;
      if (mapped.length > 0) {
        let obj7 = { preserveOptimisticIds: mapped };
        let obj8 = obj7;
      } else {
        obj8 = {};
      }
      let merged = Object.assign(obj8);
      DispatcherDefault.dispatch(obj6);
      if (undefined !== type.active_turn_id) {
        setRunningTurn(projectId, pendingEvents, type.active_turn_id);
      }
      if (tmp37) {
        let obj9 = { type: "CONJURE_CHAT_TURN_FINISHING", projectId, turnId: type.active_turn_id, replayed: true };
        DispatcherDefault.dispatch(obj9);
        const tmp27Result = DispatcherDefault;
      }
      map4.delete(projectId);
      pendingEvents = pendingEvents.pendingEvents;
      pendingEvents.pendingEvents = [];
      setConnState(projectId, "open");
      for (const item10135 of pendingEvents) {
        let tmp46 = handleEvent(arg0, arg1, item10135);
        continue;
      }
      let num5 = map3.get(projectId);
      if (num5 == null) {
        num5 = 0;
      }
      if (num5 > 0) {
        requestDebugBacklog(0, pendingEvents);
      }
      const pendingModelSettings = pendingEvents.pendingModelSettings;
      pendingEvents.pendingModelSettings = null;
      if (null != pendingModelSettings) {
        try {
          let ws = pendingEvents.ws;
          ws.sendModelSettings(pendingModelSettings);
        } catch (err) {}
      }
      (function flushPendingSends(projectId, ws) {
        ws.pendingSends = [];
        const iter = ws.pendingSends[Symbol.iterator]();
        const nextResult = iter.next();
        if (iter !== undefined) {
          if (!nextResult.appended) {
            appendLocalUserMessage(projectId, tmp6);
          }
          try {
            ws = ws.ws;
            ({ content, nonce, attachments } = tmp6);
            let mapped;
            if (attachments != null) {
              mapped = attachments.map((id) => id.id);
            }
            obj = {
              remix: null,
              copy: null,
              queueBehindTurn: null,
              clarificationAnswers: null,
              linkEmbeds: null,
              inReplyTo: null,
            };
            ({
              remix: obj.remix,
              copy: obj.copy,
              queueBehindTurn: obj.queueBehindTurn,
              clarificationAnswers: obj.clarificationAnswers,
              linkEmbeds: obj.linkEmbeds,
              inReplyTo: obj.inReplyTo,
            } = tmp6);
            ws.sendUserMessage(content, nonce, mapped, obj);
          } catch (tmp19) {
            let message = tmp2;
            if (tmp19 instanceof tmp3.Error) {
              message = tmp19.message;
            }
            require("conjureChatConnection").sendFailedStep(tmp4, message);
            obj2 = require("conjureChatConnection");
          }
        }
      })(projectId, pendingEvents);
      tmp37 = pendingEvents.turnReleaseSupported && null != type.active_turn_id && true !== type.active_turn_stopped;
    } else if ("user_message" === type) {
      (function appendAcceptedUserMessage(projectId, content) {
        let hasItem = null != content.nonce;
        if (hasItem) {
          hasItem = map.has(content.nonce);
        }
        if (hasItem) {
          if (null != content.nonce) {
            value = map.get(content.nonce);
          }
        }
        if (hasItem) {
          hasItem = null == value || null == content.user_id || value === content.user_id;
          const tmp5 = null == value || null == content.user_id || value === content.user_id;
        }
        let tmp6 = hasItem;
        if (hasItem) {
          tmp6 = null != content.nonce;
        }
        if (tmp6) {
          map.delete(content.nonce);
        }
        DispatcherDefault;
        obj = { type: "CONJURE_CHAT_MESSAGE_APPEND", projectId, content: content.content, id: content.id };
        if (hasItem) {
          if (null != content.nonce) {
            obj2 = { optimisticId: null };
            const _HermesInternal = HermesInternal;
            obj2.optimisticId = "" + closure_1_15 + content.nonce;
            let obj3 = obj2;
          }
          const merged = Object.assign(obj3);
          ({
            user_id: obj.userId,
            ts: obj.timestamp,
            in_reply_to: obj.inReplyTo,
            attachments: obj.attachments,
          } = content);
          tmp10(obj);
        }
        obj3 = {};
      })(projectId, type);
    } else if ("step" === type) {
      (function handleStep(kind, projectId, turnReleaseSupported) {
        projectId = projectId.projectId;
        if ("error" === kind.kind) {
          const result = require("conjurePublishConnection").failPendingSafetyRecheck(projectId);
          obj = require("conjurePublishConnection");
        }
        if ("turn_result" === kind.kind) {
          const result1 = require("ConjureAnalytics").trackConjureTurnResulted(projectId, kind);
          if ("deployed" === kind.result) {
            const obj3 = {
              type: "CONJURE_CHAT_TURN_PATCH",
              projectId,
              turnId: kind.turn_id,
              patch: { kind: "plan_implemented" },
            };
            DispatcherDefault.dispatch(obj3);
          }
          const obj4 = require("ConjureAnalytics");
          const obj6 = {
            type: "CONJURE_CHAT_TURN_FINISHED",
            projectId,
            turnId: null,
            summary: null,
            discardSetupRequest: null,
            awaitsRelease: null,
          };
          ({ turn_id: obj8.turnId, summary: obj8.summary } = kind);
          let tmp17 = "cancelled" === kind.result;
          if (!tmp17) {
            tmp17 = "error" === kind.result;
          }
          let tmp18 = turnReleaseSupported;
          obj6.discardSetupRequest = tmp17;
          if (turnReleaseSupported) {
            tmp18 = "cancelled" !== kind.result;
          }
          obj6.awaitsRelease = tmp18;
          DispatcherDefault.dispatch(obj6);
          if (tmp21) {
            const obj9 = { type: "CONJURE_CHAT_INTERRUPTED", projectId };
            DispatcherDefault.dispatch(obj9);
            const tmp16Result = DispatcherDefault;
          }
          tmp21 = set.delete(projectId) && "cancelled" === kind.result;
        } else if (null != closure_1_21[kind.kind]) {
          tmp5(kind, projectId);
        } else {
          if (obj2.isKnownStepKind(kind.kind)) {
            require("conjureChatConnection").appendTurnStep(projectId, kind);
            const tmp7Result = require("conjureChatConnection");
          }
          obj2 = require("conjureKnownStepKinds");
        }
      })(type, obj, pendingEvents.turnReleaseSupported);
      const turn_id = type.turn_id;
      let turnReleaseSupported = "turn_result" === type.kind;
      if (turnReleaseSupported) {
        turnReleaseSupported = "cancelled" !== type.result;
      }
      if (turnReleaseSupported) {
        turnReleaseSupported = null != turn_id;
      }
      if (turnReleaseSupported) {
        turnReleaseSupported = pendingEvents.turnReleaseSupported;
      }
      if (turnReleaseSupported) {
        const obj11 = { type: "CONJURE_CHAT_TURN_FINISHING", projectId, turnId: turn_id };
        DispatcherDefault.dispatch(obj11);
      }
      if (undefined !== pendingEvents.runningTurnId) {
        if (null != turn_id) {
          if ("retry" !== type.kind) {
            if ("turn_result" === type.kind) {
              const endedTurnIds2 = pendingEvents.endedTurnIds;
              endedTurnIds2.add(turn_id);
              if (turn_id === pendingEvents.runningTurnId) {
                setRunningTurn(projectId, pendingEvents, null);
              }
            } else {
              let hasItem = turn_id === pendingEvents.runningTurnId;
              if (!hasItem) {
                const endedTurnIds = pendingEvents.endedTurnIds;
                hasItem = endedTurnIds.has(turn_id);
              }
              if (!hasItem) {
                setRunningTurn(projectId, pendingEvents, turn_id);
              }
            }
          }
        }
      }
    } else {
      if (tmp6) {
        setRunningTurn(projectId, pendingEvents, null);
      }
      let log = obj[type.type];
      if (log == null) {
        log = obj.log;
      }
      if (log != null) {
        log(type, obj);
      }
      tmp6 = "turn_released" === type.type && type.turn_id === pendingEvents.runningTurnId;
    }
  }
}
function setRunningTurn(projectId, runningTurnId, active_turn_id) {
  if (active_turn_id !== runningTurnId.runningTurnId) {
    ConjurePlatformUtilsDefault.endPreviewFocus(projectId);
  }
  runningTurnId.runningTurnId = active_turn_id;
  DispatcherDefault.dispatch({ type: "CONJURE_CHAT_RUNNING_TURN_SET", projectId, turnId: active_turn_id });
  const obj3 = { type: "CONJURE_CHAT_RUNNING_TURN_SET", projectId, turnId: active_turn_id };
}
function handleSocketClosed(projectId, value) {
  _require = projectId;
  const heartbeat = value.heartbeat;
  heartbeat.stop();
  require("conjurePublishConnection").rejectPendingPublish(
    projectId,
    "Connection closed before your app finished adding or updating",
  );
  obj = require("conjurePublishConnection");
  const result = require("conjurePublishScheduleRequests").rejectPendingPublishSchedule(projectId);
  obj2 = require("conjurePublishScheduleRequests");
  const result1 = require("conjurePublishEvalConnection").rejectPendingPublishEval(projectId);
  const obj3 = require("conjurePublishEvalConnection");
  const result2 = require("conjurePublishConnection").rejectPendingPatchNotesDraft(
    projectId,
    "Connection closed before the draft arrived",
  );
  const obj4 = require("conjurePublishConnection");
  const result3 = require("conjurePublishConnection").failPendingSafetyRecheck(projectId);
  const obj5 = require("conjurePublishConnection");
  const result4 = require("conjurePreviewClaims").clearConjurePreviewClaims(projectId);
  if (value.disposed) {
    ConjurePlatformUtilsDefault.endPreviewFocus(projectId);
    const obj9 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "closed" };
    DispatcherDefault.dispatch(obj9);
  } else if (value.helloSeen) {
    value.reconnectPending = true;
    const obj11 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "connecting" };
    DispatcherDefault.dispatch(obj11);
    const backoff = value.backoff;
    backoff.fail(() => {
      connect(closure_0);
    });
  } else {
    failPendingSends(projectId, value, "Connection closed before the message was sent");
    ConjurePlatformUtilsDefault.endPreviewFocus(projectId);
    const obj14 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "closed" };
    DispatcherDefault.dispatch(obj14);
    value.pendingModelSettings = null;
  }
  const obj6 = require("conjurePreviewClaims");
}
let closure_27 = async function _openWithFreshTicket(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp7 === 3) {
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
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp5;
          closure_131_0 = closure_0;
          closure_131_1 = importDefault;
          closure_131_2 = undefined;
          closure_131_3 = undefined;
          let ticket;
          let baseUrl;
          closure_131_6 = undefined;
          const ws2 = importDefault.ws;
          ws2.close();
          if (importDefault.helloSeen) {
            require("ConjureWorkerTickets").forgetEarlyTicket(closure_0);
            const obj13 = require("ConjureWorkerTickets");
          }
          currentUser = currentUser.getCurrentUser();
          let id;
          if (currentUser != null) {
            id = currentUser.id;
          }
          c2 = id;
          if (id == null) {
            c2 = null;
          }
          closure_131_2 = c2;
          c6 = 1;
          c7 = 2;
          c8 = 1;
          const obj12 = { value: require("ConjureWorkerTickets").mintWorkerTicket(closure_0), done: false };
          return obj12;
        }
      } else {
        if (1 === tmp8) {
          c6 = 0;
          closure_131_7 = closure_5;
          if (closure_131_1.disposed) {
            c8 = 3;
            return { value: "JSON", done: null };
          } else {
            let status;
            if (closure_131_7 != null) {
              status = closure_131_7.status;
            }
            closure_131_6 = 403 === status;
            let tmp24 = null;
            if (closure_131_6) {
              tmp24 = closure_131_2;
            }
            closure_131_1.accessRefusedUserId = tmp24;
            const _Error = Error;
            let str = "ws open failed";
            if (closure_131_7 instanceof Error) {
              str = closure_131_7.message;
            }
            closure_132_19(closure_131_0, closure_131_1, str);
            closure_132_14(closure_131_0, "failed");
            if (closure_131_6) {
              const obj15 = { type: "CONJURE_PROJECT_ACCESS_REFUSED", projectId: closure_131_0 };
              closure_132_1(closure_132_2[21]).dispatch(obj15);
              const obj3 = closure_132_1(closure_132_2[21]);
            }
            closure_131_1.pendingModelSettings = null;
            closure_132_0(closure_132_2[32]).rejectPendingPublish(
              closure_131_0,
              "Connection failed before your app finished adding or updating",
            );
            const obj5 = closure_132_0(closure_132_2[32]);
            const result = closure_132_0(closure_132_2[34]).rejectPendingPublishSchedule(closure_131_0);
            const obj6 = closure_132_0(closure_132_2[34]);
            const result1 = closure_132_0(closure_132_2[33]).rejectPendingPublishEval(closure_131_0);
            const obj7 = closure_132_0(closure_132_2[33]);
            const result2 = closure_132_0(closure_132_2[33]).releasePublishEvalOnTicketRefused(
              closure_131_0,
              closure_131_7,
            );
            const obj8 = closure_132_0(closure_132_2[33]);
            const result3 = closure_132_0(closure_132_2[32]).rejectPendingPatchNotesDraft(
              closure_131_0,
              "Connection failed before the draft arrived",
            );
            const obj9 = closure_132_0(closure_132_2[32]);
            const result4 = closure_132_0(closure_132_2[32]).failPendingSafetyRecheck(closure_131_0);
            const obj10 = closure_132_0(closure_132_2[32]);
            const obj16 = {
              location: "connection",
              code: closure_132_0(closure_132_2[41]).ConjureErrorCodes.WS_OPEN_FAILED,
              message: null,
            };
            const _Error2 = Error;
            let str2 = "ws open failed";
            if (closure_131_7 instanceof Error) {
              str2 = closure_131_7.message;
            }
            obj16.message = str2;
            closure_132_0(closure_132_2[41]).trackConjureErrored(closure_131_0, obj16);
            c8 = 3;
            const obj11 = closure_132_0(closure_132_2[41]);
          }
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c8 = 3;
          const obj17 = { value, done: true };
          return obj17;
        } else {
          closure_131_3 = value;
          ticket = closure_131_3.ticket;
          baseUrl = closure_131_3.baseUrl;
          if (!closure_131_1.disposed) {
            const ws = closure_131_1.ws;
            obj = {
              url: baseUrl,
              ticket,
              builder: closure_131_1.builderAnnounced,
              onEvent(arg0) {
                const heartbeat = closure_1_1.heartbeat;
                heartbeat.received();
                closure_2_24(closure_1_0, closure_1_1, arg0);
              },
              onPong() {
                const heartbeat = closure_1_1.heartbeat;
                return heartbeat.pong();
              },
              onClose() {
                closure_2_26(closure_1_0, closure_1_1);
              },
              onError() {},
            };
            ws.open(obj);
            c6 = 0;
          }
        }
        c6 = 0;
        c8 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp91) {
      closure_5 = tmp91;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp91;
      } else {
        c7 = tmp;
      }
    }
  }
};
function connect(projectId) {
  _require = projectId;
  value = map.get(projectId);
  if (null == value) {
    const conjureWebSocket = new require("ConjureWebSocket").ConjureWebSocket();
    if (interval == null) {
      const _setInterval = setInterval;
      interval = setInterval(closeIdleConnections, c37);
    }
    obj2 = {
      lastUsedAt: null,
      ws: null,
      backoff: null,
      heartbeat: null,
      helloSeen: false,
      disposed: false,
      reconnectPending: false,
      pendingSends: null,
      pendingEvents: null,
      pendingModelSettings: null,
      debugOnDemand: false,
      endedTurnIds: null,
      accessRefusedUserId: null,
      builderAnnounced: false,
      builderClosedSupported: false,
      turnReleaseSupported: false,
      builderClosedSent: false,
    };
    const _Date = Date;
    obj2.lastUsedAt = Date.now();
    obj2.ws = conjureWebSocket;
    const tmp9 = new conjureWebSocket(559)(1000, 30000);
    obj2.backoff = tmp9;
    const conjureSocketHeartbeat = new tmp29(15728).ConjureSocketHeartbeat(
      () => conjureWebSocket.sendPing(),
      () => {
        value = map.get(closure_0);
        if (null != value) {
          const ws = value.ws;
          ws.close();
          handleSocketClosed(closure_0, value);
        }
      },
    );
    obj2.heartbeat = conjureSocketHeartbeat;
    obj2.pendingSends = [];
    obj2.pendingEvents = [];
    const _Set = Set;
    set = new Set();
    obj2.endedTurnIds = set;
    const result = map.set(projectId, obj2);
    require("conjureProjectSockets").setConjureSocket(projectId, obj2.ws);
    const tmp29Result = require("conjureProjectSockets");
    require("conjureWakeSignals").listenForConjureWake(handleWake);
    value = obj2;
    const tmp29Result2 = require("conjureWakeSignals");
  }
  value.pendingEvents = [];
  value.helloSeen = false;
  value.builderAnnounced = map5.has(projectId);
  set1.delete(projectId);
  value.debugOnDemand = false;
  value.builderClosedSupported = false;
  value.turnReleaseSupported = false;
  value.builderClosedSent = false;
  const endedTurnIds = value.endedTurnIds;
  endedTurnIds.clear();
  value.disposed = false;
  value.reconnectPending = false;
  const heartbeat = value.heartbeat;
  heartbeat.stop();
  const result1 = require("conjurePreviewConnection").markPreviewSurfaceOrderUnsent(projectId);
  const obj5 = require("conjurePreviewConnection");
  conjureWebSocket(572).dispatch({ type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "connecting" });
  (function openWithFreshTicket() {
    const self = this;
    const apply = closure_1_27.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })(projectId, value);
  const obj3 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "connecting" };
  const obj6 = conjureWebSocket(572);
}
function handleWake() {
  const arr = Array.from(map.entries());
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    [tmp6, tmp7] = tmp5;
    if (tmp7.reconnectPending) {
      let backoff = tmp7.backoff;
      let succeedResult = backoff.succeed();
      let tmp14 = connect(tmp6);
    } else {
      let heartbeat = tmp7.heartbeat;
      let expediteResult = heartbeat.expedite();
    }
    continue;
  }
  tmp2 = Array.from(map.entries())[Symbol.iterator]();
}
function requestDebugBacklog(arg0, debugOnDemand) {
  if (debugOnDemand.debugOnDemand) {
    const ws = debugOnDemand.ws;
    ws.sendDebugSubscribe();
  }
}
function teardown(projectId) {
  value = map.get(projectId);
  let flag = null != value;
  if (flag) {
    value.disposed = true;
    const backoff = value.backoff;
    backoff.cancel();
    const heartbeat = value.heartbeat;
    heartbeat.stop();
    conjurePublishConnection.rejectPendingPublish(
      projectId,
      "Connection closed before your app finished adding or updating",
    );
    const result = conjurePublishScheduleRequests.rejectPendingPublishSchedule(projectId);
    const result1 = conjurePublishEvalConnection.rejectPendingPublishEval(projectId);
    const result2 = conjurePublishConnection.rejectPendingPatchNotesDraft(
      projectId,
      "Connection closed before the draft arrived",
    );
    const result3 = conjurePublishConnection.failPendingSafetyRecheck(projectId);
    const ws = value.ws;
    ws.close();
    map.delete(projectId);
    conjureProjectSockets.deleteConjureSocket(projectId);
    const result4 = conjurePreviewConnection.markPreviewSurfaceOrderUnsent(projectId);
    map4.delete(projectId);
    const result5 = ConjurePlatformUtilsDefault.releasePreviewControl(projectId);
    const result6 = conjurePreviewClaims.clearConjurePreviewClaims(projectId);
    set1.delete(projectId);
    ConjurePlatformUtilsDefault.endPreviewFocus(projectId);
    const obj13 = { type: "CONJURE_CHAT_CONN_STATE", projectId, connState: "closed" };
    DispatcherDefault.dispatch(obj13);
    flag = true;
  }
  return flag;
}
function isRefused(accessRefusedUserId, id) {
  accessRefusedUserId = undefined;
  if (accessRefusedUserId != null) {
    accessRefusedUserId = accessRefusedUserId.accessRefusedUserId;
  }
  let tmp2 = null != accessRefusedUserId;
  if (tmp2) {
    tmp2 = accessRefusedUserId.accessRefusedUserId === id;
  }
  return tmp2;
}
function ensureConnection(id) {
  value = map.get(id);
  if (null != value) {
    const _Date = Date;
    value.lastUsedAt = Date.now();
    const value2 = map1.get(id);
    let reconnectPending = "closed" !== value2;
    if (reconnectPending) {
      reconnectPending = "failed" !== value2;
    }
    if (!reconnectPending) {
      reconnectPending = value.reconnectPending;
    }
    if (!reconnectPending) {
      const currentUser = UserStore.getCurrentUser();
      id = undefined;
      if (currentUser != null) {
        id = currentUser.id;
      }
      let accessRefusedUserId;
      if (value != null) {
        accessRefusedUserId = value.accessRefusedUserId;
      }
      reconnectPending = null != accessRefusedUserId && value.accessRefusedUserId === id;
      const tmp11 = null != accessRefusedUserId && value.accessRefusedUserId === id;
    }
    if (!reconnectPending) {
      connect(id);
    }
  } else {
    connect(id);
  }
}
function announceBuilder(value) {
  if (!value.builderAnnounced) {
    value.builderAnnounced = true;
    value.builderClosedSent = false;
    try {
      const ws = value.ws;
      ws.sendBuilderOpened();
    } catch (err) {}
  }
}
function announceBuilderClosed(value) {
  if (value.builderAnnounced) {
    if (value.builderClosedSupported) {
      value.builderAnnounced = false;
      value.builderClosedSent = true;
      try {
        const ws = value.ws;
        ws.sendBuilderClosed();
      } catch (err) {}
    }
  }
}
function closeIdleConnections() {
  const timestamp = Date.now();
  const arr = Array.from(map);
  while (tmp3 !== undefined) {
    [first, tmp9] = tmp4;
    let tmp8 = first;
    if (!map5.has(first)) {
      if (null == tmp9.runningTurnId) {
        if (tmp9.pendingSends.length <= 0) {
          obj = conjurePublishConnection;
          if (!obj.isPublishPending(tmp8)) {
            if (!ConjureChatStore.isThinking(tmp8)) {
              if (timestamp - tmp9.lastUsedAt >= c36) {
                let tmp24 = teardown(tmp8);
              }
            }
            continue;
          }
        }
      }
    }
    tmp9.lastUsedAt = timestamp;
  }
  let tmp26 = 0 === map.size;
  if (tmp26) {
    tmp26 = null != c38;
  }
  if (tmp26) {
    const _clearInterval = clearInterval;
    clearInterval(c38);
    c38 = null;
  }
  tmp3 = Array.from(map)[Symbol.iterator]();
}
function closeAllConnections() {
  const arr = Array.from(map.keys());
  while (tmp2 !== undefined) {
    let tmp5 = teardown(tmp3);
    continue;
  }
  map2.clear();
  tmp2 = Array.from(map.keys())[Symbol.iterator]();
  conjureMediaTickets.clearMediaTickets();
}
const getOlderHistoryCursor = fn(7981).getOlderHistoryCursor;
const ConjureBrowserSessionsStore = fn(8056);
const ConjureActiveUsersStore = fn(8057);
const ConjureDebugLogStore = fn(8058);
const ConjureLiveReloadStore = fn(8060);
const ConjureManagedCopyStore = fn(8061);
const ConjureModelSettingsStore = fn(8062);
const ConjureOverlayBackgroundStore = fn(8063);
const ConjurePreviewSurfaceOrderStore = fn(8008);
const ConjureLastPublishStatusStore = fn(8064);
const ConjurePublishStatusStore = fn(8005);
const ConjureRemixStore = fn(8065);
const ConjureSettingsStore = fn(8066);
const ConjureSpendLimitStore = fn(8067);
const ConjureVoiceChannelPinStore = fn(8068);
const map = new Map();
const map1 = new Map();
let set = new Set();
const set1 = new Set();
let c15 = "optimistic:";
const map2 = new Map();
let obj = {};
let merged = Object.assign(fn(15717).activeUsersFrameHandlers);
let merged1 = Object.assign(fn(15718).browserSessionsFrameHandlers);
let merged2 = Object.assign(fn(11154).chatFrameHandlers);
let merged3 = Object.assign(fn(15719).debugFrameHandlers);
const merged4 = Object.assign(fn(11081).hostAccessFrameHandlers);
const merged5 = Object.assign(fn(11077).liveReloadFrameHandlers);
const merged6 = Object.assign(fn(11176).managedCopyFrameHandlers);
const merged7 = Object.assign(fn(11333).modelSettingsFrameHandlers);
const merged8 = Object.assign(fn(11152).previewFrameHandlers);
const merged9 = Object.assign(fn(15722).previewPresenceFrameHandlers);
const merged10 = Object.assign(fn(11054).publishFrameHandlers);
const merged11 = Object.assign(fn(11097).publishEvalFrameHandlers);
const merged12 = Object.assign(fn(11318).publishScheduleFrameHandlers);
const merged13 = Object.assign(fn(11023).remixFrameHandlers);
const merged14 = Object.assign(fn(11194).settingsFrameHandlers);
let obj2 = {};
const merged15 = Object.assign(fn(15723).appBuildRequestStepHandlers);
const merged16 = Object.assign(fn(11154).chatStepHandlers);
const merged17 = Object.assign(fn(15719).debugStepHandlers);
const merged18 = Object.assign(fn(11152).previewStepHandlers);
const merged19 = Object.assign(fn(15724).projectStepHandlers);
const merged20 = Object.assign(fn(11054).publishStepHandlers);
const merged21 = Object.assign(fn(15725).usageStepHandlers);
const set2 = new Set([
  "hello",
  "preview_bot_ready",
  "history",
  "capture_preview",
  "control_preview",
  "control_claim",
  "control_abort",
  "capture_claim",
  "preview_operation",
  "request_upstream_ticket",
  "host_approvals",
  "active_users",
  "preview_activities",
]);
const set3 = new Set(["smart_context", "context_switch", "preview_add_bot_prompt"]);
const map3 = new Map();
const map4 = new Map();
let c36 = 600000;
let c37 = 60000;
let c38 = null;
const map5 = new Map();
const Store = initializeDefault.Store;
class ConjureConnectionStore extends Store {}
const prototype = ConjureConnectionStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(ConjureChatStore, ConjureDebugStore, ConjureProjectStore, UserStore);
};
prototype["getConnState"] = function getConnState(projectId) {
  let str = map1.get(projectId);
  if (str == null) {
    str = "connecting";
  }
  return str;
};
prototype["isPreviewBotReady"] = function isPreviewBotReady(arg0) {
  return set1.has(arg0);
};
prototype["isAccessRefused"] = function isAccessRefused(arg0, id) {
  value = map.get(arg0);
  let accessRefusedUserId;
  if (value != null) {
    accessRefusedUserId = value.accessRefusedUserId;
  }
  let tmp3 = null != accessRefusedUserId;
  if (tmp3) {
    tmp3 = value.accessRefusedUserId === id;
  }
  return tmp3;
};
const conjureConnectionStore = new ConjureConnectionStore(DispatcherDefault, {
  APP_STATE_UPDATE: function handleAppStateUpdate(state) {
    if ("active" === state.state) {
      handleWake();
    }
    return false;
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(arg0) {
    ({ projectId, connState } = arg0);
    if (map1.get(projectId) === connState) {
      return false;
    } else {
      const result = map1.set(projectId, connState);
      let tmp2 = "closed" !== connState;
      if (tmp2) {
        tmp2 = "failed" !== connState;
      }
      if (!tmp2) {
        set.delete(projectId);
      }
    }
  },
  CONJURE_PREVIEW_BOT_READY: function handlePreviewBotReady(projectId) {
    projectId = projectId.projectId;
    if (set1.has(projectId)) {
      return false;
    } else {
      set1.add(projectId);
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    if (!teardown(projectId.projectId)) {
      return false;
    }
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess(projects) {
    projects = projects.projects;
    const currentUser = UserStore.getCurrentUser();
    if (currentUser != null) {
      const id = currentUser.id;
    }
    let flag = false;
    set = new Set(projects.map((id) => id.id));
    const arr = Array.from(map.entries());
    while (tmp3 !== undefined) {
      let tmp6 = _slicedToArray(tmp4, 2);
      let first = tmp6[0];
      let tmp8 = first;
      let project = ConjureProjectStore.getProject(first);
      if (isRefused(tmp6[1], id)) {
        let hasItem = null != project;
        if (hasItem) {
          hasItem = project.owner_user_id !== id;
        }
        if (hasItem) {
          hasItem = set.has(tmp8);
        }
        let tmp13 = hasItem;
      } else {
        tmp13 = null == project;
      }
      if (tmp13) {
        tmp13 = teardown(tmp8);
      }
      if (tmp13) {
        flag = true;
      }
      continue;
    }
    return flag ? undefined : false;
  },
  LOGOUT: function handleLogout() {
    conjureMediaTickets.clearMediaTickets();
    const result = conjurePreviewConnection.clearPendingPreviewSurfaceOrders();
    if (0 === map.size) {
      return false;
    } else {
      closeAllConnections();
    }
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/connection/ConjureConnectionStore.tsx");

export default conjureConnectionStore;
export function optimisticMessageId(arg0) {
  return "" + c15 + arg0;
}
export function isOptimisticMessageId(str) {
  return str.startsWith(c15);
}
export function subscribeDebugBacklog(arg0) {
  closure_0 = arg0;
  let num = map3.get(arg0);
  if (num == null) {
    num = 0;
  }
  let result = map3.set(arg0, num + 1);
  value = map.get(arg0);
  let tmp3 = 0 === num && null != value;
  if (tmp3) {
    tmp3 = "open" === map1.get(arg0);
  }
  if (tmp3) {
    if (value.debugOnDemand) {
      const ws = value.ws;
      ws.sendDebugSubscribe();
    }
  }
  return () => {
    let num = map3.get(closure_0);
    if (num == null) {
      num = 1;
    }
    const diff = num - 1;
    if (0 < diff) {
      const result = map3.set(closure_0, diff);
    } else {
      map3.delete(closure_0);
    }
  };
}
export { ensureConnection };
export function sendUserMessage(projectId, trimmed, arg2) {
  obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  ({ copy, clarificationAnswers, inReplyTo, nonce, startedAt, remix, queueBehindTurn, optimisticNonce } = obj);
  trimmed = trimmed.trim();
  let tmp8;
  if (null != arg2) {
    if (arg2.length > 0) {
      tmp8 = arg2;
    }
  }
  if ("" === trimmed) {
    if (null == tmp8) {
      if (true !== copy) {
        return false;
      }
    }
  }
  const result = conjureLinkEmbeds.readyConjureLinkEmbeds(trimmed);
  const obj3 = { content: trimmed, nonce: null, attachments: null, remix: null, copy: null, queueBehindTurn: null };
  let nonce1 = nonce;
  if (nonce == null) {
    nonce1 = optimisticNonce;
  }
  if (nonce1 == null) {
    nonce1 = createNonce.createNonce();
    const tmp9Result = createNonce;
  }
  obj3.nonce = nonce1;
  obj3.attachments = tmp8;
  obj3.remix = remix;
  obj3.copy = copy;
  obj3.queueBehindTurn = queueBehindTurn;
  if (null != clarificationAnswers) {
    const obj4 = { clarificationAnswers };
    let obj5 = obj4;
  } else {
    obj5 = {};
  }
  const merged = Object.assign(obj5);
  if (null != result) {
    const obj6 = { linkEmbeds: result };
    let obj7 = obj6;
  } else {
    obj7 = {};
  }
  const merged1 = Object.assign(obj7);
  if (null != inReplyTo) {
    const obj8 = { inReplyTo };
    let obj9 = obj8;
  } else {
    obj9 = {};
  }
  const merged2 = Object.assign(obj9);
  if (null != startedAt) {
    const obj10 = { startedAt };
    let obj11 = obj10;
  } else {
    obj11 = {};
  }
  const merged3 = Object.assign(obj11);
  value = map.get(projectId);
  if (null != value) {
    if (null == nonce) {
      appendLocalUserMessage(projectId, obj3);
    }
    obj3.appended = true;
    const pendingSends = value.pendingSends;
    pendingSends.push(obj3);
    return true;
  }
  appendLocalUserMessage(projectId, obj3);
  try {
    if (null == value) {
      const _Error = Error;
      const error = new Error("Not connected");
      throw error;
    } else {
      const ws = value.ws;
      ({ content, nonce: nonce2, attachments } = obj3);
      let mapped;
      if (attachments != null) {
        mapped = attachments.map((id) => id.id);
      }
      const obj12 = {
        remix: null,
        copy: null,
        queueBehindTurn: null,
        clarificationAnswers: null,
        linkEmbeds: null,
        inReplyTo: null,
      };
      ({
        remix: obj13.remix,
        copy: obj13.copy,
        queueBehindTurn: obj13.queueBehindTurn,
        clarificationAnswers: obj13.clarificationAnswers,
        linkEmbeds: obj13.linkEmbeds,
        inReplyTo: obj13.inReplyTo,
      } = obj3);
      ws.sendUserMessage(content, nonce2, mapped, obj12);
      return true;
    }
  } catch (tmp32) {
    const _Error2 = Error;
    let str3 = "send failed";
    if (tmp32 instanceof Error) {
      str3 = tmp32.message;
    }
    if (tmp == tmp3) {
      tmp5(tmp4[22]).sendFailedStep(tmp2, str3);
      const tmp5Result = tmp5(tmp4[22]);
    }
    return false;
  }
}
export function showUserMessage(projectId, str, arg2, inReplyTo) {
  const nonce = createNonce.createNonce();
  obj2 = { content: str.trim(), nonce, inReplyTo, attachments: null };
  let tmp3;
  if (null != arg2) {
    if (arg2.length > 0) {
      tmp3 = arg2;
    }
  }
  obj2.attachments = tmp3;
  appendLocalUserMessage(projectId, obj2);
  return { nonce, messageKey: "" + c15 + nonce };
}
export function withdrawUserMessage(projectId, arg1) {
  map2.delete(arg1);
  obj = DispatcherDefault;
  obj.dispatch({ type: "CONJURE_CHAT_MESSAGE_CANCELLED", projectId, id: "" + c15 + arg1, withdrawn: true });
}
export function interruptTurn(projectId) {
  value = map.get(projectId);
  try {
    if (null == value) {
      const _Error = Error;
      const error = new Error("Not connected");
      throw error;
    } else {
      const ws = value.ws;
      ws.sendInterrupt();
      if (ConjureChatStore.isThinking(projectId)) {
        set.add(projectId);
        obj2 = { type: "CONJURE_CHAT_STOP_REQUESTED", projectId };
        DispatcherDefault.dispatch(obj2);
      }
    }
  } catch (err) {}
}
export function stageModelSettings(arg0, pendingModelSettings) {
  value = map.get(arg0);
  if (null != value) {
    value.pendingModelSettings = pendingModelSettings;
  }
}
export function loadOlderHistory(arg0) {
  const tmp = getOlderHistoryCursor(arg0);
  if (null == tmp) {
    return false;
  } else if (map4.get(arg0) === tmp) {
    return true;
  } else {
    value = map.get(arg0);
    let flag = null != value;
    if (flag) {
      flag = "open" === map1.get(arg0);
    }
    if (flag) {
      const result = map4.set(arg0, tmp);
      const ws = value.ws;
      ws.sendLoadHistory(tmp);
      flag = true;
    }
    return flag;
  }
}
export function resetHistoryPaging(arg0) {
  map4.delete(arg0);
}
export function openConjureBuilder(id) {
  closure_0 = id;
  let num = map5.get(id);
  if (num == null) {
    num = 0;
  }
  let result = map5.set(id, num + 1);
  ensureConnection(id);
  value = map.get(id);
  let helloSeen;
  if (value != null) {
    helloSeen = value.helloSeen;
  }
  if (true === helloSeen) {
    announceBuilder(value);
  }
  return () => {
    value = map.get(closure_0);
    let num = map5.get(closure_0);
    if (num == null) {
      num = 1;
    }
    const diff = num - 1;
    if (0 < diff) {
      const result = map5.set(closure_0, diff);
    } else {
      map5.delete(closure_0);
      let deleteResult1 = null == value || value.builderClosedSupported;
      if (deleteResult1) {
        deleteResult1 = set1.delete(closure_0);
      }
      if (deleteResult1) {
        conjureConnectionStore.emitChange();
      }
    }
    if (null != value) {
      const _Date = Date;
      value.lastUsedAt = Date.now();
      if (diff <= 0) {
        announceBuilderClosed(value);
      }
    }
  };
}
export function closeConnection(arg0) {
  teardown(arg0);
}
export { closeAllConnections };
