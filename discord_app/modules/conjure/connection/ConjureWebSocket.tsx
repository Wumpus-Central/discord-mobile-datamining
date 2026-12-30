// discord_app/modules/conjure/connection/ConjureWebSocket.tsx
import shared from "../../../design/shared.tsx";
import ConjureAnalytics from "../shared/ConjureAnalytics.tsx";
import ThemeStore from "../../user_settings/ThemeStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/connection/ConjureWebSocket.tsx");
class ConjureWebSocket {
  constructor() {
    return Object.assign({ socket: null, supportsPublishOptions: false });
  }
}
const prototype = ConjureWebSocket.prototype;
prototype["open"] = function open(ticket) {
  const self = this;
  ({ url, builder } = ticket);
  if (builder === undefined) {
    builder = false;
  }
  ({ onEvent: dependencyMap, onPong: ThemeStore, onClose: closure_3, onError: closure_4 } = ticket);
  let webSocket;
  self.close();
  const obj = { ticket: ticket.ticket, debug: "on_demand", builder: null };
  let str2 = "0";
  const replaced = url.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:");
  if (builder) {
    str2 = "1";
  }
  obj.builder = str2;
  const uRLSearchParams = new URLSearchParams(obj);
  webSocket = new WebSocket("" + replaced + "/agent/ws?" + uRLSearchParams);
  self.socket = webSocket;
  const listener = webSocket.addEventListener("message", (event) => {
    if (self.socket === webSocket) {
      if ("pong" !== event.data) {
        try {
          const _JSON = JSON;
          const parsed = JSON.parse(event.data);
          if ("hello" === parsed.type) {
            tmp2.supportsPublishOptions = true === parsed.publish_options;
          }
          dependencyMap(parsed);
        } catch (err) {
          return tmp;
        }
      } else if (ThemeStore != null) {
        ThemeStore();
      }
    }
  });
  const listener1 = webSocket.addEventListener("error", (event) => {
    if (self.socket === webSocket) {
      if (closure_1_4 != null) {
        tmp(event);
      }
    }
  });
  const listener2 = webSocket.addEventListener("close", () => {
    if (self.socket === webSocket) {
      if (closure_1_3 != null) {
        tmp();
      }
    }
  });
};
prototype["sendPublishScheduleMessage"] = function sendPublishScheduleMessage(map) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify(map));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendPublishEval"] = function sendPublishEval(arg0) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify(arg0));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendUserMessage"] = function sendUserMessage(content, nonce, attachment_ids) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const obj2 = {
        type: "user_message",
        content,
        nonce,
        attachment_ids,
        remix: tmp,
        copy: tmp2,
        queue_behind_turn: tmp3,
        clarification_answers: tmp4,
        link_embeds: tmp5,
        in_reply_to: tmp6,
        theme: null,
      };
      let str = "light";
      if (obj3.isThemeDark(ThemeStore.theme)) {
        str = "dark";
      }
      obj2.theme = str;
      socket.send(JSON.stringify(obj2));
      obj3 = shared;
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendUpstreamTicketAck"] = function sendUpstreamTicketAck(id, ticket, error) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "upstream_ticket_ack", id, ticket, error };
      socket.send(JSON.stringify(obj));
    }
  }
  error = new Error("WebSocket not open");
  throw error;
};
prototype["sendRetryRemix"] = function sendRetryRemix() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "retry_remix" }));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendInterrupt"] = function sendInterrupt() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "interrupt" }));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendQueuedMessageAction"] = function sendQueuedMessageAction(arg0, id) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: null, id: null };
      const _HermesInternal = HermesInternal;
      obj.type = "" + arg0 + "_queued_message";
      obj.id = id;
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendSafetyRecheck"] = function sendSafetyRecheck() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "request_safety_recheck" }));
    }
  }
  const error = new Error("Not connected");
  throw error;
};
prototype["sendPublishOptions"] = function sendPublishOptions(combined) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "publish_options", nonce: combined, app_name: true };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("Not connected");
  throw error;
};
prototype["sendCaptureCover"] = function sendCaptureCover(combined) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "capture_cover", nonce: combined };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("Not connected");
  throw error;
};
prototype["sendPublish"] = function sendPublish(destination_id, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const obj2 = { type: "publish", destination_id };
      const tmp = true === obj.appChannelsPrivate ? { app_channels_private: true } : {};
      const merged = Object.assign(tmp);
      if (null != obj.viewMounts) {
        const obj3 = { view_mounts: obj.viewMounts };
        let obj4 = obj3;
      } else {
        obj4 = {};
      }
      const merged1 = Object.assign(obj4);
      if (null != obj.removedAppChannelIds) {
        if (obj.removedAppChannelIds.length > 0) {
          const obj5 = { removed_app_channel_ids: obj.removedAppChannelIds };
          let obj8 = obj5;
        }
        const merged2 = Object.assign(obj8);
        obj2.app_channel_renames = obj.appChannelRenames;
        if (null != obj.externalAppName) {
          const obj6 = { external_app: obj.externalAppName };
          let obj7 = obj6;
        } else {
          obj7 = {};
        }
        const merged3 = Object.assign(obj7);
        socket.send(JSON.stringify(obj2));
      }
      obj8 = {};
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendPreparePublish"] = function sendPreparePublish() {
  const self = this;
  let tmp = null != this.socket;
  if (tmp) {
    const _WebSocket = WebSocket;
    tmp = self.socket.readyState === WebSocket.OPEN;
  }
  if (tmp) {
    const socket = self.socket;
    const _JSON = JSON;
    socket.send(JSON.stringify({ type: "prepare_publish" }));
  }
};
prototype["sendDraftPatchNotes"] = function sendDraftPatchNotes(combined) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "draft_patch_notes", nonce: combined };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendVoiceChannelPinOutcome"] = function sendVoiceChannelPinOutcome(status) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const obj = { type: "voice_channel_pin_outcome", status: status.status };
      if ("pinned" === status.status) {
        const obj2 = { channel_id: status.channelId };
        let obj3 = obj2;
      } else {
        obj3 = {};
      }
      const merged = Object.assign(obj3);
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendPatchNotesSent"] = function sendPatchNotesSent(sent, source_sha) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const obj2 = {
        type: "patch_notes_sent",
        published_revision: null,
        guild_id: null,
        channel_id: null,
        message_id: null,
      };
      ({
        publishedRevision: obj3.published_revision,
        guildId: obj3.guild_id,
        channelId: obj3.channel_id,
        messageId: obj3.message_id,
      } = sent);
      if (null != source_sha) {
        const obj5 = { source_sha };
        let obj = obj5;
      } else {
        obj = {};
      }
      const merged = Object.assign(obj);
      socket.send(JSON.stringify(obj2));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendLiveReload"] = function sendLiveReload(enabled) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "set_live_reload", enabled };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendOverlayBackgroundBlur"] = function sendOverlayBackgroundBlur(enabled) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "set_overlay_background_blur", enabled };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendPreviewSurfaceOrder"] = function sendPreviewSurfaceOrder(order) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "set_preview_surface_order", order };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendModelSettings"] = function sendModelSettings(settings) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "set_model_settings", settings };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendPing"] = function sendPing() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      try {
        const socket = self.socket;
        socket.send("ping");
      } catch (err) {}
    }
  }
};
prototype["sendLoadHistory"] = function sendLoadHistory(olderHistoryCursor) {
  const self = this;
  let tmp = null != this.socket;
  if (tmp) {
    const _WebSocket = WebSocket;
    tmp = self.socket.readyState === WebSocket.OPEN;
  }
  if (tmp) {
    const socket = self.socket;
    const _JSON = JSON;
    const obj = { type: "load_history", cursor: olderHistoryCursor };
    socket.send(JSON.stringify(obj));
  }
};
prototype["sendDebugSubscribe"] = function sendDebugSubscribe() {
  const self = this;
  let tmp = null != this.socket;
  if (tmp) {
    const _WebSocket = WebSocket;
    tmp = self.socket.readyState === WebSocket.OPEN;
  }
  if (tmp) {
    const socket = self.socket;
    const _JSON = JSON;
    socket.send(JSON.stringify({ type: "debug_subscribe" }));
  }
};
prototype["sendRefreshBrowserSessions"] = function sendRefreshBrowserSessions() {
  const self = this;
  let tmp = null != this.socket;
  if (tmp) {
    const _WebSocket = WebSocket;
    tmp = self.socket.readyState === WebSocket.OPEN;
  }
  if (tmp) {
    const socket = self.socket;
    const _JSON = JSON;
    socket.send(JSON.stringify({ type: "refresh_browser_sessions" }));
  }
};
prototype["sendDebugStatusRequest"] = function sendDebugStatusRequest() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "debug_status_request" }));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendForceCompaction"] = function sendForceCompaction() {
  if (flag === undefined) {
    flag = false;
  }
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const tmp2 = flag ? { settle_pending: true } : {};
      const obj = { type: "force_compaction" };
      const merged = Object.assign(tmp2);
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendDownstreamUpdates"] = function sendDownstreamUpdates(enabled) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "set_downstream_updates", enabled };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendCheckCopySync"] = function sendCheckCopySync() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "check_copy_sync" }));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendHostAccess"] = function sendHostAccess(arg0) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify(arg0));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendBuilderOpened"] = function sendBuilderOpened() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "builder_opened" }));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendBuilderClosed"] = function sendBuilderClosed() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "builder_closed" }));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendPreviewActivity"] = function sendPreviewActivity(activity) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      try {
        const socket = self.socket;
        const _JSON = JSON;
        const obj = { type: "preview_activity", activity };
        socket.send(JSON.stringify(obj));
        return true;
      } catch (err) {
        return false;
      }
    }
  }
  return false;
};
prototype["sendRestartSandbox"] = function sendRestartSandbox() {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      socket.send(JSON.stringify({ type: "restart_sandbox" }));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendDebugGitInfoRequest"] = function sendDebugGitInfoRequest(arg0) {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = false;
  }
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const tmp2 = flag ? { lite: true } : {};
      const obj = { type: "debug_git_info_request" };
      const merged = Object.assign(tmp2);
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendRestartAgent"] = function sendRestartAgent(clear_alarm) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const socket = self.socket;
      const _JSON = JSON;
      const obj = { type: "restart_agent", clear_alarm };
      socket.send(JSON.stringify(obj));
    }
  }
  const error = new Error("WebSocket not open");
  throw error;
};
prototype["sendCaptureAck"] = function sendCaptureAck(id, accepted, code, message) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      try {
        const socket = self.socket;
        const _JSON = JSON;
        const obj = { type: "capture_ack", id, status: accepted, code, message };
        socket.send(JSON.stringify(obj));
      } catch (err) {}
    }
  }
};
prototype["sendControlAck"] = function sendControlAck(id, failed, response, message) {
  const self = this;
  if (null != this.socket) {
    const _WebSocket = WebSocket;
    if (self.socket.readyState === WebSocket.OPEN) {
      const obj2 = { platform: ConjureAnalytics.clientPlatform(), build_number: "36121000000000" };
      try {
        const socket = self.socket;
        const _JSON = JSON;
        const obj = { type: "control_ack", id, status: failed, response, message };
        const merged = Object.assign(obj2);
        socket.send(JSON.stringify(obj));
      } catch (err) {}
    }
  }
};
prototype["close"] = function close() {
  this.supportsPublishOptions = false;
  const socket = this.socket;
  if (socket != null) {
    socket.close();
  }
  this.socket = null;
};

export { ConjureWebSocket };
