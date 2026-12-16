// discord_app/modules/conjure/collaborators/useConjureCollaboratorSettings.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
function existingRoleIds(arr, arr2) {
  if (0 === arr2.length) {
    return arr;
  } else {
    const _Set = Set;
    set = new Set(arr2.map((id) => id.id));
    let found = arr.filter((item) => set.has(item));
    if (found.length === arr.length) {
      found = arr;
    }
    return found;
  }
}
let closure_10 = async function _saveRoleChange(arg0) {
  if (c9 === 2) {
    c9 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj4 = { value, done: true };
      return obj4;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c9 = 2;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          closure_7 = tmp5;
          closure_6 = tmp2;
          closure_134_2 = undefined;
          closure_134_3 = undefined;
          closure_134_0 = closure_0;
          closure_134_1 = closure_1;
          ({ added: closure_134_2, removed: closure_134_3 } = closure_2);
          let project;
          closure_134_5 = undefined;
          closure_134_6 = undefined;
          c8 = 1;
          c9 = 1;
          return { value: "format", done: true };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            project = closure_135_7.getProject(closure_134_0);
            let prop;
            if (project != null) {
              prop = project.collaborator_role_ids;
            }
            closure_3 = prop;
            if (prop == null) {
              closure_3 = [];
            }
            closure_134_5 = closure_135_9(closure_3, closure_135_6.getSortedRoles(closure_134_1));
            closure_4 = 0;
            items = [];
            closure_4 = HermesBuiltin.arraySpread(closure_134_5.filter((item) => !closure_1_3.includes(item)), closure_4);
            closure_4 = HermesBuiltin.arraySpread(closure_134_2.filter((item) => !closure_1_5.includes(item)), closure_4);
            closure_134_6 = items;
            let flag = closure_134_6.length <= closure_135_0(closure_135_2[5]).MAX_PROJECT_COLLABORATOR_ROLES;
            if (flag) {
              let haveSameRoleIdsResult = null != project;
              if (haveSameRoleIdsResult) {
                const collaborator_role_ids = project.collaborator_role_ids;
                closure_5 = collaborator_role_ids;
                if (collaborator_role_ids == null) {
                  closure_5 = [];
                }
                haveSameRoleIdsResult = closure_135_0(closure_135_2[6]).haveSameRoleIds(closure_134_6, closure_5);
                const obj2 = closure_135_0(closure_135_2[6]);
              }
              flag = true;
              if (!haveSameRoleIdsResult) {
                let obj7 = { collaborator_role_ids: closure_134_6.sort() };
                let guild_id;
                if (project != null) {
                  guild_id = project.guild_id;
                }
                if (null == guild_id) {
                  const obj8 = { guild_id: closure_134_1 };
                  let obj9 = obj8;
                } else {
                  obj9 = {};
                }
                const merged = Object.assign(obj9);
                obj7 = closure_135_0(closure_135_2[7]).updateProjectSettings(closure_134_0, obj7);
                c8 = 2;
                c9 = 1;
                const obj3 = closure_135_0(closure_135_2[7]);
              }
            }
          }
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else {
          flag = true;
          if (arg0 === 2) {
            c9 = 3;
            const obj = { value, done: true };
            return obj;
          }
        }
        c9 = 3;
        const obj10 = { value: flag, done: true };
        return obj10;
      }
    } catch (tmp46) {
      c9 = tmp;
      throw tmp46;
    }
  }
};
let set = new Set();
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureCollaboratorSettings.tsx");

export default function useConjureCollaboratorSettings(arg0, guildId) {
  _require = arg0;
  importDefault = guildId;
  let tmp = require("useConjureProjectSettingsDraft")(arg0, guildId, "collaboration");
  ({ isGuildCollaboration, selectedRoleIds } = tmp);
  let saving = tmp.saving;
  ({ selectionError, handleFlagChange } = tmp);
  const handleRoleSelectionChange = tmp.handleRoleSelectionChange;
  const flagsChanged = tmp.flagsChanged;
  const rolesChanged = tmp.rolesChanged;
  const revertCollaboration = tmp.revertCollaboration;
  const submit = tmp.submit;
  const conjureGuildRoles = require("conjureGuildPickerSources").useConjureGuildRoles(guildId);
  items = [conjureGuildRoles, selectedRoleIds];
  const memo = handleRoleSelectionChange.useMemo(() => {
    let tmp = selectedRoleIds;
    if (0 !== conjureGuildRoles.length) {
      const _Set = Set;
      let found = selectedRoleIds.filter((item) => set.has(item));
      if (found.length === selectedRoleIds.length) {
        found = selectedRoleIds;
      }
      tmp = found;
      set = new Set(conjureGuildRoles.map((id) => id.id));
    }
    return tmp;
  }, items);
  let items1 = [conjureGuildRoles, memo];
  const memo1 = handleRoleSelectionChange.useMemo(() => {
    const map = new Map(conjureGuildRoles.map((id) => {
      items = [id.id, id];
      return items;
    }));
    return memo.flatMap((item) => {
      value = map.get(item);
      if (null != value) {
        items = [value];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }, items1);
  const tmp4 = saving(handleRoleSelectionChange.useState(0), 2);
  let current = tmp4[0];
  closure_13 = tmp4[1];
  handleRoleSelectionChange.useRef(0);
  handleRoleSelectionChange.useRef(false);
  const tmp6 = saving(handleRoleSelectionChange.useState(false), 2);
  const first1 = tmp6[0];
  closure_17 = tmp6[1];
  const callback = handleRoleSelectionChange.useCallback((current) => {
    closure_15.current = current;
    closure_17(current);
  }, []);
  const items2 = [arg0];
  const callback1 = handleRoleSelectionChange.useCallback(() => {
    current = ref2.current;
    if (!current) {
      current = set.has(closure_0);
    }
    return current;
  }, items2);
  const tmp10 = saving(handleRoleSelectionChange.useState(null), 2);
  closure_20 = tmp10[1];
  const items3 = [flagsChanged, first1, revertCollaboration, rolesChanged];
  const effect = handleRoleSelectionChange.useEffect(() => {
    let tmp = first1;
    if (!first1) {
      let tmp3 = !flagsChanged;
      if (!flagsChanged) {
        tmp3 = !rolesChanged;
      }
      tmp = tmp3;
    }
    if (!tmp) {
      revertCollaboration();
    }
  }, items3);
  const items4 = [arg0, revertCollaboration, current, saving, callback, submit];
  const effect1 = handleRoleSelectionChange.useEffect(() => {
    closure_0 = async function _save() {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp3;
              set.add(closure_0);
              c3 = 1;
              c1 = 2;
              c4 = 1;
              const obj4 = { value: submit(), done: false };
              return obj4;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            set.delete(closure_0);
            callback(false);
            throw closure_2;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            set.delete(closure_0);
            callback(false);
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            if (null != value) {
              revertCollaboration();
            }
            c3 = 0;
            set.delete(closure_0);
            callback(false);
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp35) {
          closure_2 = tmp35;
          if (tmp4 === c3) {
            c4 = tmp2;
            throw tmp35;
          } else {
            c1 = tmp;
          }
        }
      }
    };
    let tmp = saving;
    if (!saving) {
      tmp = current === ref.current;
    }
    if (!tmp) {
      ref.current = current;
      (function save() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })();
    }
  }, items4);
  const items5 = [handleFlagChange, handleRoleSelectionChange, callback1, memo, selectedRoleIds, callback];
  const callback2 = handleRoleSelectionChange.useCallback((arg0) => {
    if (!callback1()) {
      callback(true);
      closure_20(null);
      handleFlagChange(ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION, arg0);
      if (memo !== selectedRoleIds) {
        handleRoleSelectionChange(tmp11);
      }
      closure_13((arg0) => arg0 + 1);
    }
  }, items5);
  _require = handleFlagChange(function*(arg0) {
    closure_2 = function _save2() {
      let self = this;
      const tmp = handleFlagChange(function*(arg0) {
        if (c5 === 2) {
          c5 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp7 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c5 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp4;
                let tmp9 = closure_0;
                c4 = 2;
                if (closure_0) {
                  c2 = 3;
                  c5 = 1;
                  const obj5 = { value: closure_2_0(10927).queueConjureProjectSave(closure_0, () => (function saveRoleChange() { ... })(closure_0, closure_1, closure_1_1)), done: false };
                  return obj5;
                } else {
                  if (tmp9) {
                    const intl2 = closure_2_0(1114).intl;
                    const obj6 = { max: closure_2_0(5490).MAX_PROJECT_COLLABORATOR_ROLES };
                    closure_1_20(intl2.formatToPlainString(obj4(4451)["dH7+/Z"], obj6));
                  }
                  c4 = 1;
                  c4 = 0;
                  set.delete(closure_0);
                  closure_1_18(false);
                  c5 = 3;
                }
              }
            } else if (1 !== tmp8) {
              if (2 === tmp8) {
                c4 = 1;
                const intl = closure_2_0(1114).intl;
                closure_1_20(intl.string(obj4(4451)["9JPr8h"]));
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                set.delete(closure_0);
                closure_1_18(false);
                c5 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                tmp9 = !value;
              }
            }
            c4 = 0;
            set.delete(closure_0);
            closure_1_18(false);
            throw closure_3;
          } catch (tmp49) {
            closure_3 = tmp49;
            if (tmp5 === c4) {
              c5 = tmp3;
              throw tmp49;
            } else if (tmp2 === tmp51) {
              c2 = tmp2;
            } else {
              c2 = tmp;
            }
          }
        }
      });
      dependencyMap = tmp;
      let apply = tmp.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    if (callback1()) {
      return false;
    }
    callback(true);
    closure_1_20(null);
    revertCollaboration.add(closure_0);
    { added: closure_0.filter((item) => !closure_1_11.includes(item)), removed: memo.filter((item) => !closure_0.includes(item)) };
    function save(arg0) {
      const self = this;
      const apply = closure_2.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    yield handleRoleSelectionChange(closure_0);
    save(value);
    return true;
  });
  const items6 = [guildId, handleRoleSelectionChange, callback1, arg0, memo, callback];
  let obj2 = { collaborationEnabled: isGuildCollaboration, roleIds: memo, roles: memo1, showsManageServerDefault: null, saving: null, error: null, setCollaborationEnabled: null, setRoleIds: null };
  const callback3 = handleRoleSelectionChange.useCallback(function(arg0) {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items6);
  if (isGuildCollaboration) {
    isGuildCollaboration = 0 === memo.length;
  }
  obj2.showsManageServerDefault = isGuildCollaboration;
  if (!saving) {
    saving = first1;
  }
  obj2.saving = saving;
  if (selectionError == null) {
    selectionError = tmp.saveError;
  }
  if (selectionError == null) {
    selectionError = tmp10[0];
  }
  obj2.error = selectionError;
  obj2.setCollaborationEnabled = callback2;
  obj2.setRoleIds = callback3;
  return obj2;
};