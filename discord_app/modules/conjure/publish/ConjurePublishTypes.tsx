// discord_app/modules/conjure/publish/ConjurePublishTypes.tsx
import size from "../../../../_runtime/metro/00002__.js";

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
