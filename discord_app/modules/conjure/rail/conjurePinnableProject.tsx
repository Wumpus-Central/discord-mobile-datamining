// discord_app/modules/conjure/rail/conjurePinnableProject.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const items = [
  ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL,
  ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL,
  ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY,
];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/conjure/rail/conjurePinnableProject.tsx");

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
      const supported_surfaces = project.supported_surfaces;
      let tmp5 = null != supported_surfaces && supported_surfaces.some((item) => set.has(item));
      if (!tmp5) {
        const preview_supported_surfaces = project.preview_supported_surfaces;
        tmp5 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
        const tmp6 = null != preview_supported_surfaces && preview_supported_surfaces.some((item) => set.has(item));
      }
      tmp4 = tmp5;
    }
    tmp = tmp4;
  }
  return tmp;
}
