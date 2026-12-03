// discord_app/modules/conjure/projects/ConjureProjectStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConjureProjectTypes from "ConjureProjectTypes.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function isProjectOwner(project) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  return project.owner_user_id === id;
}
function hasCollaboratorProjectAccess(guild_id) {
  let result = ConjureProjectTypes.isProjectGuildCollaborationEnabled(guild_id);
  if (result) {
    result = null != guild_id.guild_id;
  }
  if (result) {
    result = null != guild_id.guild_ids;
  }
  return result;
}
function isRailProject(owner_user_id) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let hasItem = owner_user_id.owner_user_id === id;
  if (!hasItem) {
    hasItem = set2.has(owner_user_id.id);
  }
  return hasItem;
}
const map = new Map();
const map1 = new Map();
const map2 = new Map();
let c9 = null;
const map3 = new Map();
let set = new Set();
const set1 = new Set();
const set2 = new Set();
const set3 = new Set();
let c15 = false;
let userId = null;
let closure_17 = 0;
let c18 = false;
let maxProjects = null;
let c20 = false;
let failureCode = null;
let obj = null;
const set4 = new Set();
const map4 = new Map();
let error = "unattempted";
error = "unattempted";
const Store = initializeDefault.Store;
class ConjureProjectStore extends Store {
}
const prototype = ConjureProjectStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(UserStore);
};
prototype["getOwnedProjects"] = function getOwnedProjects() {
  return Array.from(map.values()).filter(isProjectOwner);
};
prototype["getRailProjects"] = function getRailProjects() {
  return Array.from(map.values()).filter(isRailProject);
};
prototype["isRailProject"] = function isRailProject(owner_user_id) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let hasItem = owner_user_id.owner_user_id === id;
  if (!hasItem) {
    hasItem = set2.has(owner_user_id.id);
  }
  return hasItem;
};
prototype["getUnloadedParticipatingProjectIds"] = function getUnloadedParticipatingProjectIds() {
  return Array.from(set2).filter((item) => !set.has(item));
};
prototype["isProjectRunning"] = function isProjectRunning(id) {
  return set3.has(id);
};
prototype["hasFetchedOwnedProjects"] = function hasFetchedOwnedProjects() {
  return c18;
};
prototype["isReconnectListPending"] = function isReconnectListPending() {
  return c15;
};
prototype["getSessionGeneration"] = function getSessionGeneration() {
  return closure_17;
};
prototype["getMissingProjectsCheckedUserId"] = function getMissingProjectsCheckedUserId() {
  return userId;
};
prototype["getMaxProjects"] = function getMaxProjects() {
  return maxProjects;
};
prototype["hasFetchedProjectLimit"] = function hasFetchedProjectLimit() {
  return c20;
};
prototype["getProjectLimitFailureCode"] = function getProjectLimitFailureCode() {
  return failureCode;
};
prototype["getProject"] = function getProject(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["findProjectByApplicationId"] = function findProjectByApplicationId(applicationId) {
  const values = map.values();
  for (const item10009 of values) {
    obj.return();
    return item10009;
  }
  return null;
};
prototype["getSharedProjects"] = function getSharedProjects(id) {
  items = [];
  const values = map.values();
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let tmp5 = isProjectOwner(nextResult);
    let tmp6 = !tmp5;
    if (!tmp5) {
      tmp6 = tmp3.guild_id === id;
    }
    if (tmp6) {
      tmp6 = hasCollaboratorProjectAccess(tmp3);
    }
    if (tmp6) {
      let arr = items.push(tmp3);
    }
    continue;
  }
  return items;
};
prototype["getSharedWithMeProjects"] = function getSharedWithMeProjects() {
  return Array.from(map.values()).filter((owner_user_id) => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    let tmp4 = !tmp3;
    if (owner_user_id.owner_user_id !== id) {
      tmp4 = ConjureProjectTypes.isProjectGuildCollaborationEnabled(owner_user_id) && null != owner_user_id.guild_id && null != owner_user_id.guild_ids;
      const tmp7 = ConjureProjectTypes.isProjectGuildCollaborationEnabled(owner_user_id) && null != owner_user_id.guild_id && null != owner_user_id.guild_ids;
    }
    return tmp4;
  });
};
prototype["getIntegrationStatus"] = function getIntegrationStatus(arg0) {
  value = map1.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["isProjectDeleting"] = function isProjectDeleting(id) {
  return set.has(id);
};
prototype["getSelectedProjectId"] = function getSelectedProjectId(guildId) {
  value = map2.get(guildId);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getGlobalSelectedProjectId"] = function getGlobalSelectedProjectId() {
  return c9;
};
prototype["getProjectLoadStatus"] = function getProjectLoadStatus(c1) {
  value = map3.get(c1);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getProjectsFetchState"] = function getProjectsFetchState() {
  return obj;
};
prototype["hasFetchedGuildProjects"] = function hasFetchedGuildProjects(id) {
  return set4.has(id);
};
prototype["getGuildProjectsFetchState"] = function getGuildProjectsFetchState(stateFromStores) {
  let str = map4.get(stateFromStores);
  if (str == null) {
    str = "unattempted";
  }
  return str;
};
prototype["getOwnedProjectsFetchState"] = function getOwnedProjectsFetchState() {
  return error;
};
prototype["getSharedWithMeProjectsFetchState"] = function getSharedWithMeProjectsFetchState() {
  return error;
};
prototype["isConjureProjectApplication"] = function isConjureProjectApplication(applicationId) {
  let tmp = null != applicationId;
  if (tmp) {
    const self = this;
    tmp = null != this.findProjectByApplicationId(applicationId);
  }
  return tmp;
};
obj = {
  LOGOUT: function handleLogout() {
    closure_17 = closure_17 + 1;
    obj = map;
    if (0 === map.size) {
      if (0 === map1.size) {
        if (0 === map2.size) {
          if (null == c9) {
            if (0 === map3.size) {
              if (0 === set.size) {
                if (0 === set2.size) {
                  if (0 === set3.size) {
                    if (!c15) {
                      if (null == userId) {
                        if (0 === set4.size) {
                          if (null == obj) {
                            if (null == maxProjects) {
                              if (!c20) {
                                return false;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    obj.clear();
    map1.clear();
    map2.clear();
    c9 = null;
    map3.clear();
    set.clear();
    set1.clear();
    set2.clear();
    set3.clear();
    c15 = false;
    userId = null;
    set4.clear();
    map4.clear();
    obj = null;
    c18 = false;
    error = "unattempted";
    error = "unattempted";
    maxProjects = null;
    c20 = false;
    failureCode = null;
  },
  CONJURE_PROJECTS_FETCH_START: function handleProjectsFetchStart(guildId) {
    guildId = guildId.guildId;
    if (null == guildId) {
      error = "loading";
      error = "loading";
      c15 = false;
    } else {
      const result = map4.set(guildId, "loading");
    }
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess(arg0) {
    ({ projects, guildId } = arg0);
    const found = projects.filter((view_only) => true !== view_only.view_only);
    set = new Set(found.map((id) => id.id));
    while (tmp2 !== undefined) {
      [first, tmp8] = tmp3;
      let tmp7 = first;
      let hasItem = set.has(first);
      if (!hasItem) {
        hasItem = set1.has(tmp7);
      }
      if (!hasItem) {
        let tmp14 = isProjectOwner(tmp8);
        if (!tmp14) {
          let tmp15 = null != guildId;
          if (tmp15) {
            tmp15 = tmp8.guild_id === guildId;
          }
          tmp14 = tmp15;
        }
        if (tmp14) {
          let deleteResult = map.delete(tmp7);
          let deleteResult1 = set3.delete(tmp7);
        }
      }
      continue;
    }
    for (const item10053 of found) {
      let result = map.set(item10053.id, item10053);
      let deleteResult2 = set1.delete(item10053.id);
      continue;
    }
    (function syncRunning(found) {
      const iter = found[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        if (true === nextResult.running) {
          let addResult = set4.add(tmp2.id);
        } else {
          let deleteResult = set4.delete(tmp2.id);
        }
        continue;
      }
    })(found);
    (function pruneProjectScopedState() {
      const keys = set2.keys();
      for (const item10009 of keys) {
        if (!set.has(item10009)) {
          let deleteResult = set2.delete(item10009);
        }
        continue;
      }
      while (tmp8 !== undefined) {
        let tmp11 = _slicedToArray(tmp9, 2);
        let first = tmp11[0];
        if (!set.has(tmp11[1])) {
          let deleteResult1 = set3.delete(first);
        }
        continue;
      }
      tmp8 = set3[Symbol.iterator]();
    })();
    if (null != guildId) {
      set4.add(guildId);
      const result1 = map4.set(guildId, "success");
    } else {
      error = "success";
      c18 = true;
      error = "success";
      const _Date = Date;
      { type: "success", fetchedAt: null }.fetchedAt = Date.now();
      obj = { type: "success", fetchedAt: null };
    }
    tmp2 = map[Symbol.iterator]();
  },
  CONJURE_PROJECTS_FETCH_FAIL: function handleProjectsFetchFail(guildId) {
    guildId = guildId.guildId;
    if (null == guildId) {
      error = "error";
      error = "error";
      const _Date = Date;
      { type: "error", fetchedAt: null }.fetchedAt = Date.now();
      obj = { type: "error", fetchedAt: null };
    } else {
      const result = map4.set(guildId, "error");
    }
  },
  CONJURE_PARTICIPATING_PROJECTS_MARK: function handleParticipatingProjectsMark(arg0) {
    let flag = false;
    const iter = arg0.projectIds[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp2 = nextResult;
      value = map.get(nextResult);
      let hasItem = null == value;
      if (!hasItem) {
        hasItem = isProjectOwner(tmp5);
      }
      if (!hasItem) {
        hasItem = set2.has(tmp2);
      }
      if (!hasItem) {
        let addResult = set2.add(tmp2);
        flag = true;
      }
      continue;
    }
    return flag;
  },
  CONJURE_MISSING_PROJECTS_CHECK_START: function handleMissingProjectsCheckStart(userId) {
    userId = userId.userId;
    if (userId === userId) {
      return false;
    }
  },
  CONJURE_PROJECT_UPDATE: function handleProjectUpdate(removed) {
    ({ projectId, running, project } = removed);
    if (removed.removed) {
      return false;
    } else {
      if (null != project) {
        const result = map.set(project.id, project);
      } else if (set2.has(projectId)) {
        if (set3.has(projectId) === running) {
          return false;
        }
      }
      set2.add(projectId);
      if (running) {
        set3.add(projectId);
      } else {
        set3.delete(projectId);
      }
    }
  },
  CONJURE_TURN_SETTLED: function handleTurnSettled(projectId) {
    projectId = projectId.projectId;
    if (set2.has(projectId)) {
      return false;
    } else {
      set2.add(projectId);
    }
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    if (0 === set3.size) {
      return false;
    } else {
      set3.clear();
      if (c18) {
        c15 = true;
      }
    }
  },
  CONJURE_PROJECT_LIMIT_FETCH_SETTLE: function handleProjectLimitFetchSettle(maxProjects) {
    maxProjects = maxProjects.maxProjects;
    c20 = true;
    failureCode = maxProjects.failureCode;
  },
  CONJURE_PROJECT_CREATE_SUCCESS: function handleProjectCreateSuccess(project) {
    project = project.project;
    const result = map.set(project.id, project);
    set1.add(project.id);
  },
  CONJURE_PROJECT_UPDATE_SUCCESS: function handleProjectUpdateSuccess(project) {
    project = project.project;
    const result = map.set(project.id, project);
  },
  CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE: function handleProjectIntegrationStatusUpdate(projectId) {
    const result = map1.set(projectId.projectId, projectId.integrationStatus);
  },
  CONJURE_PROJECT_DELETE_START: function handleProjectDeleteStart(projectId) {
    set.add(projectId.projectId);
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    set.delete(projectId);
    map.delete(projectId);
    set1.delete(projectId);
    map1.delete(projectId);
    while (tmp6 !== undefined) {
      let tmp9 = _slicedToArray(tmp7, 2);
      let first = tmp9[0];
      if (tmp9[1] === projectId) {
        let deleteResult4 = map2.delete(first);
      }
      continue;
    }
    if (c9 === projectId) {
      c9 = null;
    }
    map3.delete(projectId);
    set2.delete(projectId);
    set3.delete(projectId);
    tmp6 = map2[Symbol.iterator]();
  },
  CONJURE_PROJECT_DELETE_FAIL: function handleProjectDeleteFail(projectId) {
    return set.delete(projectId.projectId);
  },
  CONJURE_PROJECT_ACCESS_REFUSED: function handleProjectAccessRefused(projectId) {
    projectId = projectId.projectId;
    value = map.get(projectId);
    if (null != value) {
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (value.owner_user_id !== id) {
        map.delete(projectId);
        set3.delete(projectId);
        map1.delete(projectId);
      }
    }
    return false;
  },
  CONJURE_PROJECT_SELECT: function handleProjectSelect(arg0) {
    ({ guildId, projectId } = arg0);
    value = map2.get(guildId);
    if (value == null) {
      value = null;
    }
    if (value === projectId) {
      return false;
    } else if (null == projectId) {
      map2.delete(guildId);
    } else {
      const result = map2.set(guildId, projectId);
    }
  },
  CONJURE_PROJECT_GLOBAL_SELECT: function handleProjectGlobalSelect(projectId) {
    projectId = projectId.projectId;
    if (c9 === projectId) {
      return false;
    } else {
      c9 = projectId;
    }
  },
  CONJURE_PROJECT_GLOBAL_CLEAR: function handleProjectGlobalClear(projectId) {
    if (c9 !== projectId.projectId) {
      return false;
    } else {
      c9 = null;
    }
  },
  CONJURE_PROJECT_LOAD_STATUS: function handleProjectLoadStatus(arg0) {
    ({ projectId, status } = arg0);
    value = map3.get(projectId);
    if (value == null) {
      value = null;
    }
    if (value === status) {
      return false;
    } else if (null == status) {
      map3.delete(projectId);
    } else {
      const result = map3.set(projectId, status);
    }
  }
};
const conjureProjectStore = new ConjureProjectStore(DispatcherDefault, obj);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/ConjureProjectStore.tsx");

export default conjureProjectStore;
export { isProjectOwner };
export function canPublishProject(project) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let tmp3 = project.owner_user_id === id;
  if (!tmp3) {
    tmp3 = ConjureProjectTypes.isProjectGuildCollaborationEnabled(project) && null != project.guild_id && null != project.guild_ids;
    const tmp6 = ConjureProjectTypes.isProjectGuildCollaborationEnabled(project) && null != project.guild_id && null != project.guild_ids;
  }
  return tmp3;
}
export function canRemixProject(project) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let isProjectPublicResult = project.owner_user_id === id;
  if (!isProjectPublicResult) {
    isProjectPublicResult = ConjureProjectTypes.isProjectGuildCollaborationEnabled(project) && null != project.guild_id && null != project.guild_ids;
    const tmp6 = ConjureProjectTypes.isProjectGuildCollaborationEnabled(project) && null != project.guild_id && null != project.guild_ids;
  }
  if (!isProjectPublicResult) {
    isProjectPublicResult = ConjureProjectTypes.isProjectPublic(project);
  }
  return isProjectPublicResult;
}