// discord_app/modules/voice_panel/native/utils/VoiceStateIconUtils.tsx
import discord_common_shallowEqualDefault from "../../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import util from "../../../../intl/index.native.tsx";
import useLocalSelfMuteDeaf from "../../../video_calls/useLocalSelfMuteDeaf.tsx";
import MediaEngineStore from "../../../../stores/MediaEngineStore.tsx";
import VoiceStateStore from "../../../../stores/VoiceStateStore.tsx";

const require = globalThis.__r;

require = fn;
function isStableVoiceStateEqual(arg0, arg1) {
  let tmp = arg0 === arg1;
  if (!tmp) {
    let tmp3 = null != arg0 && null != arg1;
    if (tmp3) {
      tmp3 = discord_common_shallowEqualDefault(arg0, arg1);
    }
    tmp = tmp3;
  }
  return tmp;
}
const MuteDeafenIconState = {
  DEAFENED_SERVER: 0,
  [0]: "DEAFENED_SERVER",
  DEAFENED: 1,
  [1]: "DEAFENED",
  MUTED_SERVER: 2,
  [2]: "MUTED_SERVER",
  MUTED_LOCAL: 3,
  [3]: "MUTED_LOCAL",
  MUTED: 4,
  [4]: "MUTED",
};
let obj2 = {
  VIDEO_DISABLED_LOCAL_AUTO: 0,
  [0]: "VIDEO_DISABLED_LOCAL_AUTO",
  VIDEO_DISABLED_LOCAL: 1,
  [1]: "VIDEO_DISABLED_LOCAL",
  VIDEO_ACTIVE: 2,
  [2]: "VIDEO_ACTIVE",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/utils/VoiceStateIconUtils.tsx");

export { MuteDeafenIconState };
export const VideoIconState = obj2;
export function getMuteDeafenIconAccessibilityLabel(muteDeafenIconState) {
  if (obj.DEAFENED_SERVER === muteDeafenIconState) {
    const intl5 = util.intl;
    return intl5.string(util.t.btxSdB);
  } else if (obj.DEAFENED === muteDeafenIconState) {
    const intl4 = util.intl;
    return intl4.string(util.t.NjmiOL);
  } else if (obj.MUTED_SERVER === muteDeafenIconState) {
    const intl3 = util.intl;
    return intl3.string(util.t.uLddbQ);
  } else if (obj.MUTED_LOCAL === muteDeafenIconState) {
    const intl2 = util.intl;
    return intl2.string(util.t.Q8Uzof);
  } else if (obj.MUTED === muteDeafenIconState) {
    const intl = util.intl;
    return intl.string(util.t.tjtv3P);
  }
}
export function getVideoIconAccessibilityLabel(videoIconState) {
  if (obj2.VIDEO_DISABLED_LOCAL_AUTO === videoIconState) {
    const intl3 = util.intl;
    return intl3.string(util.t.m2Hyj0);
  } else if (obj2.VIDEO_DISABLED_LOCAL === videoIconState) {
    const intl2 = util.intl;
    return intl2.string(util.t["PXMZ/+"]);
  } else if (obj2.VIDEO_ACTIVE === videoIconState) {
    const intl = util.intl;
    return intl.string(util.t.FlNoSV);
  }
}
export function useStableVoiceParticipant(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  items = [VoiceStateStore, MediaEngineStore];
  const items1 = [arg0, arg1];
  return require("initialize").useStateFromStores(
    items,
    () => {
      if (null != closure_0) {
        const voiceState = VoiceStateStore.getVoiceState(closure_1, tmp);
        const obj = useLocalSelfMuteDeaf;
        const result = obj.withLocalSelfMuteDeaf(voiceState, useLocalSelfMuteDeaf.getLocalSelfMuteDeaf());
        if (null != result) {
          const obj4 = { deaf: null, selfDeaf: null, mute: null, isLocalMute: null, selfMute: null };
          ({ deaf: obj3.deaf, selfDeaf: obj3.selfDeaf, mute: obj3.mute } = result);
          obj4.isLocalMute = MediaEngineStore.isLocalMute(result.userId);
          obj4.selfMute = result.selfMute;
          return obj4;
        }
      }
    },
    items1,
    isStableVoiceStateEqual,
  );
}
export function useMuteDeafenIconState(id, guildId) {
  _require = id;
  closure_1 = guildId;
  let obj = require("initialize");
  items = [VoiceStateStore, MediaEngineStore];
  const items1 = [id, guildId];
  const stateFromStores = obj.useStateFromStores(
    items,
    () => {
      if (null != closure_0) {
        const voiceState = VoiceStateStore.getVoiceState(closure_1, tmp);
        const obj = useLocalSelfMuteDeaf;
        const result = obj.withLocalSelfMuteDeaf(voiceState, useLocalSelfMuteDeaf.getLocalSelfMuteDeaf());
        if (null != result) {
          const obj4 = { deaf: null, selfDeaf: null, mute: null, isLocalMute: null, selfMute: null };
          ({ deaf: obj3.deaf, selfDeaf: obj3.selfDeaf, mute: obj3.mute } = result);
          obj4.isLocalMute = MediaEngineStore.isLocalMute(result.userId);
          obj4.selfMute = result.selfMute;
          return obj4;
        }
      }
    },
    items1,
    isStableVoiceStateEqual,
  );
  if (null == stateFromStores) {
    return null;
  } else if (stateFromStores.deaf) {
    let DEAFENED_SERVER = obj.DEAFENED_SERVER;
  } else if (stateFromStores.selfDeaf) {
    DEAFENED_SERVER = obj.DEAFENED;
  } else if (stateFromStores.mute) {
    DEAFENED_SERVER = obj.MUTED_SERVER;
  } else if (stateFromStores.isLocalMute) {
    DEAFENED_SERVER = obj.MUTED_LOCAL;
  } else {
    DEAFENED_SERVER = null;
    if (stateFromStores.selfMute) {
      DEAFENED_SERVER = obj.MUTED;
    }
  }
}
export function useStableVideoState(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  items = [MediaEngineStore, VoiceStateStore];
  const items1 = [arg1, arg0];
  return require("initialize").useStateFromStoresObject(
    items,
    () => {
      if (null != closure_0) {
        const voiceState = VoiceStateStore.getVoiceState(closure_1, closure_0);
      }
      if (null != closure_0) {
        if (null != voiceState) {
          obj2 = { selfVideo: voiceState.selfVideo, localVideoDisabledState: null };
          let tmp5 = null;
          if (MediaEngineStore.isLocalVideoDisabled(voiceState.userId)) {
            let str = "manual";
            if (MediaEngineStore.isLocalVideoAutoDisabled(voiceState.userId)) {
              str = "auto";
            }
            tmp5 = str;
          }
          obj2.localVideoDisabledState = tmp5;
          return obj2;
        }
      }
      return { selfVideo: false, localVideoDisabledState: null };
    },
    items1,
  );
}
export function useVideoIconState(id, guildId) {
  _require = id;
  closure_1 = guildId;
  items = [MediaEngineStore, VoiceStateStore];
  const items1 = [guildId, id];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items,
    () => {
      if (null != closure_0) {
        const voiceState = VoiceStateStore.getVoiceState(closure_1, closure_0);
      }
      if (null != closure_0) {
        if (null != voiceState) {
          obj2 = { selfVideo: voiceState.selfVideo, localVideoDisabledState: null };
          let tmp5 = null;
          if (MediaEngineStore.isLocalVideoDisabled(voiceState.userId)) {
            let str = "manual";
            if (MediaEngineStore.isLocalVideoAutoDisabled(voiceState.userId)) {
              str = "auto";
            }
            tmp5 = str;
          }
          obj2.localVideoDisabledState = tmp5;
          return obj2;
        }
      }
      return { selfVideo: false, localVideoDisabledState: null };
    },
    items1,
  );
  let tmp2 = null;
  if (null != stateFromStoresObject) {
    if (!stateFromStoresObject.selfVideo) {
      tmp2 = null;
    } else if ("auto" === stateFromStoresObject.localVideoDisabledState) {
      let VIDEO_ACTIVE = obj2.VIDEO_DISABLED_LOCAL_AUTO;
    } else if ("manual" === stateFromStoresObject.localVideoDisabledState) {
      VIDEO_ACTIVE = obj2.VIDEO_DISABLED_LOCAL;
    } else {
      VIDEO_ACTIVE = obj2.VIDEO_ACTIVE;
    }
  }
  return tmp2;
}
