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
export function resolvePreviewFrameTarget(previewSelection, memo, previewAppChannels, previewViews, memo3) {
  let frameSurface;
  if (memo3 != null) {
    frameSurface = memo3.frameSurface;
  }
  let frameSurface1 = null;
  if (null != frameSurface) {
    frameSurface1 = null;
    if (memo.includes(memo3.frameSurface)) {
      frameSurface1 = memo3.frameSurface;
    }
  }
  let frameSurface2;
  if (previewSelection != null) {
    frameSurface2 = previewSelection.frameSurface;
  }
  if (frameSurface2 == null) {
    frameSurface2 = frameSurface1;
  }
  if (null == frameSurface2) {
    let APP_CHANNEL = memo[0];
    if (APP_CHANNEL == null) {
      APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    }
    frameSurface2 = APP_CHANNEL;
  }
  if (previewViews.length > 0) {
    const obj2 = { frameSurface: frameSurface2, view: null, appChannel: null };
    let found = previewViews.find((id) => {
      let view;
      if (previewSelection != null) {
        view = previewSelection.view;
      }
      return id.id === view;
    });
    if (found == null) {
      let view;
      if (memo3 != null) {
        view = memo3.view;
      }
      let found1;
      if (null != view) {
        found1 = previewViews.find((id) => {
          const view = memo3.view;
          id = undefined;
          if (view != null) {
            id = view.id;
          }
          return id.id === id;
        });
      }
      found = found1;
    }
    if (found == null) {
      found = previewViews[0];
    }
    obj2.view = found;
    return obj2;
  } else {
    let appChannel;
    if (memo3 != null) {
      appChannel = memo3.appChannel;
    }
    let appChannel1 = null;
    if (null != appChannel) {
      appChannel1 = null;
      if (previewAppChannels.includes(memo3.appChannel)) {
        appChannel1 = memo3.appChannel;
      }
    }
    const obj = { frameSurface: frameSurface2, view: null, appChannel: null };
    let appChannel2;
    if (previewSelection != null) {
      appChannel2 = previewSelection.appChannel;
    }
    if (appChannel2 == null) {
      appChannel2 = appChannel1;
    }
    let tmp12 = null;
    if (frameSurface2 === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
      tmp12 = null;
      if (previewAppChannels.length >= 2) {
        if (null == appChannel2) {
          appChannel2 = previewAppChannels[0];
        }
        tmp12 = appChannel2;
      }
    }
    obj.appChannel = tmp12;
    return obj;
  }
}
