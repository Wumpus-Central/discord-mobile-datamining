// discord_app/modules/conjure/preview/conjurePreviewSurface.tsx
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces.tsx";
import FramesStore from "../../frames/FramesStore.tsx";

require = fn;
const FramesConstants = fn(5580);
({ isLaunched: c3, makeFrameId: closure_4 } = FramesConstants);
let c5 = "0";
const CONJURE_PREVIEW_SURFACE = { type: fn(5581).EmbeddedSurfaceType.APP_CHANNEL, channelId: "0" };
let obj2 = { type: fn(5581).EmbeddedSurfaceType.OVERLAY, ticketChannelId: "0" };
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewSurface.tsx");

export const CONJURE_UNKNOWN_CHANNEL = "0";
export { CONJURE_PREVIEW_SURFACE };
export const CONJURE_PREVIEW_OVERLAY_SURFACE = obj2;
export function isConjurePreviewSurface(surface) {
  let tmp3 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  if (!tmp3) {
    tmp3 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL;
  }
  if (tmp3) {
    tmp3 = surface.channelId === c5;
  }
  return tmp3;
}
export function getConjurePreviewGuildId(project) {
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let guild_id;
  if ("guild" === install_scope) {
    guild_id = project.guild_id;
  }
  return guild_id;
}
export function getConjurePreviewSurface(conjurePreviewGuildId) {
  let APP_CHANNEL = frameSurface;
  if (frameSurface === undefined) {
    APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  }
  const obj = conjurePreviewFrameSurfaces;
  const result = obj.previewFrameLaunchType(APP_CHANNEL);
  if (result === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
    if (null == conjurePreviewGuildId) {
      if (null == customId) {
        obj2 = obj;
      }
      return obj2;
    }
  }
  obj2 = { type: result, channelId };
  let tmp5 = null != conjurePreviewGuildId;
  if (tmp5) {
    const obj3 = { guildId: conjurePreviewGuildId };
    tmp5 = obj3;
  }
  const merged = Object.assign(tmp5);
  let tmp7 = null != customId;
  if (tmp7) {
    const obj4 = { instanceKey: customId };
    tmp7 = obj4;
  }
  const merged1 = Object.assign(tmp7);
}
export function getConjurePreviewFrameCustomId(surface) {
  let instanceKey = null;
  if ("instanceKey" in surface.surface) {
    instanceKey = surface.surface.instanceKey;
  }
  if (instanceKey == null) {
    instanceKey = null;
  }
  return instanceKey;
}
export function getConjureBuilderPreviewFrames(prop) {
  closure_0 = prop;
  let allFrames = arg1;
  if (arg1 === undefined) {
    allFrames = FramesStore.getAllFrames();
  }
  return allFrames.filter((applicationId) => {
    let tmp = applicationId.applicationId === closure_0;
    if (tmp) {
      const surface = applicationId.surface;
      let tmp4 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
      if (!tmp4) {
        tmp4 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL;
      }
      if (tmp4) {
        tmp4 = surface.channelId === c5;
      }
      tmp = tmp4;
    }
    return tmp;
  });
}
export function setConjureBuilderPreviewShownFrame(arg0, frameSurface, id1) {
  let APP_CHANNEL = frameSurface;
  if (frameSurface === undefined) {
    APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  }
  const obj = conjurePreviewFrameSurfaces;
  const result = obj.previewFrameLaunchType(APP_CHANNEL);
  if (result === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
    if (null == id1) {
      obj2 = obj;
    }
    const result1 = map.set(arg0, React4(arg0, obj2));
  }
  obj2 = { type: result, channelId };
  const merged = Object.assign(false);
  let tmp8 = null != id1;
  if (tmp8) {
    const obj3 = { instanceKey: id1 };
    tmp8 = obj3;
  }
  const merged1 = Object.assign(tmp8);
}
export function getConjureBuilderPreviewFrame(prop) {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter((applicationId) => {
    let tmp = applicationId.applicationId === closure_0;
    if (tmp) {
      const surface = applicationId.surface;
      let tmp4 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
      if (!tmp4) {
        tmp4 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL;
      }
      if (tmp4) {
        tmp4 = surface.channelId === c5;
      }
      tmp = tmp4;
    }
    return tmp;
  });
  closure_0 = map.get(prop);
  let found1 = found.find((id) => id.id === closure_0);
  if (found1 == null) {
    found1 = found.find(closure_3);
  }
  if (found1 == null) {
    found1 = found[0];
  }
  return found1;
}
export function isConjurePreviewOverlayFrame(frameByIframeId) {
  let tmp = frameByIframeId.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY;
  if (tmp) {
    tmp = frameByIframeId.surface.ticketChannelId === c5;
  }
  return tmp;
}
export function getConjureBuilderPreviewOverlayFrame(prop) {
  return FramesStore.getFrame(React4(prop, obj2));
}
export function getConjurePreviewActivityFrame(previewApplicationId) {
  closure_129_0 = previewApplicationId;
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter((applicationId) => {
    let tmp = applicationId.applicationId === closure_0;
    if (tmp) {
      const surface = applicationId.surface;
      let tmp4 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
      if (!tmp4) {
        tmp4 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL;
      }
      if (tmp4) {
        tmp4 = surface.channelId === c5;
      }
      tmp = tmp4;
    }
    return tmp;
  });
  closure_0 = map.get(previewApplicationId);
  let found1 = found.find((id) => id.id === closure_0);
  if (found1 == null) {
    found1 = found.find(closure_3);
  }
  if (found1 == null) {
    found1 = found[0];
  }
  if (closure_3(found1)) {
    return found1;
  } else {
    let frame = FramesStore.getFrame(closure_4(previewApplicationId, obj2));
    if (!closure_3(frame)) {
      const allFrames1 = FramesStore.getAllFrames();
      frame = allFrames1.find((applicationId) => {
        let tmp = React3(applicationId);
        if (tmp) {
          tmp = applicationId.applicationId === closure_0;
        }
        if (tmp) {
          tmp = applicationId.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN;
        }
        return tmp;
      });
    }
    return frame;
  }
}
