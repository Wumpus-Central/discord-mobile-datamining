// discord_app/modules/conjure/publish/ConjurePublishTypes.tsx
import size from "../../../../_runtime/metro/00002__.js";

function inferConjurePublishStatus(supported_surfaces, preview_ready) {
  if (null != supported_surfaces) {
    preview_ready = undefined;
    if (preview_ready != null) {
      preview_ready = preview_ready.preview_ready;
    }
    if (false !== preview_ready) {
      supported_surfaces = supported_surfaces.supported_surfaces;
      let num;
      if (supported_surfaces != null) {
        num = supported_surfaces.length;
      }
      if (num == null) {
        num = 0;
      }
      const prop = supported_surfaces.preview_supported_surfaces;
      let num3;
      if (prop != null) {
        num3 = prop.length;
      }
      if (num3 == null) {
        num3 = 0;
      }
      let tmp3 = num3 > 0;
      if (!tmp3) {
        let preview_ready1;
        if (preview_ready != null) {
          preview_ready1 = preview_ready.preview_ready;
        }
        tmp3 = true === preview_ready1;
      }
      if (num > 0) {
        let str = "not_live";
        if (tmp2) {
          str = "live_current";
        }
        const obj = { publishState: str, surface: null, previewAppChannels: null };
        let preview_app_channels;
        if (preview_ready != null) {
          preview_app_channels = preview_ready.preview_app_channels;
        }
        if (preview_app_channels == null) {
          preview_app_channels = [];
        }
        obj.previewAppChannels = preview_app_channels;
        let tmp5 = obj;
      } else {
        tmp5 = null;
      }
      return tmp5;
    }
  }
  return null;
}
const result = size.fileFinishedImporting("modules/conjure/publish/ConjurePublishTypes.tsx");

export function isConjureLive(publishState) {
  let tmp = "live_outdated" === publishState;
  if (!tmp) {
    tmp = "live_current" === publishState;
  }
  if (!tmp) {
    tmp = "live_auto_synced" === publishState;
  }
  return tmp;
}
export function isConjurePublishAdding(publishStatus, publishAdds) {
  let tmp = publishAdds;
  if (publishAdds == null) {
    let tmp3 = null != publishStatus;
    if (tmp3) {
      const publishState = publishStatus.publishState;
      let tmp4 = "live_outdated" === publishState;
      if (!tmp4) {
        tmp4 = "live_current" === publishState;
      }
      if (!tmp4) {
        tmp4 = "live_auto_synced" === publishState;
      }
      tmp3 = !tmp4;
    }
    tmp = tmp3;
  }
  return tmp;
}
export function conjureProjectHasBuild(preview_supported_surfaces, publishState) {
  if (null != publishState) {
    let tmp2 = "nothing_built" !== publishState;
  } else {
    const prop = preview_supported_surfaces.preview_supported_surfaces;
    let num;
    if (prop != null) {
      num = prop.length;
    }
    if (num == null) {
      num = 0;
    }
    tmp2 = num > 0;
    if (!tmp2) {
      const supported_surfaces = preview_supported_surfaces.supported_surfaces;
      let num3;
      if (supported_surfaces != null) {
        num3 = supported_surfaces.length;
      }
      if (num3 == null) {
        num3 = 0;
      }
      tmp2 = num3 > 0;
    }
  }
  return tmp2;
}
export { inferConjurePublishStatus };
export function resolveFallbackConjurePublishStatus(liveStatus, cachedStatus, project, integrationStatus) {
  if (null != liveStatus) {
    return liveStatus;
  } else {
    if (null == cachedStatus) {
      let tmp6 = tmp5;
    } else {
      tmp6 = cachedStatus;
      if ("nothing_built" === cachedStatus.publishState) {
        tmp6 = cachedStatus;
      }
    }
    return tmp6;
  }
}
export const CONJURE_PUBLISH_PROGRESS_STAGES = [
  "preparing",
  "approval",
  "approved_by_grant",
  "setup",
  "build",
  "deploy",
  "discord",
  "activating",
];
