// discord_app/modules/conjure/rail/conjurePinnableProject.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import conjurePreviewTargets from "../preview/conjurePreviewTargets.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const items = [
  ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL,
  ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL,
  ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY,
];
let set = new Set(items);
const items1 = [
  ConjureProjectTypes.ConjureSupportedSurface.BOT,
  ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS,
];
const set1 = new Set(items1);
const result = size.fileFinishedImporting("modules/conjure/rail/conjurePinnableProject.tsx");

export function projectHasFrameSurface(supported_surfaces) {
  let tmp2 = null != supported_surfaces;
  if (tmp2) {
    supported_surfaces = supported_surfaces.supported_surfaces;
    closure_0 = set;
    let tmp3 = null != supported_surfaces && supported_surfaces.some((item) => set.has(item));
    if (!tmp3) {
      const preview_supported_surfaces = supported_surfaces.preview_supported_surfaces;
      closure_0 = set;
      tmp3 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
      const tmp4 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
    }
    tmp2 = tmp3;
  }
  return tmp2;
}
export function projectHasBotSurface(project) {
  let tmp2 = null != project;
  if (tmp2) {
    const supported_surfaces = project.supported_surfaces;
    closure_0 = set1;
    let tmp3 = null != supported_surfaces && supported_surfaces.some((item) => set.has(item));
    if (!tmp3) {
      const preview_supported_surfaces = project.preview_supported_surfaces;
      closure_0 = set1;
      tmp3 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
      const tmp4 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
    }
    tmp2 = tmp3;
  }
  return tmp2;
}
export function projectHasProfileWidgetSurface(project) {
  let tmp = null != project;
  if (tmp) {
    const supported_surfaces = project.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
    let tmp5 = true === hasItem;
    if (!tmp5) {
      const preview_supported_surfaces = project.preview_supported_surfaces;
      let hasItem1;
      if (preview_supported_surfaces != null) {
        hasItem1 = preview_supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
      }
      tmp5 = true === hasItem1;
    }
    tmp = tmp5;
  }
  return tmp;
}
export function projectHasOverlaySurface(supported_surfaces) {
  let tmp = null != supported_surfaces;
  if (tmp) {
    supported_surfaces = supported_surfaces.supported_surfaces;
    let hasItem;
    if (supported_surfaces != null) {
      hasItem = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY);
    }
    let tmp5 = true === hasItem;
    if (!tmp5) {
      const preview_supported_surfaces = supported_surfaces.preview_supported_surfaces;
      let hasItem1;
      if (preview_supported_surfaces != null) {
        hasItem1 = preview_supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.OVERLAY);
      }
      tmp5 = true === hasItem1;
    }
    tmp = tmp5;
  }
  return tmp;
}
export function canPinConjureProjectToRail(project, arg1) {
  let tmp = null != project;
  if (tmp) {
    tmp = "user" === project.install_scope;
  }
  if (tmp) {
    tmp = !ConjureProjectTypes.isExternalAppProject(project);
  }
  if (tmp) {
    let tmp4 = arg1;
    if (null == arg1) {
      let tmp7 = null != project;
      if (tmp7) {
        const supported_surfaces = project.supported_surfaces;
        closure_0 = set;
        let tmp5 = null != supported_surfaces && supported_surfaces.some((item) => set.has(item));
        if (!tmp5) {
          const preview_supported_surfaces = project.preview_supported_surfaces;
          closure_0 = set;
          tmp5 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
          const tmp6 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
        }
        tmp7 = tmp5;
      }
      if (!tmp7) {
        let tmp9 = null != project;
        if (tmp9) {
          const supported_surfaces2 = project.supported_surfaces;
          closure_0 = set1;
          let tmp10 = null != supported_surfaces2 && supported_surfaces2.some((item) => set.has(item));
          if (!tmp10) {
            const preview_supported_surfaces2 = project.preview_supported_surfaces;
            closure_0 = set1;
            tmp10 = null != preview_supported_surfaces2 && preview_supported_surfaces2.some((item) => set.has(item));
            const tmp11 =
              null != preview_supported_surfaces2 && preview_supported_surfaces2.some((item) => set.has(item));
          }
          tmp9 = tmp10;
        }
        tmp7 = tmp9;
      }
      tmp4 = tmp7;
    }
    tmp = tmp4;
  }
  return tmp;
}
export function resolvePinnedAppLandingMode(found, order) {
  found = conjurePreviewTargets.orderPreviewTargets(found, order).find((mode) => {
    let tmp = "frame" === mode.mode;
    if (!tmp) {
      tmp = "bot" === mode.mode;
    }
    return tmp;
  });
  let mode;
  if (found != null) {
    mode = found.mode;
  }
  let str = "frame";
  if ("bot" === mode) {
    str = "bot";
  }
  return str;
}
export function resolvePinnedProjectLandingMode(supported_surfaces, arr) {
  let tmp2 = null != supported_surfaces;
  if (tmp2) {
    supported_surfaces = supported_surfaces.supported_surfaces;
    set = tmp;
    let tmp3 = null != supported_surfaces && supported_surfaces.some((item) => set.has(item));
    if (!tmp3) {
      const preview_supported_surfaces = supported_surfaces.preview_supported_surfaces;
      set = tmp;
      tmp3 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
      const tmp4 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
    }
    tmp2 = tmp3;
  }
  let tmp6 = null != supported_surfaces;
  if (tmp6) {
    const supported_surfaces2 = supported_surfaces.supported_surfaces;
    set = set1;
    let tmp7 = null != supported_surfaces2 && supported_surfaces2.some((item) => set.has(item));
    if (!tmp7) {
      const preview_supported_surfaces2 = supported_surfaces.preview_supported_surfaces;
      set = set1;
      tmp7 = null != preview_supported_surfaces2 && preview_supported_surfaces2.some((item) => set.has(item));
      const tmp8 = null != preview_supported_surfaces2 && preview_supported_surfaces2.some((item) => set.has(item));
    }
    tmp6 = tmp7;
  }
  if (!tmp2) {
    if (tmp6) {
      return "bot";
    }
  }
  if (tmp2) {
    if (!tmp6) {
      return "frame";
    }
  }
  if (null != arr) {
    if (arr.length > 0) {
      const index = arr.indexOf("bot");
      arr.findIndex((item) => item.startsWith("frame-"));
      if (-1 !== index) {
        return "bot";
      }
    }
  }
  return "frame";
}
