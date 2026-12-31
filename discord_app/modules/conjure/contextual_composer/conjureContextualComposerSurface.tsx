// discord_app/modules/conjure/contextual_composer/conjureContextualComposerSurface.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function defaultConjureContextualComposerSurface(introGuildId) {
  let str = "personal";
  if (null != introGuildId) {
    str = "server";
  }
  return str;
}
function mapSupportedSurface(arg0, arg1, arg2) {
  if (ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET === arg0) {
    return "profile_widget";
  } else {
    if (ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL !== arg0) {
      if (ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY !== arg0) {
        if (ConjureProjectTypes.ConjureSupportedSurface.BOT !== arg0) {
          if (ConjureProjectTypes.ConjureSupportedSurface.APPLICATION_COMMANDS !== arg0) {
            if (ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL === arg0) {
              return "voice_channel";
            } else if (ConjureProjectTypes.ConjureSupportedSurface.OVERLAY === arg0) {
              return "overlay";
            } else if (ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD === arg0) {
              return "automod";
            } else {
              return null;
            }
          }
        }
        return "bot";
      }
    }
    let str6 = "app";
    if (null == arg1) {
      str6 = "app";
      if ("user" === arg2) {
        str6 = "personal";
      }
    }
    return str6;
  }
}
let closure_2 = ["app", "voice_channel", "profile_widget", "overlay", "automod", "bot", "personal"];
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/conjureContextualComposerSurface.tsx");

export { defaultConjureContextualComposerSurface };
export function getConjureContextualComposerSurfaceForProject(project, currentGuildId) {
  let supported_surfaces;
  if (project != null) {
    supported_surfaces = project.supported_surfaces;
  }
  if (null == supported_surfaces) {
    let prop;
    if (project != null) {
      prop = project.preview_supported_surfaces;
    }
    if (prop == null) {
      prop = [];
    }
    const _Set = Set;
    new Set();
    prop[Symbol.iterator]();
  }
  prop = project.supported_surfaces;
}
