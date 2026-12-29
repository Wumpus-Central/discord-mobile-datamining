// discord_app/modules/conjure/projects/ConjureProjectTypes.tsx
import size from "../../../../_runtime/metro/00002__.js";

const frozen = Object.freeze({
  APP_CHANNEL: 1,
  VOICE_CHANNEL: 2,
  PROFILE_WIDGET: 3,
  AUTOMOD: 4,
  BOT: 5,
  APPLICATION_COMMANDS: 6,
  OVERLAY: 7,
  ACTIVITY: 8,
});
const frozen1 = Object.freeze({ GUILD_COLLABORATION: 1, PUBLIC: 2, EXTERNAL_APP: 8 });
const result = size.fileFinishedImporting("modules/conjure/projects/ConjureProjectTypes.tsx");

export const ConjureSupportedSurface = frozen;
export const MIN_PROJECT_NAME_LENGTH = 2;
export const MAX_PROJECT_NAME_LENGTH = 128;
export const MAX_APP_DESCRIPTION_LENGTH = 400;
export const MAX_PROJECT_COLLABORATOR_ROLES = 25;
export const ConjureProjectFlags = frozen1;
export function isProjectGuildCollaborationEnabled(project) {
  let num = project.flags;
  if (num == null) {
    num = 0;
  }
  return num & frozen1.GUILD_COLLABORATION;
}
export function isFullConjureProjectRecord(project) {
  return true === project.has_full_access;
}
export function usesPreviewApp(project) {
  return null == project.preview_application_id || project.preview_application_id !== project.application_id;
}
export function isExternalAppProject(flags) {
  let num = flags.flags;
  if (num == null) {
    num = 0;
  }
  return num & frozen1.EXTERNAL_APP;
}
export function isProjectPublic(body) {
  let num = body.flags;
  if (num == null) {
    num = 0;
  }
  return num & frozen1.PUBLIC;
}
export function getConjureOriginalOwnerId(project) {
  let prop;
  if (project != null) {
    prop = project.original_owner_user_id;
  }
  if (prop == null) {
    prop = null;
  }
  let tmp2 = null;
  if (null != prop) {
    let owner_user_id;
    if (project != null) {
      owner_user_id = project.owner_user_id;
    }
    tmp2 = null;
    if (prop !== owner_user_id) {
      tmp2 = prop;
    }
  }
  return tmp2;
}
export function projectUsesAppChannels(project) {
  let supported_surfaces = project.supported_surfaces;
  if (supported_surfaces == null) {
    supported_surfaces = [];
  }
  let hasItem = supported_surfaces.includes(frozen.APP_CHANNEL);
  if (!hasItem) {
    let tmp2 = "guild" === project.install_scope;
    if (tmp2) {
      tmp2 = 0 === supported_surfaces.length;
    }
    hasItem = tmp2;
  }
  return hasItem;
}
