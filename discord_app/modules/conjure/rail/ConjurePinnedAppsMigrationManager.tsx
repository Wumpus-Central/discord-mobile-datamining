// discord_app/modules/conjure/rail/ConjurePinnedAppsMigrationManager.tsx
import conjureLegacyPinnedApps from "conjureLegacyPinnedApps.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore.tsx";
import AutomaticLifecycleManager from "../../../lib/AutomaticLifecycleManager.tsx";

require = fn;
let closure_10 = async function _deferNotifyLegacyUpdated() {
  if (c2 === 2) {
    c2 = 3;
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
      c2 = 2;
      if (0 === c1) {
        if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_0 = tmp4;
          c1 = 1;
          c2 = 1;
          const obj4 = { value: Promise.resolve(), done: false };
          return obj4;
        }
      } else if (arg0 === 1) {
        c2 = 3;
        throw value;
      } else if (arg0 === 2) {
        c2 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        closure_128_1(closure_128_2[6]).dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" });
        c2 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp10) {
      c2 = tmp;
      throw tmp10;
    }
  }
};
function migrateLegacyPinnedConjureApps() {
  const id = AuthenticationStore.getId();
  if (null != id) {
    if (UserSettingsProtoStore.hasLoaded(UserSettingsTypes.PRELOADED_USER_SETTINGS)) {
      const legacyPinnedProjectIds = found(7995).getLegacyPinnedProjectIds(id);
      if (0 !== legacyPinnedProjectIds.length) {
        if (
          null == UserSettingsProtoStore.getFullState()[UserSettingsTypes.PRELOADED_USER_SETTINGS].editInfo.protoToSave
        ) {
          c9 = false;
          found = legacyPinnedProjectIds.filter(tmp2(7995).isValidFixed64Id);
          const conjure = UserSettingsProtoStore.settings.conjure;
          let pinnedProjectIds;
          if (conjure != null) {
            pinnedProjectIds = conjure.pinnedProjectIds;
          }
          if (pinnedProjectIds == null) {
            pinnedProjectIds = [];
          }
          const _Math = Math;
          let bound = Math.max(0, tmp2(7995).MAX_PINNED_CONJURE_APPS - pinnedProjectIds.length);
          const found1 = found.filter((item) => !pinnedProjectIds.includes(item));
          if (0 !== found1.slice(0, bound).length) {
            const PreloadedUserSettingsActionCreators = tmp2(5231).PreloadedUserSettingsActionCreators;
            PreloadedUserSettingsActionCreators.updateAsync(
              "conjure",
              async (pinnedProjectIds) => {
                pinnedProjectIds = pinnedProjectIds.pinnedProjectIds;
                const bound = Math.max(0, conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS - pinnedProjectIds.length);
                found = found.filter((item) => !pinnedProjectIds.includes(item));
                const substr = found.slice(0, bound);
                if (0 === substr.length) {
                  return false;
                } else {
                  items = [];
                  HermesBuiltin.arraySpread(substr, HermesBuiltin.arraySpread(pinnedProjectIds, 0));
                  pinnedProjectIds.pinnedProjectIds = items;
                }
              },
              tmp2(5231).UserSettingsDelay.INFREQUENT_USER_ACTION,
            );
          } else {
            const _Set = Set;
            set = new Set(
              legacyPinnedProjectIds.filter((item) => {
                const isValidFixed64IdResult = conjureLegacyPinnedApps.isValidFixed64Id(item);
                let hasItem = !isValidFixed64IdResult;
                if (isValidFixed64IdResult) {
                  hasItem = pinnedProjectIds.includes(item);
                }
                return hasItem;
              }),
            );
            let result = set.size > 0;
            if (result) {
              result = tmp2(7995).removeLegacyPinnedProjectIds(id, set);
              const tmp2Result = tmp2(7995);
            }
            if (result) {
              pinnedProjectIds(572).dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" });
              const obj3 = pinnedProjectIds(572);
            }
          }
        } else {
          c9 = true;
        }
      }
      const obj = found(7995);
    }
  }
}
function deferMigrateForUser() {
  const self = this;
  const apply = closure_13.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_13 = async function _deferMigrateForUser(arg0) {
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
          closure_129_0 = closure_0;
          c3 = 1;
          c4 = 1;
          const obj4 = { value: Promise.resolve(), done: false };
          return obj4;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        if (closure_130_5.getId() === closure_129_0) {
          closure_130_11();
        }
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp15) {
      c4 = tmp;
      throw tmp15;
    }
  }
};
function deferUnpinForUser() {
  const self = this;
  const apply = closure_15.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_15 = async function _deferUnpinForUser() {
  await Promise.resolve();
  let isPinnedResult = closure_132_5.getId() === closure_131_0;
  if (isPinnedResult) {
    isPinnedResult = closure_132_7.isPinned(closure_131_1);
  }
  if (isPinnedResult) {
    let tmp12 = closure_131_2;
    if (closure_131_2) {
      const project = closure_132_6.getProject(closure_131_1);
      let install_scope;
      if (project != null) {
        install_scope = project.install_scope;
      }
      tmp12 = "user" === install_scope;
    }
    if (!tmp12) {
      const result = closure_132_0(closure_132_2[9]).unpinConjureAppFromRail(closure_131_1);
      closure_132_0(closure_132_2[9]);
    }
  }
  await "JSON";
  closure_3 = tmp2;
  closure_131_0 = closure_0;
  closure_131_1 = closure_1;
  let flag = closure_2;
  if (closure_2 === undefined) {
    flag = false;
  }
  closure_131_2 = flag;
  return "formatToPlainString";
};
function handlePostConnectionOpen() {
  const id = AuthenticationStore.getId();
  let tmp2 = null != id;
  if (tmp2) {
    tmp2 = 0 !== conjureLegacyPinnedApps.getLegacyPinnedProjectIds(id).length;
  }
  if (tmp2) {
    deferMigrateForUser(id);
  }
}
function handleUserSettingsProtoUpdate(local) {
  if (true !== local.local) {
    if (true !== local.partial) {
      if (local.settings.type === UserSettingsTypes.PRELOADED_USER_SETTINGS) {
        const id = AuthenticationStore.getId();
        if (null != id) {
          const legacyPinnedProjectIds = pinnedProjectIds(7995).getLegacyPinnedProjectIds(id);
          if (0 !== legacyPinnedProjectIds.length) {
            const conjure = local.settings.proto.conjure;
            pinnedProjectIds = undefined;
            if (conjure != null) {
              pinnedProjectIds = conjure.pinnedProjectIds;
            }
            if (pinnedProjectIds == null) {
              pinnedProjectIds = [];
            }
            const _Set = Set;
            set = new Set(
              legacyPinnedProjectIds.filter((item) => {
                const isValidFixed64IdResult = conjureLegacyPinnedApps.isValidFixed64Id(item);
                let hasItem = !isValidFixed64IdResult;
                if (isValidFixed64IdResult) {
                  hasItem = pinnedProjectIds.includes(item);
                }
                return hasItem;
              }),
            );
            let result = set.size > 0;
            if (result) {
              result = tmp15(7995).removeLegacyPinnedProjectIds(id, set);
              const tmp15Result = tmp15(7995);
            }
            if (result) {
              (function deferNotifyLegacyUpdated() {
                const self = this;
                const apply = closure_1_10.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              })();
            }
            if (c9) {
              c9 = false;
              if (tmp15Result2.getLegacyPinnedProjectIds(id).length > 0) {
                deferMigrateForUser(id);
              }
              tmp15Result2 = tmp15(7995);
            }
          }
          const obj3 = pinnedProjectIds(7995);
        }
      }
    }
  }
}
function handleProjectDelete(projectId) {
  projectId = projectId.projectId;
  if (true !== projectId.forgotten) {
    if (ConjurePinnedAppsStore.isPinned(projectId)) {
      const id = AuthenticationStore.getId();
      if (null != id) {
        deferUnpinForUser(id, projectId);
      }
    }
  }
}
function handleProjectUpdate(project) {
  project = project.project;
  if (null != project) {
    if ("user" !== project.install_scope) {
      if (ConjurePinnedAppsStore.isPinned(project.id)) {
        const id = AuthenticationStore.getId();
        if (null != id) {
          deferUnpinForUser(id, project.id, true);
        }
      }
    }
  }
}
const UserSettingsTypes = fn(1081).UserSettingsTypes;
let c9 = false;
const prototype = function ConjurePinnedAppsMigrationManager() {
  const applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  applyArgumentsResult.actions = {
    CONJURE_PROJECT_DELETE_SUCCESS: handleProjectDelete,
    CONJURE_PROJECT_UPDATE: handleProjectUpdate,
    CONJURE_PROJECT_UPDATE_SUCCESS: handleProjectUpdate,
    POST_CONNECTION_OPEN: handlePostConnectionOpen,
    USER_SETTINGS_PROTO_UPDATE: handleUserSettingsProtoUpdate,
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {}
const prototype1 = new prototype();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/rail/ConjurePinnedAppsMigrationManager.tsx");

export default prototype1;
export { migrateLegacyPinnedConjureApps };
