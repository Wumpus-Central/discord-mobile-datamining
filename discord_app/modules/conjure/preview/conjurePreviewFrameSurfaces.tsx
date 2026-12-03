// discord_app/modules/conjure/preview/conjurePreviewFrameSurfaces.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const items = [
  {
    type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
    declaredBy: ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL,
  },
  ,
];
let obj = {
  type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
  declaredBy: ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL,
};
items[1] = {
  type: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL,
  declaredBy: ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL,
};
let obj2 = {
  type: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL,
  declaredBy: ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL,
};
items[2] = {
  type: EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN,
  declaredBy: ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY,
};
const items1 = [EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL];
const items2 = [EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL];
const result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewFrameSurfaces.tsx");

export function previewFrameLaunchType(APP_CHANNEL) {
  if (APP_CHANNEL === EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN) {
    APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  }
  return APP_CHANNEL;
}
export function declaresPreviewFrame(previewSupportedSurfaces) {
  return items.some((declaredBy) => previewSupportedSurfaces.includes(declaredBy.declaredBy));
}
export function previewFrameSurfaceOptions(arg0) {
  closure_0 = arg0;
  const found = items.filter((item) => {
    let hasItem;
    if (previewSupportedSurfaces != null) {
      hasItem = previewSupportedSurfaces.includes(tmp);
    }
    return true === hasItem;
  });
  let mapped = found.map((type) => type.type);
  if (mapped.length <= 0) {
    mapped = items1;
  }
  return mapped;
}
export function resolvePreviewFrameSurface(arg0, arr) {
  let tmp = arg0;
  if (null == arg0) {
    let APP_CHANNEL = arr[0];
    if (APP_CHANNEL == null) {
      APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    }
    tmp = APP_CHANNEL;
  }
  return tmp;
}
export function builderPreviewFrameSurfaceOptions(previewSupportedSurfaces, previewViews) {
  if (previewViews.length > 0) {
    let mapped = items2;
  } else {
    const found = items.filter((item) => {
      let hasItem;
      if (previewSupportedSurfaces != null) {
        hasItem = previewSupportedSurfaces.includes(tmp);
      }
      return true === hasItem;
    });
    mapped = found.map((type) => type.type);
    if (mapped.length <= 0) {
      mapped = items1;
    }
  }
  return mapped;
}
export function resolvePreviewAppChannel(arg0, arg1, arr) {
  let tmp = null;
  if (arg1 === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
    tmp = null;
    if (arr.length >= 2) {
      let first = arg0;
      if (null == arg0) {
        first = arr[0];
      }
      tmp = first;
    }
  }
  return tmp;
}
export function resolvePreviewFrameTarget(previewSelection, memo, previewAppChannels, previewViews) {
  let frameSurface;
  if (previewSelection != null) {
    frameSurface = previewSelection.frameSurface;
  }
  if (frameSurface == null) {
    frameSurface = null;
  }
  if (null == frameSurface) {
    let APP_CHANNEL = memo[0];
    if (APP_CHANNEL == null) {
      APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    }
    frameSurface = APP_CHANNEL;
  }
  if (previewViews.length > 0) {
    const obj2 = { frameSurface, view: null, appChannel: null };
    let found = previewViews.find((id) => {
      let view;
      if (previewSelection != null) {
        view = previewSelection.view;
      }
      return id.id === view;
    });
    if (found == null) {
      found = previewViews[0];
    }
    obj2.view = found;
    let obj = obj2;
  } else {
    obj = { frameSurface, view: null, appChannel: null };
    let appChannel;
    if (previewSelection != null) {
      appChannel = previewSelection.appChannel;
    }
    if (appChannel == null) {
      appChannel = null;
    }
    let tmp7 = null;
    if (frameSurface === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
      tmp7 = null;
      if (previewAppChannels.length >= 2) {
        if (null == appChannel) {
          appChannel = previewAppChannels[0];
        }
        tmp7 = appChannel;
      }
    }
    obj.appChannel = tmp7;
  }
  return obj;
}
