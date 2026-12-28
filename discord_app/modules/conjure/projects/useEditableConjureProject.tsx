// discord_app/modules/conjure/projects/useEditableConjureProject.tsx
import SnowflakeUtilsDefault from "../../../utils/SnowflakeUtils.tsx";
import ConjureGuildExperiment from "../experiments/ConjureGuildExperiment.tsx";
import ConjureActionCreators from "ConjureActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureProjectStore_mod from "ConjureProjectStore.tsx";

require = fn;
function canEditConjureProject(project, ConjureAppHoverCard, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.autoTrackExposure;
  if (flag === undefined) {
    flag = true;
  }
  closure_0 = undefined;
  let roles;
  if (null == project) {
    return false;
  } else if (refs(project)) {
    return true;
  } else {
    if ("user" !== project.install_scope) {
      if (React6(project)) {
        if (null != project.guild_id) {
          const guild = GuildStore.getGuild(project.guild_id);
          if (null == guild) {
            return false;
          } else {
            const obj4 = ConjureGuildExperiment;
            if (flag) {
              const obj2 = { guildId: guild.id, location: ConjureAppHoverCard };
              let result = obj4.isConjureGuildEnabled(obj2);
            } else {
              result = obj4.isConjureGuildEnabledWithoutExposure(guild.id, ConjureAppHoverCard);
            }
            if (result) {
              let prop = project.collaborator_role_ids;
              if (prop == null) {
                prop = [];
              }
              if (prop.length > 0) {
                closure_0 = SnowflakeUtilsDefault.castGuildIdAsEveryoneGuildRoleId(guild.id);
                const selfMember = GuildMemberStore.getSelfMember(guild.id);
                roles = undefined;
                if (selfMember != null) {
                  roles = selfMember.roles;
                }
                if (roles == null) {
                  roles = [];
                }
                return prop.some((item) => {
                  let hasItem = item === closure_0;
                  if (!hasItem) {
                    hasItem = roles.includes(item);
                  }
                  return hasItem;
                });
              } else {
                return PermissionStore.can(Permissions.MANAGE_GUILD, guild);
              }
            } else {
              return false;
            }
          }
        }
      }
    }
    return false;
  }
}
let ConjureProjectStore = fn(5552);
({ canPublishProject: closure_9, isProjectOwner: closure_10 } = ConjureProjectStore);
let ConjureProjectStore = ConjureProjectStore_mod;
const Permissions = fn(1071).Permissions;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/useEditableConjureProject.tsx");

export default function useEditableConjureProject(applicationId) {
  applicationId = applicationId.applicationId;
  const projectId = applicationId.projectId;
  ({ botUser, shouldFetch } = applicationId);
  if (shouldFetch === undefined) {
    shouldFetch = false;
  }
  const _location = applicationId.location;
  let id;
  let stateFromStores;
  c7 = undefined;
  let hasConjureGuild = applicationId(shouldFetch[8]).useHasConjureGuild(_location, { autoTrackExposure: false });
  let obj = applicationId(shouldFetch[8]);
  let isConjureMobileEnabled = hasConjureGuild;
  if (hasConjureGuild) {
    isConjureMobileEnabled = obj2.useIsConjureMobileEnabled(hasConjureGuild, _location, { autoTrackExposure: false });
  }
  id = null;
  if (null != botUser) {
    id = null;
    if (botUser.bot) {
      id = null;
      if (!botUser.isNonUserBot()) {
        id = botUser.id;
      }
    }
  }
  obj2 = applicationId(shouldFetch[10]);
  items = [isConjureMobileEnabled];
  const items1 = [isConjureMobileEnabled, applicationId, id];
  stateFromStores = applicationId(shouldFetch[11]).useStateFromStores(
    items,
    () => {
      let tmp = null;
      if (isConjureMobileEnabled) {
        let tmp2 = applicationId;
        if (null == applicationId) {
          let tmp4 = null;
          if (null != id) {
            let appIdForBotUserId = ApplicationStore.getAppIdForBotUserId(id);
            if (appIdForBotUserId == null) {
              appIdForBotUserId = id;
            }
            tmp4 = appIdForBotUserId;
          }
          tmp2 = tmp4;
        }
        tmp = tmp2;
      }
      return tmp;
    },
    items1,
  );
  const tmpResult = applicationId(shouldFetch[11]);
  const items2 = [ConjureProjectStore, isConjureMobileEnabled];
  const items3 = [isConjureMobileEnabled, projectId, stateFromStores];
  const stateFromStores1 = applicationId(shouldFetch[11]).useStateFromStores(
    items2,
    () => {
      let tmp = null;
      if (isConjureMobileEnabled) {
        let tmp2 = projectId;
        if (null == projectId) {
          let tmp4 = null;
          if (null != stateFromStores) {
            const application = ApplicationStore.getApplication(stateFromStores);
            let conjureProjectId;
            if (application != null) {
              conjureProjectId = application.conjureProjectId;
            }
            if (conjureProjectId == null) {
              const result = ConjureProjectStore.findProjectByApplicationId(stateFromStores);
              id = undefined;
              if (result != null) {
                id = result.id;
              }
              conjureProjectId = id;
            }
            if (conjureProjectId == null) {
              conjureProjectId = null;
            }
            tmp4 = conjureProjectId;
          }
          tmp2 = tmp4;
        }
        tmp = tmp2;
      }
      return tmp;
    },
    items3,
  );
  const tmpResult6 = applicationId(shouldFetch[11]);
  let tmp10 = null;
  if (shouldFetch) {
    tmp10 = null;
    if (isConjureMobileEnabled) {
      tmp10 = null;
      if (null == stateFromStores1) {
        tmp10 = stateFromStores;
      }
    }
  }
  const data = applicationId(shouldFetch[12]).useApplication(tmp10).data;
  let tmp11 = stateFromStores1;
  if (stateFromStores1 == null) {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    tmp11 = conjureProjectId;
  }
  if (tmp11 == null) {
    tmp11 = null;
  }
  c7 = tmp11;
  const tmpResult7 = applicationId(shouldFetch[12]);
  let tmp13 = hasConjureGuild;
  if (hasConjureGuild) {
    tmp13 = tmp6;
  }
  const hasConjureGuild1 = applicationId(shouldFetch[8]).useHasConjureGuild(_location, { autoTrackExposure: tmp13 });
  const tmpResult8 = applicationId(shouldFetch[8]);
  if (hasConjureGuild) {
    hasConjureGuild = tmp6;
  }
  const isConjureMobileEnabled1 = applicationId(shouldFetch[10]).useIsConjureMobileEnabled(hasConjureGuild, _location);
  const items4 = [shouldFetch, isConjureMobileEnabled, tmp11];
  const effect = _location.useEffect(() => {
    let tmp = shouldFetch;
    if (shouldFetch) {
      tmp = isConjureMobileEnabled;
    }
    if (tmp) {
      tmp = null != c7;
    }
    if (tmp) {
      items = [c7];
      const missingConjureProjects = ConjureActionCreators.loadMissingConjureProjects(items);
    }
  }, items4);
  const tmpResult9 = applicationId(shouldFetch[10]);
  const items5 = [
    ConjureProjectStore,
    stateFromStores,
    id,
    c7,
    UserStore,
    applicationId(shouldFetch[14]).ApexExperimentStore,
  ];
  const items6 = [isConjureMobileEnabled, tmp11, stateFromStores, _location];
  return applicationId(shouldFetch[11]).useStateFromStores(
    items5,
    () => {
      if (isConjureMobileEnabled) {
        if (null != c7) {
          let project = ConjureProjectStore.getProject(tmp);
        } else {
          project = null;
          if (null != stateFromStores) {
            project = ConjureProjectStore.findProjectByApplicationId(tmp2);
          }
        }
        let tmp8 = null;
        if (canEditConjureProject(project, _location)) {
          tmp8 = project;
        }
        return tmp8;
      } else {
        return null;
      }
    },
    items6,
  );
}
export { canEditConjureProject };
