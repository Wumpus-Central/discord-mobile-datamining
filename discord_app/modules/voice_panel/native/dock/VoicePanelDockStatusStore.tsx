// discord_app/modules/voice_panel/native/dock/VoicePanelDockStatusStore.tsx
import _mod5159 from "../../../../../_runtime/metro/05159__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function endMoment() {
  c5 = null;
  state = closure_8.getState();
  ({ moment, speakerUserId } = state);
  closure_9.cancel();
  if (null != moment) {
    if (closure_6.includes(moment.userId)) {
      closure_9(moment.userId);
    }
    if (null != c7) {
      closure_9(c7);
    }
    closure_8.setState({ moment: null });
  }
  if (null != speakerUserId) {
    if (closure_6.includes(speakerUserId)) {
      closure_9(speakerUserId);
    }
  }
  closure_9(c7);
}
const selfjoined = { joined: 3000, "self-joined": 3000, left: 1500, streaming: 3000 };
let c4 = null;
let c5 = null;
let closure_6 = [];
let c7 = null;
const identity = fn(1260);
let closure_8 = identity.createWithEqualityFn(() => {
  const obj = {
    channelId: null,
    moment: null,
    speakerUserId: null,
    hasStreamers: false,
    playingSoundboardSounds: new Map(),
  };
  return obj;
});
let apply = fn(12);
let closure_9 = apply.throttle((speakerUserId) => {
  let hasItem = null == speakerUserId;
  if (!hasItem) {
    hasItem = closure_6.includes(speakerUserId);
  }
  if (hasItem) {
    const obj = { speakerUserId };
    closure_8.setState(obj);
  }
}, 1500);
apply = fn(12);
let closure_10 = apply.debounce(() => {
  closure_9.cancel();
  closure_8.setState({ speakerUserId: null });
}, 1500);
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockStatusStore.tsx");

export function queueSelfJoinMoment(arg0) {
  c4 = arg0;
}
export function showSelfJoinMoment(arg0, userId) {
  if (c4 === arg0) {
    c4 = null;
    if (closure_8.getState().channelId === arg0) {
      if (null != UserStore.getUser(userId)) {
        const moment = closure_8.getState().moment;
        let kind;
        if (moment != null) {
          kind = moment.kind;
        }
        if (!tmp2) {
          const obj = { moment: null };
          const obj2 = { userId, kind: "self-joined" };
          obj.moment = obj2;
          closure_8.setState(obj);
          if (null != timeout) {
            const _clearTimeout = clearTimeout;
            clearTimeout(timeout);
            timeout = null;
          }
          const _setTimeout = setTimeout;
          timeout = setTimeout(endMoment, selfjoined["self-joined"]);
        }
        tmp2 = kind === "self-joined" && moment.userId === userId;
      }
    }
  }
}
export function useDockSubject(arg0) {
  closure_0 = arg0;
  return closure_8((channelId) => {
    if (channelId.channelId !== closure_0) {
      return null;
    } else if (null != channelId.moment) {
      let moment = channelId.moment;
    } else {
      moment = null;
      if (null != channelId.speakerUserId) {
        const obj = { kind: "speaker", userId: channelId.speakerUserId };
        moment = obj;
      }
    }
  }, _mod5159.shallow);
}
export function useDockHasStreamers(arg0) {
  closure_0 = arg0;
  return closure_8((channelId) => channelId.channelId === closure_0 && channelId.hasStreamers);
}
export function useDockUserPlayingSoundboardId(arg0, arg1) {
  closure_0 = arg0;
  closure_1 = arg1;
  return closure_8((channelId) => {
    let tmp = null;
    if (channelId.channelId === closure_0) {
      const playingSoundboardSounds = channelId.playingSoundboardSounds;
      value = playingSoundboardSounds.get(closure_1);
      if (value == null) {
        value = null;
      }
      tmp = value;
    }
    return tmp;
  });
}
export function setDockHasStreamers(arg0, hasStreamers) {
  if (closure_8.getState().channelId === arg0) {
    const obj2 = { hasStreamers };
    closure_8.setState(obj2);
  }
}
export function setDockActiveSpeakers(arg0, arr, playingSoundboardSounds) {
  if (closure_8.getState().channelId === arg0) {
    closure_6 = arr;
    const obj2 = { playingSoundboardSounds };
    closure_8.setState(obj2);
    let atResult = arr.at(-1);
    if (atResult == null) {
      atResult = null;
    }
    if (atResult !== c7) {
      c7 = atResult;
      if (null == atResult) {
        closure_9.cancel();
        closure_10();
      } else {
        closure_10.cancel();
        closure_9(atResult);
      }
    }
  }
}
export function showVoiceMoment(arg0, userId, kind) {
  if (closure_8.getState().channelId === arg0) {
    if (null != UserStore.getUser(userId)) {
      const moment = closure_8.getState().moment;
      kind = undefined;
      if (moment != null) {
        kind = moment.kind;
      }
      if (!tmp3) {
        const obj2 = { moment: null };
        const obj3 = { userId, kind };
        obj2.moment = obj3;
        closure_8.setState(obj2);
        if (null != timeout) {
          const _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          timeout = null;
        }
        const _setTimeout = setTimeout;
        timeout = setTimeout(endMoment, selfjoined[kind]);
      }
      tmp3 = kind === kind && moment.userId === userId;
    }
  }
}
export function initDockStatus(channelId) {
  if (null != c5) {
    const _clearTimeout = clearTimeout;
    clearTimeout(c5);
    c5 = null;
  }
  closure_9.cancel();
  closure_10.cancel();
  closure_6 = [];
  c7 = null;
  const obj = { channelId, moment: null, speakerUserId: null, hasStreamers: false, playingSoundboardSounds: new Map() };
  closure_8.setState(obj);
}
export function releaseDockStatus(arg0) {
  if (closure_8.getState().channelId === arg0) {
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    closure_9.cancel();
    closure_10.cancel();
    closure_6 = [];
    c7 = null;
    const obj2 = {
      channelId: null,
      moment: null,
      speakerUserId: null,
      hasStreamers: false,
      playingSoundboardSounds: null,
    };
    const _Map = Map;
    const map = new Map();
    obj2.playingSoundboardSounds = map;
    closure_8.setState(obj2);
  }
}
