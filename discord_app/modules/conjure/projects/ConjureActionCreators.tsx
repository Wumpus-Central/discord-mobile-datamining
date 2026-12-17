// discord_app/modules/conjure/projects/ConjureActionCreators.tsx
import BackoffDefault from "../../../../discord_common/js/packages/backoff/Backoff.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import BigFlagUtilsAll from "../../../../discord_common/js/shared/utils/BigFlagUtils.tsx";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import conjureProjectSockets from "../connection/conjureProjectSockets.tsx";
import ConjureWorkerTickets from "../connection/ConjureWorkerTickets.tsx";
import prefetchConjurePreviewFrame from "../preview/prefetchConjurePreviewFrame.tsx";
import conjurePreviewSurface from "../preview/conjurePreviewSurface.tsx";
import createProxyTicket from "../../activities/createProxyTicket.tsx";
import releaseConjurePreviewFrameDefault from "../preview/releaseConjurePreviewFrame.tsx";
import conjureAppInServer from "conjureAppInServer.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import ApplicationWidgetConfigStore from "../../application_widget/ApplicationWidgetConfigStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import ReadStateStore from "../../../stores/ReadStateStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "ConjureProjectStore.tsx";

require = fn;
function listMyProjects() {
  const self = this;
  const apply = closure_20.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_20 = async function _listMyProjects() {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_1 = tmp3;
          closure_0 = tmp13;
          let savesCompleted;
          let body;
          if ("loading" !== ConjureProjectStore.getOwnedProjectsFetchState()) {
            DispatcherDefault.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
            savesCompleted = ConjureProjectStore.getSavesCompleted();
            c2 = 1;
            const HTTP = require("HTTPUtils").HTTP;
            const obj6 = { url: constants.CONJURE_USER_PROJECTS, rejectWithError: true };
            c3 = 2;
            c4 = 1;
            const obj7 = { value: HTTP.get(obj6), done: false };
            return obj7;
          }
        }
      } else {
        if (1 === tmp7) {
          c2 = 0;
          closure_129_1(closure_129_3[12]).dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
          const obj2 = closure_129_1(closure_129_3[12]);
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          body = value.body;
          const obj9 = {
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: body,
            guildId: null,
            savesCompletedAtRequest: savesCompleted,
          };
          closure_129_1(closure_129_3[12]).dispatch(obj9);
          closure_129_22(body.map((id) => id.id));
          (function forgetMissingProjects() {
            const self = this;
            const apply = closure_1_23.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })();
          c2 = 0;
          const obj8 = closure_129_1(closure_129_3[12]);
        }
        tmp13 = closure_129_15;
        if (closure_129_15.isReconnectListPending()) {
          closure_129_19();
        }
      }
      c4 = 3;
    } catch (tmp24) {
      tmp13 = c2;
      if (tmp4 === c2) {
        c4 = tmp2;
        throw tmp24;
      } else {
        c3 = tmp;
      }
    }
  }
};
let closure_21 = async function _listGuildProjects(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp32;
          closure_129_0 = guild_id;
          let savesCompleted;
          let body;
          if ("loading" !== guildProjectsFetchState.getGuildProjectsFetchState(guild_id)) {
            const obj5 = { type: "CONJURE_PROJECTS_FETCH_START", guildId: guild_id };
            DispatcherDefault.dispatch(obj5);
            savesCompleted = guildProjectsFetchState.getSavesCompleted();
            c3 = 1;
            const HTTP = require("HTTPUtils").HTTP;
            const request = { url: constants.CONJURE_PROJECTS, query: null, rejectWithError: true };
            const obj7 = { guild_id };
            request.query = obj7;
            c4 = 2;
            c5 = 1;
            const obj8 = { value: HTTP.get(request), done: false };
            return obj8;
          }
        }
      } else {
        if (1 === tmp7) {
          c3 = 0;
          const obj9 = { type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: closure_129_0 };
          closure_130_1(closure_130_3[12]).dispatch(obj9);
          const obj4 = closure_130_1(closure_130_3[12]);
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          body = value.body;
          const obj10 = {
            type: "CONJURE_PROJECTS_FETCH_SUCCESS",
            projects: body,
            guildId: closure_129_0,
            savesCompletedAtRequest: savesCompleted,
          };
          closure_130_1(closure_130_3[12]).dispatch(obj10);
          closure_130_22(body.map((id) => id.id));
          c3 = 0;
          obj = closure_130_1(closure_130_3[12]);
        }
        c3 = 0;
        c5 = 3;
        const obj11 = { value, done: true };
        return obj11;
      }
      c5 = 3;
    } catch (tmp31) {
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp31;
      } else {
        c4 = tmp;
      }
      tmp32 = c3;
    }
  }
};
function markParticipatingProjects(arr) {
  new Set(ReadStateStore.getResourceIds(ReadStateTypes.CONJURING_PROJECT));
  const found = arr.filter((item) => set.has(item));
  if (found.length > 0) {
    const obj2 = { type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: found };
    DispatcherDefault.dispatch(obj2);
  }
}
let closure_23 = async function _forgetMissingProjects() {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    while (true) {
      c7 = 2;
      let tmp5 = c6;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          let obj4 = { value, done: true };
          return obj4;
        } else {
          closure_3 = tmp;
          closure_2 = tmp2;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          let tmp74 = currentSession();
          closure_130_0 = tmp74;
          let userId = tmp74.userId;
          if (null != userId) {
            if (missingProjectsCheckedUserId.getMissingProjectsCheckedUserId() !== userId) {
              let obj10 = DispatcherDefault;
              let obj7 = { type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId };
              let dispatchResult = obj10.dispatch(obj7);
              resourceIds = resourceIds.getResourceIds(constants.CONJURING_PROJECT);
              _require = resourceIds[Symbol.iterator]();
              if (_require !== undefined) {
                c5 = 1;
                closure_130_1 = tmp45;
                if (null == closure_131_15.getProject(closure_130_1)) {
                  let obj5 = closure_131_0(closure_131_3[14]);
                  if (obj5.isConjureProjectUnread(closure_130_1)) {
                    let obj6 = closure_131_0(closure_131_3[15]);
                    let _Math = Math;
                    c6 = 2;
                    c7 = 1;
                    let obj8 = { value: obj6.sleep(5000 * Math.random()), done: false };
                    return obj8;
                  } else {
                    let tmp55 = closure_131_26(closure_130_1);
                  }
                }
              }
            }
          }
          c7 = 3;
          return { value: "JSON", done: null };
        }
      } else if (1 === tmp5) {
        c5 = 0;
        _require.return();
        throw closure_1_4;
      } else if (2 === tmp5) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          _require.return();
          c7 = 3;
          let obj9 = { value, done: true };
          return obj9;
        } else if (closure_131_25(closure_130_0)) {
          if (null == closure_131_15.getProject(closure_130_1)) {
            closure_130_2 = null;
            c5 = 2;
            c6 = 4;
            c7 = 1;
            let obj11 = { value: closure_131_43(closure_130_1, undefined, closure_130_0), done: false };
            return obj11;
          }
        } else {
          c5 = 0;
          _require.return();
          c7 = 3;
          return { value: "JSON", done: null };
        }
      } else {
        if (3 === tmp5) {
          c5 = 1;
          closure_130_3 = closure_1_4;
          let obj2 = closure_131_0(closure_131_3[16]);
          closure_130_2 = obj2.createFailureStatus(closure_130_3);
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          _require.return();
          c7 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c5 = 1;
        }
        if (closure_131_25(closure_130_0)) {
          if (null == closure_130_2) {
            items = [closure_130_1];
            let tmp33 = closure_131_22(items);
          } else {
            let tmp23 = 403 !== closure_130_2;
            if (tmp23) {
              tmp23 = 404 !== closure_130_2;
            }
            if (!tmp23) {
              let tmp28 = closure_131_26(closure_130_1);
            }
          }
        } else {
          c5 = 0;
          _require.return();
          c7 = 3;
          return { value: "JSON", done: null };
        }
      }
      c5 = 0;
    }
  }
};
function currentSession() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (id == null) {
    id = null;
  }
  return { userId: id, generation: ConjureProjectStore.getSessionGeneration() };
}
function isCurrentSession(generation) {
  let tmp = generation.generation === ConjureProjectStore.getSessionGeneration();
  if (tmp) {
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    tmp = generation.userId === id;
  }
  return tmp;
}
function forgetProject(projectId) {
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId });
}
function resetMissingProjectsOnUserChange() {
  let tmp = null != obj;
  if (tmp) {
    let tmp4 = obj.generation === ConjureProjectStore.getSessionGeneration();
    if (tmp4) {
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (id == null) {
        id = null;
      }
      tmp4 = tmp2.userId === id;
    }
    tmp = tmp4;
    tmp2 = obj;
  }
  if (!tmp) {
    const currentUser1 = UserStore.getCurrentUser();
    let id1;
    if (currentUser1 != null) {
      id1 = currentUser1.id;
    }
    if (id1 == null) {
      id1 = null;
    }
    obj = { userId: id1, generation: ConjureProjectStore.getSessionGeneration() };
    set.clear();
    set1.clear();
    set2.clear();
    closure_27.cancel();
  }
}
function fetchMissingProject() {
  const self = this;
  const apply = closure_36.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_36 = async function _fetchMissingProject(arg0) {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          closure_129_0 = closure_0;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          const tmp40 = currentSession();
          closure_129_2 = tmp40;
          closure_33 = closure_0;
          c4 = 1;
          c5 = 2;
          c6 = 1;
          const obj5 = { value: getProject(closure_0, undefined, tmp40), done: false };
          return obj5;
        }
      } else {
        if (1 === tmp7) {
          c4 = 0;
          closure_129_3 = closure_3;
          closure_129_1 = closure_130_0(closure_130_3[16]).createFailureStatus(closure_129_3);
          const obj2 = closure_130_0(closure_130_3[16]);
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_129_1 = 200;
          c4 = 0;
        }
        closure_130_33 = null;
        let tmp19 = 200 === closure_129_1;
        if (!tmp19) {
          tmp19 = !closure_130_25(closure_129_2);
        }
        if (tmp19) {
          c6 = 3;
          const obj6 = { value: tmp22, done: true };
          return obj6;
        } else {
          if (403 !== closure_129_1) {
            if (404 !== closure_129_1) {
              closure_130_29.delete(closure_129_0);
              let flag = true;
            }
          }
          closure_130_30.add(closure_129_0);
          closure_130_26(closure_129_0);
          flag = false;
        }
      }
    } catch (tmp42) {
      closure_3 = tmp42;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp42;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_37 = async function _fetchMissingConjureProjectNow() {
  c3 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp2;
            closure_1 = tmp3;
            closure_129_0 = projectId;
            closure_129_1 = undefined;
            if ("loading" !== projectLoadStatus.getProjectLoadStatus(projectId)) {
              resetMissingProjectsOnUserChange();
              set2.delete(projectId);
              set.add(projectId);
              const obj5 = { type: "CONJURE_PROJECT_LOAD_STATUS", projectId, status: "loading" };
              DispatcherDefault.dispatch(obj5);
              c3 = 1;
              c4 = 1;
              const obj6 = { value: fetchMissingProject(projectId), done: false };
              return obj6;
            } else {
              c4 = 3;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 !== 2) {
          closure_129_1 = value;
          const obj7 = { type: "CONJURE_PROJECT_LOAD_STATUS", projectId: closure_129_0, status: null };
          let str = null;
          if (closure_129_1) {
            str = "failed";
          }
          obj7.status = str;
          closure_130_1(closure_130_3[12]).dispatch(obj7);
          obj = closure_130_1(closure_130_3[12]);
        }
        c4 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } catch (tmp24) {
        c4 = tmp;
        throw tmp24;
      }
    }
  })();
};
function drainMissingProjects() {
  const self = this;
  const apply = closure_39.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_39 = async function _drainMissingProjects() {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    while (true) {
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          let obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp;
          closure_3 = tmp2;
          closure_131_1 = undefined;
          c32 = true;
          closure_131_0 = [];
          closure_1 = dependencyMap;
          _require = dependencyMap[Symbol.iterator]();
          if (_require === undefined) {
            closure_132_32 = false;
            if (0 !== closure_131_0.length) {
              let failResult = closure_132_27.fail(() => {
                for (const item10005 of closure_1_0) {
                  let addResult = set.add(item10005);
                  continue;
                }
                if (!closure_2_32) {
                  closure_2_38();
                }
              });
            } else {
              let succeedResult = closure_132_27.succeed();
            }
            c8 = 3;
          } else {
            c6 = 1;
            closure_131_1 = tmp12;
            let deleteResult = closure_132_31.delete(closure_131_1);
            if (!closure_132_29.has(closure_131_1)) {
              let addResult = closure_132_29.add(closure_131_1);
              let tmp20 = null == closure_132_15.getProject(closure_131_1);
              closure_2 = tmp20;
              if (tmp20) {
                c7 = 2;
                c8 = 1;
                let obj4 = { value: closure_132_35(closure_131_1), done: false };
                return obj4;
              }
            }
            c6 = 0;
          }
        }
      } else if (1 === tmp5) {
        c6 = 0;
        _require.return();
        throw closure_1_5;
      } else if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c6 = 0;
        _require.return();
        c8 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        closure_2 = value;
      }
      if (closure_2) {
        let arr = closure_131_0.push(closure_131_1);
      }
    }
  }
};
let closure_41 = async function _requestProjectLimit(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          closure_129_0 = closure_0;
          let max_projects = null;
          c3 = 1;
          const HTTP = require("HTTPUtils").HTTP;
          const obj5 = { url: constants.CONJURE_PROJECT_LIMIT, rejectWithError: true };
          c4 = 2;
          c5 = 1;
          const obj6 = { value: HTTP.get(obj5), done: false };
          return obj6;
        }
      } else {
        if (1 === tmp7) {
          c3 = 0;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          max_projects = value.body.max_projects;
          c3 = 0;
        }
        let userId;
        if (closure_130_40 != null) {
          userId = closure_130_40.userId;
        }
        if (userId === closure_129_0) {
          closure_130_40 = null;
        }
        const currentUser = closure_130_11.getCurrentUser();
        let id;
        if (currentUser != null) {
          id = currentUser.id;
        }
        if (id === closure_129_0) {
          const obj7 = { type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: max_projects };
          closure_130_1(closure_130_3[12]).dispatch(obj7);
          const obj2 = closure_130_1(closure_130_3[12]);
        }
        c5 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp29) {
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp29;
      } else {
        c4 = tmp;
      }
    }
  }
};
function getProject() {
  const self = this;
  const apply = closure_44.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_44 = async function _getProject(arg0) {
  closure_0 = arg0;
  closure_2 = arg2;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value, arg2, arg3) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp3;
            closure_4 = tmp2;
            closure_132_0 = closure_0;
            closure_132_1 = signal;
            closure_132_2 = closure_2;
            let tmp27;
            closure_132_3 = undefined;
            let savesCompleted2;
            closure_132_5 = undefined;
            closure_132_3 = startProjectRead(closure_0);
            savesCompleted2 = savesCompleted.getSavesCompleted();
            const HTTP = require("HTTPUtils").HTTP;
            const request = {
              url: Endpoints.CONJURE_PROJECT(closure_0),
              query: null,
              rejectWithError: false,
              signal: null,
            };
            if (null != ticket) {
              const obj4 = { ticket };
              tmp27 = obj4;
            }
            request.query = tmp27;
            request.signal = signal;
            c6 = 1;
            c7 = 1;
            const obj5 = { value: HTTP.get(request), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_132_5 = value;
          let aborted = null;
          if (null != closure_132_2) {
            c7 = 3;
          }
          aborted = undefined;
          if (!tmp14) {
            aborted = closure_132_1.aborted;
          }
          if (true !== aborted) {
            obj = { savesCompletedAtRequest: savesCompleted2 };
            closure_133_47(closure_132_0, closure_132_5.body, closure_132_3, obj);
          }
          tmp14 = closure_132_1 == aborted;
        }
      } catch (tmp28) {
        c7 = tmp;
        throw tmp28;
      }
    }
  })();
};
function startProjectRead(arg0) {
  let obj1 = map1.get(arg0);
  if (obj1 == null) {
    obj1 = { started: 0, applied: 0 };
  }
  obj1.started = obj1.started + 1;
  const result = map1.set(arg0, obj1);
  return obj1.started;
}
function applyProjectRead(projectId, project, applied, arg3) {
  value = map1.get(projectId);
  if (null != value) {
    if (applied >= value.applied) {
      value.applied = applied;
      const project1 = ConjureProjectStore.getProject(projectId);
      const obj2 = { type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: project.project };
      const merged = Object.assign(arg3);
      DispatcherDefault.dispatch(obj2);
      if ("saved" in arg3) {
        project = project.project;
      } else {
        project = ConjureProjectStore.getProject(projectId);
      }
      if (null != project1) {
        if (null != project) {
          const preview_application_id = project1.preview_application_id;
          if (null != preview_application_id) {
            let guild_id = project1.preview_guild_id;
            if (guild_id == null) {
              guild_id = project1.guild_id;
            }
            let guild_id2 = project.preview_guild_id;
            if (guild_id2 == null) {
              guild_id2 = project.guild_id;
            }
            if (!tmp2) {
              releaseConjurePreviewFrameDefault(preview_application_id);
            }
            tmp2 = preview_application_id === project.preview_application_id && guild_id === guild_id2;
          }
        }
      }
      obj = {
        bot_permissions_changed: null,
        integration_installed: null,
        preview_ready: null,
        has_activity: null,
        owner_authorization_revoked: null,
        test_app_authorization_missing: null,
        preview_app_channels: null,
        approvable_bot_permissions: null,
        pending_bot_permissions: null,
        approved_bot_permissions: null,
        removed_bot_permissions: null,
        cover_image: null,
        preview_cover_image: null,
      };
      ({
        bot_permissions_changed: obj.bot_permissions_changed,
        integration_installed: obj.integration_installed,
        preview_ready: obj.preview_ready,
        has_activity: obj.has_activity,
        owner_authorization_revoked: obj.owner_authorization_revoked,
      } = project);
      obj.test_app_authorization_missing = true === project.test_app_authorization_missing;
      ({
        preview_app_channels: obj.preview_app_channels,
        approvable_bot_permissions: obj.approvable_bot_permissions,
        pending_bot_permissions: obj.pending_bot_permissions,
        approved_bot_permissions: obj.approved_bot_permissions,
        removed_bot_permissions: obj.removed_bot_permissions,
        cover_image: obj.cover_image,
        preview_cover_image: obj.preview_cover_image,
      } = project);
      const obj3 = {
        type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
        projectId,
        integrationStatus: obj,
        staleBotPermissions: "clearTimeout",
      };
      DispatcherDefault.dispatch(obj3);
      const tmp9Result = DispatcherDefault;
    }
  }
}
function applyProjectChange(projectId, project) {
  let obj1 = map1.get(projectId);
  if (obj1 == null) {
    obj1 = { started: 0, applied: 0 };
  }
  obj1.started = obj1.started + 1;
  const result = map1.set(projectId, obj1);
  applyProjectRead(projectId, project, obj1.started, { saved: true });
}
let closure_49 = async function _createProject() {
  closure_2 = tmp5;
  closure_1 = tmp2;
  await postProject(closure_0);
  closure_129_0 = value;
  const ws_ticket = closure_129_0.ws_ticket;
  const remix_preview = closure_129_0.remix_preview;
  closure_129_1 = closure_130_6(closure_129_0, closure_130_4);
  closure_130_1(closure_130_3[12]).dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: closure_129_1 });
  return closure_129_1.id;
};
let closure_50 = async function _createRemix() {
  closure_2 = tmp5;
  closure_1 = tmp2;
  await postProject(closure_0);
  closure_129_0 = value;
  const ws_ticket = closure_129_0.ws_ticket;
  const remix_preview = closure_129_0.remix_preview;
  const remix_accepted = closure_129_0.remix_accepted;
  closure_129_1 = closure_130_6(closure_129_0, closure_130_5);
  closure_130_1(closure_130_3[12]).dispatch({ type: "CONJURE_PROJECT_CREATE_SUCCESS", project: closure_129_1 });
  return closure_129_0;
};
function postProject() {
  const self = this;
  const apply = closure_52.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_52 = async function _postProject(arg0) {
  let flags = arg0;
  c6 = 0;
  c7 = 0;
  c5 = 0;
  return (async (arg0) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            let body;
            c5 = 1;
            const HTTP = require("HTTPUtils").HTTP;
            const request = { url: constants.CONJURE_PROJECTS, body: null, rejectWithError: false };
            const obj6 = {};
            const merged = Object.assign(flags);
            flags = flags.flags;
            flags2 = flags;
            if (flags == null) {
              flags2 =
                require("ConjureProjectTypes").ConjureProjectFlags.GUILD_COLLABORATION |
                require("ConjureProjectTypes").ConjureProjectFlags.PUBLIC;
            }
            obj6.flags = flags2;
            request.body = obj6;
            c6 = 2;
            c7 = 1;
            const obj7 = { value: HTTP.post(request), done: false };
            return obj7;
          }
        } else if (1 === tmp7) {
          c5 = 0;
          closure_130_1 = closure_4;
          const result = closure_131_0(closure_131_3[16]).classifyCreateFailure(closure_130_1);
          const obj4 = closure_131_0(closure_131_3[16]);
          const conjureCreateError = new closure_131_0(closure_131_3[16]).ConjureCreateError(
            result,
            closure_131_0(closure_131_3[16]).createFailureStatus(closure_130_1),
          );
          throw conjureCreateError;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          body = value.body;
          if (null != body.ws_ticket) {
            const result1 = closure_131_0(closure_131_3[19]).rememberCreatedProjectTicket(body.id, body.ws_ticket);
            obj = closure_131_0(closure_131_3[19]);
          }
          c5 = 0;
          c7 = 3;
          const obj9 = { value: body, done: true };
          return obj9;
        }
      } catch (tmp41) {
        closure_4 = tmp41;
        if (tmp4 === c5) {
          c7 = tmp2;
          throw tmp41;
        } else {
          c6 = tmp;
        }
      }
    }
  })();
};
let closure_53 = async function _patchProject(arg0) {
  closure_0 = arg0;
  c4 = 0;
  c5 = 0;
  return (async (arg0, value) => {
    closure_3 = tmp2;
    closure_2 = tmp5;
    const HTTP = require("HTTPUtils").HTTP;
    const request = { url: Endpoints.CONJURE_PROJECT(closure_0), body, rejectWithError: false };
    await HTTP.patch(request);
    closure_130_0 = value;
    closure_131_1(closure_131_3[12]).dispatch({
      type: "CONJURE_PROJECT_UPDATE_SUCCESS",
      project: closure_130_0.body,
      saved: true,
    });
    return closure_130_0;
  })();
};
function fetchConjureApplication() {
  const self = this;
  const apply = closure_55.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_55 = async function _fetchConjureApplication(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          let bot;
          c3 = 1;
          c4 = 1;
          const obj5 = { value: require("ApplicationActionCreators").fetchApplication(closure_0), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        bot = value.bot;
        if (null != bot) {
          const obj7 = { type: "USER_UPDATE", user: bot };
          closure_130_1(closure_130_3[12]).dispatch(obj7);
          obj = closure_130_1(closure_130_3[12]);
        }
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp18) {
      c4 = tmp;
      throw tmp18;
    }
  }
};
function refreshPreviewWidgetBranding() {
  const self = this;
  const apply = closure_57.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_57 = async function _refreshPreviewWidgetBranding(arg0) {
  if (c2 === 2) {
    c2 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c2 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else if (null != config.getConfig(closure_0)) {
          currentUser = currentUser.getCurrentUser();
          let id;
          if (currentUser != null) {
            id = currentUser.id;
          }
          let arraySpreadResult = 0;
          arraySpreadResult = dependencyMap;
          items = [require("ApplicationWidgetConfigActions").fetchWidgetConfigs(closure_0, { force: true })];
          arraySpreadResult = arraySpreadResult + 1;
          if (null != id) {
            const items1 = [
              require("UserApplicationIdentityActionCreators").fetchUserApplicationIdentitiesWithProfiles(id),
            ];
            let items2 = items1;
            const obj3 = require("UserApplicationIdentityActionCreators");
          } else {
            items2 = [];
          }
          arraySpreadResult = HermesBuiltin.arraySpread(items2, arraySpreadResult);
          items = Promise.allSettled(items);
          c3 = 1;
          c2 = 1;
          const obj2 = require("ApplicationWidgetConfigActions");
        }
      } else if (arg0 === 1) {
        c2 = 3;
        throw value;
      } else if (arg0 === 2) {
        c2 = 3;
        obj = { value, done: true };
        return obj;
      }
      c2 = 3;
      return { value: "JSON", done: null };
    } catch (tmp16) {
      c2 = tmp;
      throw tmp16;
    }
  }
};
let closure_58 = async function _refreshPreviewApplication(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          project = project.getProject(closure_0);
          let prop;
          if (project != null) {
            prop = project.preview_application_id;
          }
          if (null != prop) {
            items = [fetchConjureApplication(prop), refreshPreviewWidgetBranding(prop)];
            c2 = 1;
            c1 = 1;
            const obj4 = { value: Promise.all(items), done: false };
            return obj4;
          }
        }
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c1 = 3;
        obj = { value, done: true };
        return obj;
      }
      c1 = 3;
      return { value: "JSON", done: null };
    } catch (tmp9) {
      c1 = tmp;
      throw tmp9;
    }
  }
};
function updateProjectSettings() {
  const self = this;
  const apply = closure_60.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_60 = async function _updateProjectSettings() {
  closure_3 = tmp2;
  closure_2 = tmp3;
  closure_130_0 = closure_0;
  closure_130_1 = closure_1;
  const project2 = project.getProject(closure_0);
  await (function patchProject() {
    const self = this;
    const apply = closure_1_53.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  })(closure_0, closure_1);
  closure_130_3 = value;
  let isProjectPublicResult = null != closure_130_1.flags;
  if (isProjectPublicResult) {
    isProjectPublicResult = closure_131_0(closure_131_3[24]).isProjectPublic(closure_130_3.body);
    closure_131_0(closure_131_3[24]);
  }
  if (isProjectPublicResult) {
    let tmp15 = null == project2;
    if (!tmp15) {
      tmp15 = !closure_131_0(closure_131_3[24]).isProjectPublic(project2);
      closure_131_0(closure_131_3[24]);
    }
    isProjectPublicResult = tmp15;
  }
  closure_130_4 = isProjectPublicResult;
  let ok = closure_130_3.ok;
  if (ok) {
    let tmp24 = closure_130_4;
    if (!closure_130_4) {
      tmp24 = true === closure_130_1.share_links_enabled;
    }
    ok = tmp24;
  }
  if (ok) {
    closure_131_0(closure_131_3[28]).prepareShareDemo(closure_130_0);
    closure_131_0(closure_131_3[28]);
  }
  closure_130_5 = closure_130_3.body.preview_application_id;
  closure_131_66(project2, closure_130_3.body);
  let tmp40 = null == closure_130_5;
  if (!tmp40) {
    let tmp43 = null == closure_130_1.name;
    if (tmp43) {
      tmp43 = null == closure_130_1.icon;
    }
    if (tmp43) {
      tmp43 = null == closure_130_1.description;
    }
    if (tmp43) {
      tmp43 = !("cover_image" in closure_130_1);
    }
    tmp40 = tmp43;
  }
  if (!tmp40) {
    closure_131_54(closure_130_5).catch(() => {});
    let tmp56 = null == closure_130_1.name;
    if (tmp56) {
      tmp56 = null == closure_130_1.icon;
    }
    if (!tmp56) {
      closure_131_0(closure_131_3[29]).ignoreErrors(closure_131_56(closure_130_5));
      closure_131_0(closure_131_3[29]);
    }
    closure_131_54(closure_130_5);
  }
  if ("cover_image" in closure_130_1) {
    closure_131_0(closure_131_3[29]).ignoreErrors(closure_131_43(closure_130_0, undefined, closure_131_24()));
    closure_131_0(closure_131_3[29]);
  }
  return closure_130_3;
};
let closure_61 = async function _setConjureProjectServer(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp2;
          closure_2 = tmp3;
          closure_130_0 = closure_0;
          closure_130_1 = undefined;
          const obj4 = { guild_id: preview_guild_id, preview_guild_id };
          c4 = 1;
          c5 = 1;
          const obj5 = { value: updateProjectSettings(closure_0, obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        closure_130_1 = closure_131_45.get(closure_130_0);
        if (null != closure_130_1) {
          closure_130_1.applied = closure_131_46(closure_130_0);
        }
        closure_131_71(closure_130_0);
        c5 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp26) {
      c5 = tmp;
      throw tmp26;
    }
  }
};
let closure_62 = async function _fetchApplicationChannels(arg0) {
  if (c1 === 2) {
    c1 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c1 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          c3 = 1;
          const HTTP = require("HTTPUtils").HTTP;
          const obj4 = { url: Endpoints.CONJURE_APPLICATION_CHANNELS(closure_0), rejectWithError: true };
          c2 = 2;
          c1 = 1;
          const obj5 = { value: HTTP.get(obj4), done: false };
          return obj5;
        }
      } else if (1 === tmp6) {
        c3 = 0;
        c1 = 3;
        const obj6 = { value: [], done: true };
        return obj6;
      } else if (arg0 === 1) {
        c1 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 0;
        c1 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        c3 = 0;
        c1 = 3;
        obj = { value: value.body, done: true };
        return obj;
      }
    } catch (tmp11) {
      if (tmp3 === c3) {
        c1 = tmp2;
        throw tmp11;
      } else {
        c2 = tmp;
      }
    }
  }
};
function deleteProject() {
  const self = this;
  const apply = closure_64.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_64 = async function _deleteProject() {
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp3;
            closure_1 = tmp7;
            closure_129_0 = projectId;
            closure_129_1 = undefined;
            closure_129_2 = undefined;
            const obj4 = { type: "CONJURE_PROJECT_DELETE_START", projectId };
            DispatcherDefault.dispatch(obj4);
            c4 = 1;
            const HTTP = require("HTTPUtils").HTTP;
            const obj6 = { url: Endpoints.CONJURE_PROJECT(projectId), rejectWithError: false };
            c5 = 2;
            c6 = 1;
            const obj7 = { value: HTTP.del(obj6), done: false };
            return obj7;
          }
        } else if (1 === tmp7) {
          c4 = 0;
          closure_129_3 = closure_3;
          const obj8 = { type: "CONJURE_PROJECT_DELETE_FAIL", projectId: closure_129_0 };
          closure_130_1(closure_130_3[12]).dispatch(obj8);
          throw closure_129_3;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          closure_129_1 = value;
          c4 = 0;
          closure_129_2 = closure_130_45.get(closure_129_0);
          if (null != closure_129_2) {
            closure_129_2.applied = closure_130_46(closure_129_0);
          }
          const obj11 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId: closure_129_0 };
          closure_130_1(closure_130_3[12]).dispatch(obj11);
          closure_130_12(closure_129_0);
          c6 = 3;
          const obj12 = { value: closure_129_1, done: true };
          return obj12;
        }
      } catch (tmp31) {
        closure_3 = tmp31;
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp31;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
let closure_65 = async function _makeConjureProjectPersonal(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          importAll = applyProjectChange;
          closure_1 = closure_0;
          const HTTP = require("HTTPUtils").HTTP;
          const obj4 = { url: null, rejectWithError: true };
          const _HermesInternal = HermesInternal;
          obj4.url = "" + Endpoints.CONJURE_PROJECT(closure_0) + "/server";
          c3 = 1;
          c4 = 1;
          const obj5 = { value: HTTP.del(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        importAll(closure_1, value.body);
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp8) {
      c4 = tmp;
      throw tmp8;
    }
  }
};
function releaseReplacedPreviewFrame(preview_application_id, preview_guild_id) {
  if (null != preview_application_id) {
    if (null != preview_guild_id) {
      preview_application_id = preview_application_id.preview_application_id;
      if (null != preview_application_id) {
        let guild_id = preview_application_id.preview_guild_id;
        if (guild_id == null) {
          guild_id = preview_application_id.guild_id;
        }
        let guild_id2 = preview_guild_id.preview_guild_id;
        if (guild_id2 == null) {
          guild_id2 = preview_guild_id.guild_id;
        }
        if (!tmp2) {
          releaseConjurePreviewFrameDefault(preview_application_id);
        }
        tmp2 = preview_application_id === preview_guild_id.preview_application_id && guild_id === guild_id2;
      }
    }
  }
}
let closure_67 = async function _grantConjureDiscordAccess(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          importAll = applyProjectChange;
          closure_1 = closure_0;
          const HTTP = require("HTTPUtils").HTTP;
          const obj4 = { url: null, rejectWithError: true };
          const _HermesInternal = HermesInternal;
          obj4.url = "" + Endpoints.CONJURE_PROJECT(closure_0) + "/discord-mcp-access";
          c3 = 1;
          c4 = 1;
          const obj5 = { value: HTTP.put(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        importAll(closure_1, value.body);
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp8) {
      c4 = tmp;
      throw tmp8;
    }
  }
};
let closure_68 = async function _installConjureProjectForCollaborator(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          importAll = applyProjectChange;
          closure_1 = closure_0;
          const HTTP = require("HTTPUtils").HTTP;
          const obj4 = { url: null, rejectWithError: true };
          const _HermesInternal = HermesInternal;
          obj4.url = "" + Endpoints.CONJURE_PROJECT(closure_0) + "/collaborator-install";
          c3 = 1;
          c4 = 1;
          const obj5 = { value: HTTP.put(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        importAll(closure_1, value.body);
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp8) {
      c4 = tmp;
      throw tmp8;
    }
  }
};
function updateConjureBotPermissions() {
  const self = this;
  const apply = closure_70.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_70 = async function _updateConjureBotPermissions() {
  closure_5 = tmp2;
  closure_133_0 = closure_0;
  closure_133_1 = importDefault;
  const deserializer3 = BigFlagUtilsAll;
  integrationStatus = integrationStatus.getIntegrationStatus(closure_0);
  if (integrationStatus != null) {
    const prop = integrationStatus.approved_bot_permissions;
  }
  c2 = prop;
  if (prop == null) {
    c2 = "0";
  }
  const deserializer = BigFlagUtilsAll;
  const allow = importDefault.allow;
  c3 = allow;
  if (allow == null) {
    c3 = "0";
  }
  const deserializer2 = BigFlagUtilsAll;
  const deny = importDefault.deny;
  c4 = deny;
  if (deny == null) {
    c4 = "0";
  }
  const HTTP = require("HTTPUtils").HTTP;
  const request = { url: Endpoints.CONJURE_PROJECT(closure_0), body: null, rejectWithError: true };
  const obj4 = { approved_bot_permissions: null };
  const deserializeResult = deserializer3.deserialize(c2);
  const deserializeResult1 = deserializer.deserialize(c3);
  BigFlagUtilsAll;
  obj4.approved_bot_permissions = BigFlagUtilsAll.remove(
    BigFlagUtilsAll.add(deserializeResult, deserializeResult1),
    deserializer2.deserialize(c4),
  ).toString();
  request.body = obj4;
  await HTTP.patch(request);
  closure_133_2 = closure_134_45.get(closure_133_0);
  if (null != closure_133_2) {
    closure_133_2.applied = closure_134_46(closure_133_0);
  }
  closure_134_13(closure_133_0, closure_133_1);
  await closure_134_43(closure_133_0);
  return value.body;
};
function refreshConjureInstallState(id) {
  _require = id;
  const project = ConjureProjectStore.getProject(id);
  if (null != project) {
    getProject(id).catch((error) => logger.warn("project refresh failed", { projectId, err: error }));
    const promise = getProject(id);
    obj = require("UserActionCreators");
    const profile = obj.fetchProfile(require("conjureAppInServer").conjureProductionBotUserId(project), {
      withMutualGuilds: true,
    });
    profile.catch((error) => logger.warn("bot server list refresh failed", { projectId, err: error }));
    const obj2 = require("conjureAppInServer");
  }
}
let closure_4 = ["ws_ticket", "remix_preview"];
let closure_5 = ["ws_ticket", "remix_preview", "remix_accepted"];
const ConjureTurnedOffBotPermissionsStore = fn(7901);
({ clearConjureTurnedOffBotPermissions: closure_12, recordConjureBotPermissionsChange: map1 } =
  ConjureTurnedOffBotPermissionsStore);
const Endpoints = fn(1071).Endpoints;
const ReadStateTypes = fn(6186).ReadStateTypes;
const logger = new fn(4).Logger("ConjureActionCreators");
let closure_27 = new BackoffDefault(30000, 300000);
const set = new Set();
const set1 = new Set();
const set2 = new Set();
let c32 = false;
let c33 = null;
const map = new Map();
map1 = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/ConjureActionCreators.tsx");

export function applyPublishedPreview(projectId, project) {
  project = project.project;
  ({ hasActivity, integrationInstalled, botPermissionsChanged } = project);
  const project1 = ConjureProjectStore.getProject(projectId);
  let tmp2 = project;
  if (null != project1) {
    const obj5 = {};
    const merged = Object.assign(project);
    ({
      name: obj2.name,
      flags: obj2.flags,
      collaborator_role_ids: obj2.collaborator_role_ids,
      install_scope: obj2.install_scope,
      guild_id: obj2.guild_id,
    } = project1);
    tmp2 = obj5;
  }
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: tmp2 });
  value = map1.get(projectId);
  if (null != value) {
    let value2 = map1.get(projectId);
    if (value2 == null) {
      value2 = { started: 0, applied: 0 };
    }
    value2.started = value2.started + 1;
    const result = map1.set(projectId, value2);
    value.applied = value2.started;
  }
  if (null != project1) {
    if (null != tmp2) {
      const preview_application_id = project1.preview_application_id;
      if (null != preview_application_id) {
        let guild_id = project1.preview_guild_id;
        if (guild_id == null) {
          guild_id = project1.guild_id;
        }
        let guild_id2 = tmp2.preview_guild_id;
        if (guild_id2 == null) {
          guild_id2 = tmp2.guild_id;
        }
        if (!tmp11) {
          releaseConjurePreviewFrameDefault(preview_application_id);
        }
        tmp11 = preview_application_id === tmp2.preview_application_id && guild_id === guild_id2;
      }
    }
  }
  let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
  if (integrationStatus == null) {
    integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(projectId);
  }
  const obj6 = {};
  const merged1 = Object.assign(integrationStatus);
  let flag;
  if (integrationStatus != null) {
    flag = integrationStatus.owner_authorization_revoked;
  }
  if (flag == null) {
    flag = false;
  }
  obj6.owner_authorization_revoked = flag;
  let flag2;
  if (integrationStatus != null) {
    flag2 = integrationStatus.test_app_authorization_missing;
  }
  if (flag2 == null) {
    flag2 = false;
  }
  obj6.test_app_authorization_missing = flag2;
  obj6.preview_ready = true;
  obj6.has_activity = hasActivity;
  obj6.integration_installed = integrationInstalled;
  obj6.bot_permissions_changed = botPermissionsChanged;
  DispatcherDefault.dispatch({
    type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
    projectId,
    integrationStatus: obj6,
    staleBotPermissions: true,
  });
  const obj7 = {
    type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
    projectId,
    integrationStatus: obj6,
    staleBotPermissions: true,
  };
  const tmp6Result = DispatcherDefault;
}
export { listMyProjects };
export function listGuildProjects() {
  const self = this;
  const apply = closure_21.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function refetchProjectsAfterReconnect() {
  let result = ConjureProjectStore.isReconnectListPending();
  if (result) {
    result = "loading" !== ConjureProjectStore.getOwnedProjectsFetchState();
  }
  if (result) {
    listMyProjects();
  }
}
export { currentSession };
export { isCurrentSession };
export function isConjureProjectUnavailable(c1) {
  let hasItem = set1.has(c1);
  if (hasItem) {
    hasItem = null == ConjureProjectStore.getProject(c1);
  }
  return hasItem;
}
export function isConjureProjectReadDone(arg0) {
  let hasItem = set.has(arg0);
  if (hasItem) {
    hasItem = c33 !== arg0;
  }
  return hasItem;
}
export function loadMissingConjureProjects(items) {
  resetMissingProjectsOnUserChange();
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let hasItem = set.has(nextResult);
    if (hasItem) {
      hasItem = !set1.has(tmp3);
    }
    if (hasItem) {
      hasItem = c33 !== tmp3;
    }
    if (hasItem) {
      hasItem = null == ConjureProjectStore.getProject(tmp3);
    }
    if (hasItem) {
      let deleteResult = set.delete(tmp3);
    }
    if (!set.has(tmp3)) {
      let addResult = set2.add(tmp3);
    }
    continue;
  }
  let pending = c32;
  if (!c32) {
    pending = closure_27.pending;
  }
  if (!pending) {
    drainMissingProjects();
  }
}
export function fetchMissingConjureProjectNow() {
  const self = this;
  const apply = closure_37.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchProjectLimit() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (id == null) {
    id = null;
  }
  if (null != id) {
    if (!ConjureProjectStore.hasFetchedProjectLimit()) {
      let userId;
      if (obj != null) {
        userId = obj.userId;
      }
      if (userId === id) {
        return obj.settled;
      } else {
        const tmp5 = (function requestProjectLimit() {
          const self = this;
          const apply = closure_1_41.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(id);
        obj = { userId: id, settled: tmp5 };
        return tmp5;
      }
    }
  }
  return Promise.resolve();
}
export function prefetchProject(projectId) {
  if (null == obj.getConjureSocket(projectId)) {
    ConjureWorkerTickets.prefetchWorkerTicket(projectId);
    const tmpResult = ConjureWorkerTickets;
  }
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (id == null) {
    id = null;
  }
  const obj2 = { userId: id, generation: ConjureProjectStore.getSessionGeneration() };
  const promise = getProject(projectId, undefined, obj2);
  promise.catch(() => {});
  obj = conjureProjectSockets;
  const result = map.set(projectId, { read: promise, at: Date.now(), session: obj2 });
  const obj3 = { read: promise, at: Date.now(), session: obj2 };
  const result1 = prefetchConjurePreviewFrame.prefetchConjurePreviewFrame(projectId);
  const tmpResult2 = prefetchConjurePreviewFrame;
}
export function takePrefetchedRead(arg0) {
  value = map.get(arg0);
  map.delete(arg0);
  let read = null;
  if (null != value) {
    const session = value.session;
    let tmp5 = session.generation === ConjureProjectStore.getSessionGeneration();
    if (tmp5) {
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (id == null) {
        id = null;
      }
      tmp5 = session.userId === id;
    }
    read = null;
    if (tmp5) {
      const _Date = Date;
      read = null;
      if (Date.now() - value.at < 5000) {
        read = value.read;
      }
    }
  }
  return read;
}
export { getProject };
export function createProject() {
  const self = this;
  const apply = closure_49.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function createRemix() {
  const self = this;
  const apply = closure_50.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function applyRemixPreview(id, remix_preview) {
  DispatcherDefault.dispatch({
    type: "APPLICATION_FETCH_SUCCESS",
    application: remix_preview.application,
    isHydrated: true,
  });
  if (null != remix_preview.proxy_ticket) {
    const obj3 = createProxyTicket;
    const proxy_ticket = remix_preview.proxy_ticket;
    obj3.rememberProxyTicket(
      proxy_ticket,
      remix_preview.application.id,
      conjurePreviewSurface.CONJURE_UNKNOWN_CHANNEL,
      EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL,
    );
  }
  const obj2 = { type: "APPLICATION_FETCH_SUCCESS", application: remix_preview.application, isHydrated: true };
  const obj4 = {
    preview_ready: true,
    has_activity: remix_preview.has_activity,
    preview_app_channels: remix_preview.preview_app_channels,
    integration_installed: false,
    bot_permissions_changed: false,
    owner_authorization_revoked: false,
  };
  DispatcherDefault.dispatch({
    type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
    projectId: id,
    integrationStatus: obj4,
    staleBotPermissions: "clearTimeout",
  });
  const obj5 = {
    type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE",
    projectId: id,
    integrationStatus: obj4,
    staleBotPermissions: "clearTimeout",
  };
  const tmpResult = DispatcherDefault;
  const obj6 = {
    type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE",
    projectId: id,
    publishState: "not_live",
    surface: null,
    previewAppChannels: null,
  };
  let str = null;
  if (remix_preview.has_activity) {
    str = "activity";
  }
  obj6.surface = str;
  obj6.previewAppChannels = remix_preview.preview_app_channels;
  DispatcherDefault.dispatch(obj6);
  const tmpResult2 = DispatcherDefault;
}
export { fetchConjureApplication };
export function refreshPreviewApplication() {
  const self = this;
  const apply = closure_58.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { updateProjectSettings };
export function setConjureProjectServer() {
  const self = this;
  const apply = closure_61.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchApplicationChannels() {
  const self = this;
  const apply = closure_62.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export { deleteProject };
export function deleteProjectInBackground(id, arg1) {
  deleteProject(id).then(() => {}, arg1);
}
export function makeConjureProjectPersonal() {
  const self = this;
  const apply = closure_65.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function grantConjureDiscordAccess() {
  const self = this;
  const apply = closure_67.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function installConjureProjectForCollaborator() {
  const self = this;
  const apply = closure_68.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function approveConjureBotPermissions(id, allow) {
  const project = ConjureProjectStore.getProject(id);
  let guild_id;
  if (project != null) {
    guild_id = project.guild_id;
  }
  let guild = null;
  if (null != guild_id) {
    guild = GuildStore.getGuild(project.guild_id);
  }
  if (null != project) {
    if (null != guild) {
      const result = conjureAppInServer.conjureChangeableBotPermissions(project, guild, allow);
      if (null == result) {
        const _Error = Error;
        const error = new Error("The user can allow none of these permissions");
        let rejectResult = Promise.reject(error);
      } else {
        const obj2 = { allow: result };
        rejectResult = updateConjureBotPermissions(id, obj2);
      }
      return rejectResult;
    }
  }
  return updateConjureBotPermissions(id, { allow });
}
export { updateConjureBotPermissions };
export { refreshConjureInstallState };
export function setSelectedProjectForGuild(guildId, c1) {
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_SELECT", guildId, projectId: importDefault });
}
export function selectGlobalChatProject(c1) {
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_GLOBAL_SELECT", projectId: importDefault });
}
export function clearGlobalChatProject(projectId) {
  DispatcherDefault.dispatch({ type: "CONJURE_PROJECT_GLOBAL_CLEAR", projectId });
}
