// discord_app/modules/conjure/preview/conjurePreviewTargets.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import ConjurePreviewMode from "ConjurePreviewMode.tsx";
import slugConjureChannelNameDefault from "../shared/slugConjureChannelName.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function getPreviewTargetLabel(mode) {
  mode = mode.mode;
  if ("frame" === mode) {
    if (null != mode.view) {
      let name = mode.view.name;
    } else if (null == mode.appChannel) {
      name = ConjurePreviewMode.getPreviewFrameSurfaceLabel(mode.surface);
    } else {
      const intl4 = util.intl;
      const obj = { surface: ConjurePreviewMode.getPreviewFrameSurfaceLabel(mode.surface), channel: mode.appChannel };
      name = intl4.formatToPlainString(_modDef4499["6xVl+N"], obj);
    }
    return name;
  } else if ("widget" === mode) {
    const intl3 = util.intl;
    return intl3.string(_modDef4499.y5GiL1);
  } else if ("overlay" === mode) {
    const intl2 = util.intl;
    return intl2.string(_modDef4499["2940LX"]);
  } else if ("bot" === mode) {
    const intl = util.intl;
    return intl.string(_modDef4499.tjpaGN);
  }
}
const result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewTargets.tsx");

export function previewTargets(modes, frameSurfaceOptions) {
  closure_0 = frameSurfaceOptions;
  items = previewAppChannels;
  if (previewAppChannels === undefined) {
    items = [];
  }
  let items1 = views1;
  if (views1 === undefined) {
    items1 = [];
  }
  return modes.flatMap((mode) => {
    if ("frame" === mode) {
      if (items1.length > 0) {
        let mapped = items1.map((id) => ({
          mode,
          surface: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
          view: { id: id.id, name: id.name },
        }));
      }
      return mapped;
    }
    if ("frame" === mode) {
      mapped = mode.flatMap((surface) => {
        mode = surface;
        if (surface === mode(items1[0]).EmbeddedSurfaceType.APP_CHANNEL) {
          if (length.length > 1) {
            let mapped = length.map((appChannel) => ({ mode: surface, surface, appChannel }));
          }
          return mapped;
        }
        mapped = [{ mode, surface }];
        const obj = { mode, surface };
      });
    } else {
      let obj = { mode };
      mapped = [obj];
    }
  });
}
export function previewTargetKey(activeTarget) {
  if ("frame" !== activeTarget.mode) {
    let mode = activeTarget.mode;
  } else if (null != activeTarget.view) {
    const _HermesInternal3 = HermesInternal;
    mode = "frame-view-" + activeTarget.view.id;
  } else if (null == activeTarget.appChannel) {
    const _HermesInternal2 = HermesInternal;
    mode = "frame-" + activeTarget.surface;
  } else {
    const _HermesInternal = HermesInternal;
    mode = "frame-" + activeTarget.surface + "-" + activeTarget.appChannel;
  }
  return mode;
}
export function activePreviewTarget(activeMode, frameSurface) {
  let tmp = appChannel;
  if (appChannel === undefined) {
    tmp = null;
  }
  let tmp2 = view;
  if (view === undefined) {
    tmp2 = null;
  }
  if (null == activeMode) {
    return null;
  } else if ("frame" !== activeMode) {
    const obj2 = { mode: activeMode };
  } else if (null != tmp2) {
    const obj3 = { mode: activeMode, surface: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, view: tmp2 };
  } else if (null == tmp) {
    const obj4 = { mode: activeMode, surface: frameSurface };
  } else {
    const obj = { mode: activeMode, surface: frameSurface, appChannel: tmp };
  }
}
export { getPreviewTargetLabel };
export function getPreviewTabLabel(mode, previewTargetKeyResult) {
  if ("bot" === mode.mode) {
    const intl = util.intl;
    return intl.string(_modDef4499.gThNz6);
  } else {
    if ("frame" === mode.mode) {
      if (null != mode.view) {
        return mode.view.name;
      }
    }
    if ("frame" === mode.mode) {
      if (mode.surface === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
        let appChannel = mode.appChannel;
        if (appChannel == null) {
          appChannel = slugConjureChannelNameDefault(previewTargetKeyResult);
        }
        if ("" !== appChannel) {
          const _HermesInternal = HermesInternal;
          return "#" + appChannel;
        }
      }
    }
    return getPreviewTargetLabel(mode);
  }
}
export function selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView) {
  if ("frame" === mode.mode) {
    setFrameSurface(mode.surface);
    if (null != mode.appChannel) {
      if (setAppChannel != null) {
        setAppChannel(mode.appChannel);
      }
    }
    if (null != mode.view) {
      if (setView != null) {
        setView(mode.view.id);
      }
    }
  }
  setMode(mode.mode);
}
