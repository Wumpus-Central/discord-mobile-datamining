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
    result = ConjureProjectTypes.isFullConjureProjectRecord(guild_id);
    const tmpResult = ConjureProjectTypes;
  }
  return result;
}
function requestedBeforeLastSave(id, savesCompletedAtRequest) {
  let tmp = null != savesCompletedAtRequest;
  if (tmp) {
    let num = map4.get(id);
    if (num == null) {
      num = 0;
    }
    tmp = savesCompletedAtRequest < num;
  }
  return tmp;
}
function requestedBeforeDelete(id, savesCompletedAtRequest) {
  let tmp = null != savesCompletedAtRequest;
  if (tmp) {
    let num = map5.get(id);
    if (num == null) {
      num = 0;
    }
    tmp = savesCompletedAtRequest < num;
  }
  return tmp;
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
function withNewerUpdatedAt(updated_at, updated_at2) {
  if (null == updated_at2) {
    return updated_at;
  } else {
    const _Date2 = Date;
    const parsed = Date.parse(updated_at2);
    const _Number3 = Number;
    if (Number.isNaN(parsed)) {
      return updated_at;
    } else {
      if (null != updated_at.updated_at) {
        const _Date = Date;
        let _NaN = Date.parse(updated_at.updated_at);
      } else {
        const _Number = Number;
        _NaN = Number.NaN;
      }
      const _Number2 = Number;
      if (Number.isNaN(_NaN)) {
        obj = {};
        const merged = Object.assign(updated_at);
        obj.updated_at = updated_at2;
        let tmp = obj;
      } else {
        tmp = updated_at;
      }
      return tmp;
    }
  }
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
let c17 = 0;
const map4 = new Map();
const map5 = new Map();
let closure_22 = 0;
let c23 = false;
let maxProjects = null;
let c25 = false;
let obj = null;
const set4 = new Set();
const map6 = new Map();
let error = "unattempted";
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
  return c23;
};
prototype["isReconnectListPending"] = function isReconnectListPending() {
  return c15;
};
prototype["getSessionGeneration"] = function getSessionGeneration() {
  return closure_22;
};
prototype["getSavesCompleted"] = function getSavesCompleted() {
  return c17;
};
prototype["getMissingProjectsCheckedUserId"] = function getMissingProjectsCheckedUserId() {
  return userId;
};
prototype["getMaxProjects"] = function getMaxProjects() {
  return maxProjects;
};
prototype["hasFetchedProjectLimit"] = function hasFetchedProjectLimit() {
  return c25;
};
prototype["getProject"] = function getProject(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["findProjectByApplicationId"] = function findProjectByApplicationId(prop) {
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
      let result = ConjureProjectTypes.isProjectGuildCollaborationEnabled(owner_user_id) && null != owner_user_id.guild_id;
      if (result) {
        result = ConjureProjectTypes.isFullConjureProjectRecord(owner_user_id);
        const tmp5Result = ConjureProjectTypes;
      }
      tmp4 = result;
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
prototype["isCreatedProjectPendingList"] = function isCreatedProjectPendingList(arg0) {
  return set1.has(arg0);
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
prototype["getProjectLoadStatus"] = function getProjectLoadStatus(c4) {
  value = map3.get(c4);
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
  let str = map6.get(stateFromStores);
  if (str == null) {
    str = "unattempted";
  }
  return str;
};
prototype["getOwnedProjectsFetchState"] = function getOwnedProjectsFetchState() {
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
    closure_22 = closure_22 + 1;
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
                              if (!c25) {
                                if (0 === map4.size) {
                                  if (0 === map5.size) {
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
    map6.clear();
    obj = null;
    c23 = false;
    error = "unattempted";
    maxProjects = null;
    c25 = false;
    map4.clear();
    map5.clear();
  },
  CONJURE_PROJECTS_FETCH_START: function handleProjectsFetchStart(guildId) {
    guildId = guildId.guildId;
    if (null == guildId) {
      error = "loading";
      c15 = false;
    } else {
      const result = map6.set(guildId, "loading");
    }
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess(arg0) {
    ({ projects, guildId, savesCompletedAtRequest } = arg0);
    set = new Set(projects.map((id) => id.id));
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
    let iter = projects[Symbol.iterator]();
    let nextResult = iter.next();
    while (iter !== undefined) {
      let tmp24 = nextResult;
      if (!requestedBeforeDelete(nextResult.id, savesCompletedAtRequest)) {
        value = map.get(tmp24.id);
        let tmp29 = value;
        let tmp30 = null != value;
        if (tmp30) {
          tmp30 = requestedBeforeLastSave(tmp24.id, savesCompletedAtRequest);
        }
        if (!tmp30) {
          let updated_at;
          if (tmp29 != null) {
            updated_at = tmp29.updated_at;
          }
          let result = map.set(tmp24.id, withNewerUpdatedAt(tmp24, updated_at));
        }
        let deleteResult2 = set1.delete(tmp24.id);
      }
      continue;
    }
    (function syncRunning(projects) {
      const iter = projects[Symbol.iterator]();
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
    })(projects);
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
      const result1 = map6.set(guildId, "success");
    } else {
      c23 = true;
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
      const _Date = Date;
      { type: "error", fetchedAt: null }.fetchedAt = Date.now();
      obj = { type: "error", fetchedAt: null };
    } else {
      const result = map6.set(guildId, "error");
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
    ({ projectId, running, project, updatedAt } = removed);
    if (removed.removed) {
      return false;
    } else {
      if (null != project) {
        value = map.get(project.id);
        let updated_at;
        if (value != null) {
          updated_at = value.updated_at;
        }
        let tmp10 = project;
        if (null != updated_at) {
          const _Date4 = Date;
          const parsed = Date.parse(updated_at);
          const _Number6 = Number;
          tmp10 = project;
          if (!Number.isNaN(parsed)) {
            if (null != project.updated_at) {
              const _Date2 = Date;
              let _NaN2 = Date.parse(project.updated_at);
            } else {
              const _Number3 = Number;
              _NaN2 = Number.NaN;
            }
            const _Number4 = Number;
            if (Number.isNaN(_NaN2)) {
              const obj2 = {};
              const merged = Object.assign(project);
              obj2.updated_at = updated_at;
              let tmp11 = obj2;
            } else {
              tmp11 = project;
            }
            tmp10 = tmp11;
          }
        }
        const result = map.set(project.id, tmp10);
        let flag = true;
      } else {
        const value2 = map.get(projectId);
        flag = false;
        if (null != value2) {
          let tmp2 = value2;
          if (null != updatedAt) {
            const _Date3 = Date;
            const parsed1 = Date.parse(updatedAt);
            const _Number5 = Number;
            tmp2 = value2;
            if (!Number.isNaN(parsed1)) {
              if (null != value2.updated_at) {
                const _Date = Date;
                let _NaN = Date.parse(value2.updated_at);
              } else {
                const _Number = Number;
                _NaN = Number.NaN;
              }
              const _Number2 = Number;
              if (Number.isNaN(_NaN)) {
                obj = {};
                const merged1 = Object.assign(value2);
                obj.updated_at = updatedAt;
                let tmp3 = obj;
              } else {
                tmp3 = value2;
              }
              tmp2 = tmp3;
            }
          }
          flag = false;
          if (tmp2 !== value2) {
            const result1 = map.set(projectId, tmp2);
            flag = true;
          }
        }
      }
      if (!flag) {
        if (set2.has(projectId)) {
          if (set3.has(projectId) === running) {
            return false;
          }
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
  CONJURE_TURN_SETTLED: function handleTurnSettled(arg0) {
    ({ projectId, updatedAt } = arg0);
    let flag = false;
    if (!set2.has(projectId)) {
      set2.add(projectId);
      flag = true;
    }
    value = map.get(projectId);
    let flag2 = flag;
    if (null != value) {
      let tmp7 = value;
      if (null != updatedAt) {
        const _Date2 = Date;
        const parsed = Date.parse(updatedAt);
        const _Number3 = Number;
        tmp7 = value;
        if (!Number.isNaN(parsed)) {
          if (null != value.updated_at) {
            const _Date = Date;
            let _NaN = Date.parse(value.updated_at);
          } else {
            const _Number = Number;
            _NaN = Number.NaN;
          }
          const _Number2 = Number;
          if (Number.isNaN(_NaN)) {
            const obj3 = {};
            const merged = Object.assign(value);
            obj3.updated_at = updatedAt;
            let tmp3 = obj3;
          } else {
            tmp3 = value;
          }
          tmp7 = tmp3;
        }
      }
      flag2 = flag;
      if (tmp7 !== value) {
        const result = map.set(projectId, tmp7);
        flag2 = true;
      }
    }
    return flag2;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    if (0 === set3.size) {
      return false;
    } else {
      set3.clear();
      if (c23) {
        c15 = true;
      }
    }
  },
  CONJURE_PROJECT_LIMIT_FETCH_SETTLE: function handleProjectLimitFetchSettle(maxProjects) {
    maxProjects = maxProjects.maxProjects;
    c25 = true;
  },
  CONJURE_PROJECT_CREATE_SUCCESS: function handleProjectCreateSuccess(project) {
    project = project.project;
    map5.delete(project.id);
    const result = map.set(project.id, project);
    set1.add(project.id);
  },
  CONJURE_PROJECT_UPDATE_SUCCESS: function handleProjectUpdateSuccess(saved) {
    ({ project, savesCompletedAtRequest } = saved);
    let tmp2 = null != savesCompletedAtRequest;
    if (tmp2) {
      let num = map5.get(tmp);
      if (num == null) {
        num = 0;
      }
      tmp2 = savesCompletedAtRequest < num;
    }
    if (!tmp2) {
      let tmp5 = null != savesCompletedAtRequest;
      if (tmp5) {
        let num2 = map4.get(tmp4);
        if (num2 == null) {
          num2 = 0;
        }
        tmp5 = savesCompletedAtRequest < num2;
      }
      if (!tmp5) {
        value = map.get(project.id);
        let updated_at;
        if (value != null) {
          updated_at = value.updated_at;
        }
        let tmp10 = project;
        if (null != updated_at) {
          const _Date2 = Date;
          const parsed = Date.parse(updated_at);
          const _Number3 = Number;
          tmp10 = project;
          if (!Number.isNaN(parsed)) {
            if (null != project.updated_at) {
              const _Date = Date;
              let _NaN = Date.parse(project.updated_at);
            } else {
              const _Number = Number;
              _NaN = Number.NaN;
            }
            const _Number2 = Number;
            if (Number.isNaN(_NaN)) {
              obj = {};
              const merged = Object.assign(project);
              obj.updated_at = updated_at;
              let tmp11 = obj;
            } else {
              tmp11 = project;
            }
            tmp10 = tmp11;
          }
        }
        const result = map.set(project.id, tmp10);
        if (true === saved.saved) {
          const sum = c17 + 1;
          c17 = sum;
          const result1 = map4.set(project.id, sum);
        }
      }
    }
    return false;
  },
  CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE: function handleProjectIntegrationStatusUpdate(projectId) {
    const result = map1.set(projectId.projectId, projectId.integrationStatus);
  },
  CONJURE_PROJECT_DELETE_START: function handleProjectDeleteStart(projectId) {
    set.add(projectId.projectId);
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    if (true !== projectId.forgotten) {
      const sum = c17 + 1;
      c17 = sum;
      const result = map5.set(projectId, sum);
    }
    set.delete(projectId);
    map.delete(projectId);
    set1.delete(projectId);
    map1.delete(projectId);
    while (tmp10 !== undefined) {
      let tmp13 = _slicedToArray(tmp11, 2);
      let first = tmp13[0];
      if (tmp13[1] === projectId) {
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
    tmp10 = map2[Symbol.iterator]();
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
    let result = ConjureProjectTypes.isProjectGuildCollaborationEnabled(project) && null != project.guild_id;
    if (result) {
      result = ConjureProjectTypes.isFullConjureProjectRecord(project);
      const tmp4Result = ConjureProjectTypes;
    }
    tmp3 = result;
  }
  return tmp3;
}
export function canRemixProject(project) {
  const isExternalAppProjectResult = ConjureProjectTypes.isExternalAppProject(project);
  let tmp4 = !isExternalAppProjectResult;
  if (!isExternalAppProjectResult) {
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    let isProjectPublicResult = project.owner_user_id === id;
    if (!isProjectPublicResult) {
      let result = ConjureProjectTypes.isProjectGuildCollaborationEnabled(project) && null != project.guild_id;
      if (result) {
        result = ConjureProjectTypes.isFullConjureProjectRecord(project);
        const tmpResult3 = ConjureProjectTypes;
      }
      isProjectPublicResult = result;
      const tmpResult = ConjureProjectTypes;
    }
    if (!isProjectPublicResult) {
      isProjectPublicResult = ConjureProjectTypes.isProjectPublic(project);
      const tmpResult4 = ConjureProjectTypes;
    }
    tmp4 = isProjectPublicResult;
  }
  return tmp4;
}