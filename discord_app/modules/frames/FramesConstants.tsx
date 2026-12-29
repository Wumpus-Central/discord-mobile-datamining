// discord_app/modules/frames/FramesConstants.tsx
import _modDef38 from "../../../_runtime/metro/00038__.js";
import Constants from "../../Constants.tsx";
import EmbeddedSurfaceType from "../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import size from "../../../_runtime/metro/00002__.js";

const ChannelTypes = Constants.ChannelTypes;
let obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN };
let obj3 = { MAIN: 0, [0]: "MAIN", INLINE: 1, [1]: "INLINE" };
const result = size.fileFinishedImporting("modules/frames/FramesConstants.tsx");

export const FrameLayoutModes = { FOCUSED: 0, [0]: "FOCUSED", PIP: 1, [1]: "PIP" };
export const MAIN_SURFACE = obj;
export const OVERLAY_SURFACE = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY };
export const FRAME_HOST_STATE_MAX_AGE_MS = 5000;
export const AUDIO_BACKGROUND_START_DELAY_MS = 1000;
export const AUDIO_BACKGROUND_SILENCE_GRACE_MS = 15000;
export const FrameIntent = obj3;
export function getFrameIntentForSurface(type) {
  type = type.type;
  if (EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN === type) {
    if (null == type.shareModalId) {
      let INLINE = obj3.MAIN;
    } else {
      INLINE = obj3.INLINE;
    }
    return INLINE;
  } else {
    if (EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO !== type) {
      if (EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL !== type) {
        if (EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL !== type) {
          if (EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY !== type) {
            if (EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL === type) {
              _modDef38(false, "A Frame cannot be launched at an INTERACTION_MODAL surface");
            }
          }
        }
      }
    }
    return obj3.INLINE;
  }
}
export function makeFrameId(application_id, type) {
  type = type.type;
  if (EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN === type) {
    const _HermesInternal9 = HermesInternal;
    const combined = "main:" + application_id;
    const shareModalId = type.shareModalId;
    let combined1 = combined;
    if (null != shareModalId) {
      const _HermesInternal10 = HermesInternal;
      combined1 = "" + combined + ":" + shareModalId;
    }
    return combined1;
  } else if (EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO === type) {
    const _HermesInternal7 = HermesInternal;
    const combined2 = "demo:" + application_id;
    const instanceKey3 = type.instanceKey;
    let combined3 = combined2;
    if (null != instanceKey3) {
      const _HermesInternal8 = HermesInternal;
      combined3 = "" + combined2 + ":" + instanceKey3;
    }
    return combined3;
  } else if (EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL === type) {
    const _HermesInternal5 = HermesInternal;
    const combined4 = "app-channel:" + application_id + ":" + type.channelId;
    let instanceKey2 = type.shareModalId;
    if (instanceKey2 == null) {
      instanceKey2 = type.instanceKey;
    }
    let combined5 = combined4;
    if (null != instanceKey2) {
      const _HermesInternal6 = HermesInternal;
      combined5 = "" + combined4 + ":" + instanceKey2;
    }
    return combined5;
  } else if (EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL === type) {
    const _HermesInternal3 = HermesInternal;
    const combined6 = "voice-channel:" + application_id + ":" + type.channelId;
    const instanceKey = type.instanceKey;
    let combined7 = combined6;
    if (null != instanceKey) {
      const _HermesInternal4 = HermesInternal;
      combined7 = "" + combined6 + ":" + instanceKey;
    }
    return combined7;
  } else if (EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY === type) {
    const _HermesInternal = HermesInternal;
    const combined8 = "overlay:" + application_id;
    const ticketChannelId = type.ticketChannelId;
    let combined9 = combined8;
    if (null != ticketChannelId) {
      const _HermesInternal2 = HermesInternal;
      combined9 = "" + combined8 + ":" + ticketChannelId;
    }
    return combined9;
  } else if (EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL === type) {
    _modDef38(false, "A Frame cannot be launched at an INTERACTION_MODAL surface");
  }
}
export function getFrameSurfaceForChannel(type) {
  type = type.type;
  if (ChannelTypes.GUILD_APP === type) {
    obj3 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: null, guildId: null };
    ({ id: obj2.channelId, guild_id: obj2.guildId } = type);
    return obj3;
  } else if (tmp.GUILD_VOICE === type) {
    const obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL, channelId: null, guildId: null };
    ({ id: obj.channelId, guild_id: obj.guildId } = type);
    return obj;
  } else {
    return null;
  }
}
export function isLaunched(conjureBuilderPreviewFrame) {
  state = undefined;
  if (conjureBuilderPreviewFrame != null) {
    state = conjureBuilderPreviewFrame.state;
  }
  return "launched" === state;
}
export function getFrameHostWindowKey(state) {
  state = undefined;
  if (state != null) {
    state = state.state;
  }
  if ("launched" === state) {
    let hostWindowKey = state.data.hostWindowKey;
  } else {
    hostWindowKey = state.hostWindowKey;
  }
  return hostWindowKey;
}
export function getFrameLaunchParams(state) {
  state = undefined;
  if (state != null) {
    state = state.state;
  }
  if ("launched" === state) {
    let launch = state.data.launch;
  } else {
    launch = state.launch;
  }
  return launch;
}
export function getFrameLaunchChannelId(surface) {
  let type;
  if (surface != null) {
    type = surface.surface.type;
  }
  let channelId;
  if (type === EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN) {
    channelId = surface.surface.channelId;
  }
  return channelId;
}
export function asLaunched(frame) {
  state = undefined;
  if (frame != null) {
    state = frame.state;
  }
  let tmp2 = null;
  if ("launched" === state) {
    tmp2 = frame;
  }
  return tmp2;
}
export function getPipOrientationLockStateForFrame(data) {
  data = undefined;
  if (data != null) {
    data = data.data;
  }
  let pipOrientationLock;
  if (data != null) {
    pipOrientationLock = data.pipOrientationLock;
  }
  if (pipOrientationLock == null) {
    let orientationLock;
    if (data != null) {
      orientationLock = data.orientationLock;
    }
    pipOrientationLock = orientationLock;
  }
  return pipOrientationLock;
}
