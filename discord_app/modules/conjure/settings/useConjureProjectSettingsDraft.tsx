// discord_app/modules/conjure/settings/useConjureProjectSettingsDraft.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
let closure_7 = { mask: 0, value: 0 };
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureProjectSettingsDraft.tsx");

export default function useConjureProjectSettingsDraft(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  let str = arg2;
  if (arg2 === undefined) {
    str = "all";
  }
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  const saveTimeoutMs = obj.saveTimeoutMs;
  let changes;
  c10 = undefined;
  closure_11 = undefined;
  c12 = undefined;
  let iter;
  closure_14 = undefined;
  let selectedRoleIds;
  closure_16 = undefined;
  closure_17 = undefined;
  let first1;
  closure_19 = undefined;
  let first2;
  closure_21 = undefined;
  c22 = undefined;
  c23 = undefined;
  closure_24 = undefined;
  closure_25 = undefined;
  c26 = undefined;
  c27 = undefined;
  closure_28 = undefined;
  closure_29 = undefined;
  let trimmed;
  c31 = undefined;
  let num2;
  closure_33 = undefined;
  closure_34 = undefined;
  closure_35 = undefined;
  let roleIds;
  closure_37 = undefined;
  closure_38 = undefined;
  let changed;
  let changed2;
  let setIcon;
  let setDescription;
  let setChecked;
  let setChecked2;
  let shareLinksEnabled2;
  let callback6;
  items = [changes];
  let items1 = [arg0];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(closure_0),
    items1,
  );
  let obj2 = require("initialize");
  const conjureLiveReloadSetting = require("useConjureLiveReloadSetting").useConjureLiveReloadSetting(arg0);
  const save = conjureLiveReloadSetting.save;
  const tmp6 = require("useConjureAppIdentityDraft")(arg0, "collaboration" !== str);
  changes = tmp6.changes;
  const commit = tmp6.commit;
  let obj3 = require("useConjureLiveReloadSetting");
  const tmp5 = importDefault;
  const conjureRequireHostApprovalSetting = require("ConjureHostApproval").useConjureRequireHostApprovalSetting(arg0);
  const save2 = conjureRequireHostApprovalSetting.save;
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.collaborator_role_ids;
  }
  if (prop == null) {
    prop = [];
  }
  let str2;
  if (stateFromStores != null) {
    str2 = stateFromStores.name;
  }
  if (str2 == null) {
    str2 = "";
  }
  let obj4 = require("ConjureHostApproval");
  [tmp10, c10] = stateFromStores(save.useState(str2), 2);
  const tmp11 = stateFromStores(save.useState(null), 2);
  closure_11 = tmp12;
  const tmp9 = stateFromStores(save.useState(str2), 2);
  [str3, c12] = stateFromStores(save.useState(tmp10), 2);
  const tmp15 = stateFromStores(save.useState(commit), 2);
  iter = tmp15[0];
  closure_14 = tmp16;
  const tmp17 = stateFromStores(
    save.useState(() => {
      items = [...prop];
      return items;
    }),
    2,
  );
  selectedRoleIds = tmp17[0];
  closure_16 = tmp18;
  const tmp19 = tmp5(str[8])(arg0);
  closure_17 = tmp19;
  const memo = obj5.useMemo(() => closure_0(str[9]).conjureSharingOptions(), []);
  const tmp21 = stateFromStores(save.useState(null), 2);
  first1 = tmp21[0];
  closure_19 = tmp23;
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let tmp25 = null;
  if ("guild" === install_scope) {
    let guild_id = stateFromStores.guild_id;
    if (guild_id == null) {
      guild_id = null;
    }
    tmp25 = guild_id;
  }
  const tmp8Result = stateFromStores(save.useState(tmp25), 2);
  if (tmp25 !== tmp8Result[0]) {
    tmp8Result[1](tmp25);
    tmp16(tmp14);
    const items2 = [];
    HermesBuiltin.arraySpread(prop, 0);
    tmp18(items2);
    tmp23(null);
    tmp12(null);
  }
  const tmp8Result7 = stateFromStores(save.useState(false), 2);
  first2 = tmp8Result7[0];
  closure_21 = tmp8Result7[1];
  const tmp13 = stateFromStores(save.useState(tmp10), 2);
  tmp14 = commit;
  [tmp39, c22] = stateFromStores(save.useState(null), 2);
  const tmp8Result8 = stateFromStores(save.useState(null), 2);
  [tmp41, c23] = stateFromStores(save.useState(null), 2);
  const tmp8Result10 = stateFromStores(save.useState(null), 2);
  closure_24 = tmp8Result10[1];
  closure_25 = obj5.useRef(0);
  const tmp8Result9 = stateFromStores(save.useState(null), 2);
  [tmp44, c26] = stateFromStores(save.useState(null), 2);
  const tmp8Result11 = stateFromStores(save.useState(null), 2);
  [tmp46, c27] = stateFromStores(save.useState(false), 2);
  closure_28 = obj5.useRef(null);
  closure_29 = obj5.useRef(false);
  trimmed = str3.trim();
  let tmp50 = tmp49;
  if (null != stateFromStores && "guild" === stateFromStores.install_scope) {
    tmp50 = null != arg1;
  }
  if ("all" === str) {
    c31 = -1;
    let first3 = null;
    if (tmp51) {
      first3 = tmp11[0];
    }
    num2 = undefined;
    if (first3 != null) {
      num2 = first3.flags;
    }
    if (num2 == null) {
      let flags;
      if (stateFromStores != null) {
        flags = stateFromStores.flags;
      }
      num2 = flags;
    }
    if (num2 == null) {
      num2 = 0;
    }
    closure_33 = tmp55;
    const conjureProjectAccessSettings = tmp(tmp2[11]).getConjureProjectAccessSettings(tmp55);
    let isGuildCollaboration = conjureProjectAccessSettings.isGuildCollaboration;
    let shareLinksEnabled = first1;
    if (first1 == null) {
      shareLinksEnabled = tmp19.shareLinksEnabled;
    }
    let str4 = "public";
    if (!conjureProjectAccessSettings.isPublic) {
      let tmp57 = null;
      if (null != shareLinksEnabled) {
        let str5 = "collaborators";
        if (shareLinksEnabled) {
          str5 = "link";
        }
        tmp57 = str5;
      }
      str4 = tmp57;
    }
    let tmp58 = tmp48;
    if (tmp48) {
      tmp58 = null != first1;
    }
    if (tmp58) {
      tmp58 = first1 !== tmp19.shareLinksEnabled;
    }
    closure_34 = tmp58;
    closure_35 = tmp59;
    roleIds = undefined;
    if (first3 != null) {
      roleIds = first3.roleIds;
    }
    if (roleIds == null) {
      roleIds = prop;
    }
    let tmp61 = tmp48;
    if (tmp48) {
      tmp61 = (tmp55 ^ num2) & -1;
    }
    closure_37 = tmp61;
    let tmp62 = "without_collaboration" !== str && tmp50;
    if (tmp62) {
      tmp62 = !tmp(tmp2[12]).haveSameRoleIds(selectedRoleIds, roleIds);
      const tmpResult2 = tmp(tmp2[12]);
    }
    closure_38 = tmp62;
    changed = tmp59;
    if (!(null != stateFromStores && trimmed !== tmp10)) {
      changed = tmp61;
    }
    if (!changed) {
      changed = tmp58;
    }
    if (!changed) {
      changed = tmp62;
    }
    if (!changed) {
      changed = tmp6.changed;
    }
    changed2 = changed;
    if (!changed) {
      changed2 = conjureLiveReloadSetting.changed;
    }
    if (!changed2) {
      changed2 = conjureRequireHostApprovalSetting.changed;
    }
    setIcon = tmp6.setIcon;
    setDescription = tmp6.setDescription;
    setChecked = conjureLiveReloadSetting.setChecked;
    setChecked2 = conjureRequireHostApprovalSetting.setChecked;
    const items3 = [setIcon];
    const items4 = [setDescription];
    const callback = obj5.useCallback((channelId) => {
      setIcon(channelId);
      closure_24(null);
    }, items3);
    const callback1 = obj5.useCallback((description) => {
      setDescription(description);
      closure_24(null);
    }, items4);
    const items5 = [num2];
    const callback2 = obj5.useCallback((arg0) => {
      _undefined(arg0);
      _undefined2(null);
      closure_24(null);
    }, []);
    shareLinksEnabled2 = tmp19.shareLinksEnabled;
    const items6 = [num2, shareLinksEnabled2];
    const callback3 = obj5.useCallback((arg0, arg1) => {
      closure_0 = arg0;
      closure_1 = arg1;
      closure_14((value) => {
        value = value.value;
        if (closure_1) {
          let tmp3 = value | closure_0;
        } else {
          tmp3 = value & ~closure_0;
        }
        return { mask: (value.mask & ~closure_0) | ((tmp3 ^ num2) & closure_0), value: tmp3 };
      });
      _undefined3(null);
      closure_24(null);
    }, items5);
    const items7 = [setChecked];
    const callback4 = obj5.useCallback((arg0) => {
      closure_0 = arg0;
      closure_14((value) => {
        const PUBLIC = ConjureProjectTypes.ConjureProjectFlags.PUBLIC;
        if ("public" === closure_0) {
          let tmp2 = value.value | PUBLIC;
        } else {
          tmp2 = value.value & ~PUBLIC;
        }
        return { mask: (value.mask & ~PUBLIC) | ((tmp2 ^ num2) & PUBLIC), value: tmp2 };
      });
      let tmp3 = null;
      if ("public" !== arg0) {
        tmp3 = null;
        if (("link" === arg0) !== shareLinksEnabled2) {
          tmp3 = tmp4;
        }
      }
      closure_19(tmp3);
      closure_24(null);
    }, items6);
    const callback5 = obj5.useCallback((arg0) => {
      setChecked(arg0);
      closure_24(null);
    }, items7);
    const items8 = [arg1, stateFromStores];
    callback6 = obj5.useCallback(
      saveTimeoutMs(function* () {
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
            return { value: "IconComponent", done: "IconComponent" };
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
                closure_1 = tmp3;
                closure_0 = tmp7;
                closure_128_0 = undefined;
                closure_128_1 = undefined;
                if (null != stateFromStores) {
                  if (null != closure_1) {
                    if (null != stateFromStores.preview_application_id) {
                      if (ref.current !== closure_1) {
                        if (
                          !obj13.approvesConjureProjectPermissions(
                            integrationStatus.getIntegrationStatus(stateFromStores.id),
                          )
                        ) {
                          if (ref2.current) {
                            c5 = 3;
                            return { value: false, done: true };
                          } else {
                            ref2.current = true;
                            _undefined(true);
                            c3 = 1;
                            c4 = 2;
                            c5 = 1;
                            const obj5 = {
                              value: closure_0(tmp63[14]).fetchConjureAppInGuild(stateFromStores, closure_1),
                              done: false,
                            };
                            return obj5;
                          }
                        }
                        obj13 = closure_0(tmp63[13]);
                      }
                    }
                  }
                }
                c5 = 3;
                return { value: true, done: true };
              }
            } else if (1 === tmp7) {
              c3 = 0;
              closure_129_29.current = false;
              closure_129_27(false);
              throw tmp63;
            } else if (2 === tmp7) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                closure_129_29.current = false;
                closure_129_27(false);
                c5 = 3;
                const obj7 = { value, done: true };
                return obj7;
              } else {
                closure_128_0 = value;
                if (false !== closure_128_0) {
                  if (true === closure_128_0) {
                    closure_129_28.current = closure_129_1;
                  }
                  c3 = 0;
                  closure_129_29.current = false;
                  closure_129_27(false);
                  c5 = 3;
                  return { value: true, done: true };
                } else {
                  c4 = 3;
                  c5 = 1;
                  const obj8 = {
                    value: closure_0(tmp63[15]).requestConjureInstallConsent(closure_129_4.id, closure_129_1),
                    done: false,
                  };
                  return obj8;
                }
              }
            } else if (3 === tmp7) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                closure_129_29.current = false;
                closure_129_27(false);
                c5 = 3;
                const obj10 = { value, done: true };
                return obj10;
              } else {
                c4 = 4;
                c5 = 1;
                const obj11 = {
                  value: closure_0(tmp63[14]).fetchConjureAppInGuild(closure_129_4, closure_129_1),
                  done: false,
                };
                return obj11;
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_29.current = false;
              closure_129_27(false);
              c5 = 3;
              const obj12 = { value, done: true };
              return obj12;
            } else {
              closure_128_1 = tmp71;
              if (closure_128_1) {
                closure_129_28.current = closure_129_1;
              }
              c3 = 0;
              closure_129_29.current = false;
              closure_129_27(false);
              c5 = 3;
              const obj = { value: closure_128_1, done: true };
              return obj;
            }
          } catch (tmp63) {
            if (tmp4 === c3) {
              c5 = tmp2;
              throw tmp63;
            } else {
              c4 = tmp;
            }
          }
        }
      }),
      items8,
    );
    _require = saveTimeoutMs(function* (arg0) {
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
          return { value: "IconComponent", done: "IconComponent" };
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
              closure_1 = tmp7;
              closure_129_0 = closure_0;
              if (closure_0.length > closure_0(str[10]).MAX_PROJECT_COLLABORATOR_ROLES) {
                const intl = closure_0(tmp29[16]).intl;
                const obj4 = { max: closure_0(tmp29[10]).MAX_PROJECT_COLLABORATOR_ROLES };
                _undefined3(intl.formatToPlainString(closure_1(tmp29[17])["dH7+/Z"], obj4));
                c5 = 3;
                return { value: false, done: true };
              } else {
                c3 = 1;
                if (closure_0.some((item) => !closure_1_15.includes(item))) {
                  c4 = 2;
                  c5 = 1;
                  const obj5 = { value: callback6(), done: false };
                  return obj5;
                }
              }
            }
          } else if (1 === tmp7) {
            c3 = 0;
            c5 = 3;
            return { value: false, done: true };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else if (!value) {
            c3 = 0;
            c5 = 3;
            return { value: false, done: true };
          }
          c3 = 0;
          closure_1_16(closure_129_0);
          _undefined3(null);
          closure_1_24(null);
          c5 = 3;
          return { value: true, done: true };
        } catch (tmp21) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp21;
          } else {
            c4 = tmp;
          }
        }
      }
    });
    const items9 = [callback6, selectedRoleIds];
    const items10 = [roleIds];
    const callback7 = obj5.useCallback(function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }, items9);
    const items11 = [setChecked2];
    const callback8 = obj5.useCallback(() => {
      closure_14(closure_7);
      items = [...roleIds];
      closure_16(items);
      _undefined3(null);
    }, items10);
    const callback9 = obj5.useCallback((arg0) => {
      setChecked2(arg0);
      _undefined4(null);
    }, items11);
    const items12 = [
      commit,
      iter,
      (num2 & ~iter.mask) | (iter.value & iter.mask),
      tmp61,
      arg1,
      changed2,
      changes,
      null != stateFromStores && trimmed !== tmp10,
      -1,
      stateFromStores,
      arg0,
      changed,
      tmp62,
      save2,
      save,
      saveTimeoutMs,
      first2,
      str,
      selectedRoleIds,
      tmp19,
      tmp58,
      first1,
      trimmed,
    ];
    const obj6 = {
      iconURL: null,
      description: null,
      liveReload: null,
      hostApproval: null,
      name: null,
      nameError: null,
      nameChanged: null,
      sharingMode: null,
      sharingOptions: null,
      canChangeSharing: null,
      isGuildCollaboration: null,
      selectedRoleIds: null,
      showsManageServerDefault: null,
      supportsVisibility: null,
      supportsCollaboration: null,
      supportsCollaboratorRoles: null,
      checkingAppInGuild: null,
      saving: null,
      selectionError: null,
      saveError: null,
      experimentalError: null,
      canSave: null,
      handleIconChange: null,
      handleNameChange: null,
      handleDescriptionChange: null,
      handleFlagChange: null,
      handleSharingModeChange: null,
      handleLiveReloadChange: null,
      handleRoleSelectionChange: null,
      flagsChanged: null,
      rolesChanged: null,
      revertCollaboration: null,
      ensureAppInGuild: null,
      handleRequireHostApprovalChange: null,
      submit: null,
    };
    ({ iconURL: obj8.iconURL, description: obj8.description } = tmp6);
    obj6.liveReload = conjureLiveReloadSetting;
    obj6.hostApproval = conjureRequireHostApprovalSetting;
    obj6.name = str3;
    obj6.nameError = tmp39;
    obj6.nameChanged = null != stateFromStores && trimmed !== tmp10;
    obj6.sharingMode = str4;
    obj6.sharingOptions = memo;
    let tmp75 = tmp48;
    const callback10 = obj5.useCallback(
      saveTimeoutMs(function* () {
        if (c6 === 2) {
          c6 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp8 === 3) {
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
                closure_129_1 = undefined;
                closure_129_2 = undefined;
                closure_129_3 = undefined;
                closure_129_4 = undefined;
                value = undefined;
                closure_129_0 = function _saveRecord() {
                  const self = this;
                  const tmp = saveTimeoutMs(function* () {
                    closure_2 = tmp2;
                    project = project.getProject(closure_0);
                    closure_0 = project;
                    if (project == null) {
                      closure_0 = c4;
                    }
                    if ("all" === closure_2) {
                      let tmp14 = closure_1_33;
                    } else {
                      let flags;
                      if (tmp8 != null) {
                        flags = tmp8.flags;
                      }
                      let guild_id = flags;
                      if (flags == null) {
                        guild_id = 0;
                      }
                      tmp14 = (guild_id & ~closure_1_31) | (closure_1_33 & closure_1_31);
                    }
                    closure_130_0 = tmp14;
                    const obj5 = {};
                    const merged = Object.assign(closure_1_6);
                    if (closure_1_35) {
                      obj5.name = name;
                    }
                    let tmp20 = closure_1_37;
                    if (closure_1_37) {
                      obj5.flags = tmp14;
                    }
                    if (closure_1_34) {
                      obj5.share_links_enabled = share_links_enabled;
                    }
                    let tmp23 = closure_1_38;
                    if (closure_1_38) {
                      items = [];
                      HermesBuiltin.arraySpread(closure_1_15, 0);
                      obj5.collaborator_role_ids = items.sort();
                    }
                    if (tmp20) {
                      tmp20 = tmp14 & closure_1_31 & closure_2_0(5426).ConjureProjectFlags.GUILD_COLLABORATION;
                    }
                    if (closure_0 != null) {
                      guild_id = tmp8.guild_id;
                    }
                    let tmp32 = null == guild_id;
                    if (tmp32) {
                      tmp32 = null != guild_id;
                    }
                    if (tmp32) {
                      if (!tmp23) {
                        tmp23 = tmp20;
                      }
                      tmp32 = tmp23;
                    }
                    if (tmp32) {
                      obj5.guild_id = guild_id;
                    }
                    yield closure_2_0(7813).updateProjectSettings(closure_0, obj5);
                    return closure_130_0;
                  });
                  closure_0 = tmp;
                  const apply = tmp.apply;
                  if (typeof apply === "unknown") {
                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                  } else {
                    applyArgumentsResult = apply(self, arguments);
                  }
                  return applyArgumentsResult;
                };
                if (null != stateFromStores) {
                  if (changed2) {
                    if (!first2) {
                      let result = null;
                      if (closure_35) {
                        result = _null(tmp4[18]).conjureProjectNameError(trimmed);
                        const obj4 = _null(tmp4[18]);
                      }
                      if (null != result) {
                        _undefined2(result);
                        c6 = 3;
                        return { value: "project", done: true };
                      } else {
                        closure_21(true);
                        closure_24(null);
                        _undefined4(null);
                        const sum = ref.current + 1;
                        ref.current = sum;
                        closure_129_1 = sum;
                        c4 = 2;
                        if (changed) {
                          const result1 = _null(tmp4[20]).queueConjureProjectSave(closure_0, function saveRecord() {
                            const self = this;
                            const apply = closure_0.apply;
                            if (typeof apply === "unknown") {
                              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                            } else {
                              applyArgumentsResult = apply(self, arguments);
                            }
                            return applyArgumentsResult;
                          });
                          closure_129_2 = result1;
                          let obj5 = _null(tmp4[20]);
                          _null = saveTimeoutMs;
                          if (saveTimeoutMs == null) {
                            _null = null;
                          }
                          c5 = 3;
                          c6 = 1;
                          const obj7 = { value: _null(tmp4[21]).awaitConjureSaveAnswer(result1, _null), done: false };
                          return obj7;
                        }
                      }
                    }
                  }
                }
                c6 = 3;
                return { value: null, done: true };
              }
            } else if (1 === tmp9) {
              c4 = 0;
              closure_130_21(false);
              throw closure_3;
            } else if (2 === tmp9) {
              c4 = 1;
              const intl2 = _null(tmp4[16]).intl;
              closure_130_24(intl2.string(tmp6(tmp4[17])["9JPr8h"]));
              c4 = 0;
              closure_130_21(false);
              c6 = 3;
              return { value: "project", done: true };
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              closure_130_21(false);
              c6 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              closure_129_3 = value;
              if (closure_129_3.answered) {
                value = closure_129_3.value;
                closure_130_10(closure_130_30);
                const obj9 = { flags: value, roleIds: null };
                items = [];
                HermesBuiltin.arraySpread(closure_130_15, 0);
                obj9.roleIds = items;
                closure_130_11(obj9);
                closure_130_14(commit);
                if (null != closure_130_18) {
                  closure_130_17.setShareLinksEnabled(closure_130_18);
                }
                closure_130_19(null);
                closure_130_7();
              } else {
                const items1 = [];
                HermesBuiltin.arraySpread(closure_130_15, 0);
                closure_129_4 = items1;
                const result2 = _null(tmp4[21]).handleLateConjureSave(closure_129_2, (flags) => {
                  if (ref.current === closure_1_1) {
                    closure_2_10(trimmed);
                    const obj = { flags, roleIds };
                    closure_2_11(obj);
                    closure_2_14((arg0) => {
                      let tmp = arg0;
                      if (arg0 === closure_1_13) {
                        tmp = closure_2_7;
                      }
                      return tmp;
                    });
                    if (null != first1) {
                      shareLinksEnabled.setShareLinksEnabled(tmp19);
                    }
                    closure_2_19((arg0) => {
                      let tmp = null;
                      if (arg0 !== closure_1_18) {
                        tmp = arg0;
                      }
                      return tmp;
                    });
                    commit(c6);
                    closure_2_24(null);
                  }
                });
                const intl = _null(tmp4[16]).intl;
                closure_130_24(intl.string(tmp6(tmp4[17])["9JPr8h"]));
                c4 = 0;
                closure_130_21(false);
                c6 = 3;
                return { value: "project", done: true };
              }
            }
            if (closure_130_5()) {
              if (!closure_130_8()) {
                const intl4 = _null(tmp4[16]).intl;
                closure_130_26(intl4.string(tmp6(tmp4[17])["9JPr8h"]));
                const str2 = "experimental";
              }
            } else {
              const intl3 = _null(tmp4[16]).intl;
              closure_130_24(intl3.string(tmp6(tmp4[17]).XzkNBw));
            }
            c4 = 0;
            closure_130_21(false);
            c6 = 3;
          } catch (tmp104) {
            closure_3 = tmp104;
            if (tmp5 === c4) {
              c6 = tmp3;
              throw tmp104;
            } else if (tmp2 === tmp106) {
              c5 = tmp2;
            } else {
              c5 = tmp;
            }
          }
        }
      }),
      items12,
    );
    if (tmp48) {
      tmp75 = null != tmp19.shareLinksEnabled || tmp19.loadFailed;
      const tmp76 = null != tmp19.shareLinksEnabled || tmp19.loadFailed;
    }
    obj6.canChangeSharing = tmp75;
    obj6.isGuildCollaboration = isGuildCollaboration;
    obj6.selectedRoleIds = selectedRoleIds;
    if (isGuildCollaboration) {
      isGuildCollaboration = 0 === selectedRoleIds.length;
    }
    obj6.showsManageServerDefault = isGuildCollaboration;
    obj6.supportsVisibility = tmp48;
    obj6.supportsCollaboration = tmp49;
    obj6.supportsCollaboratorRoles = tmp50;
    obj6.checkingAppInGuild = tmp46;
    obj6.saving = first2;
    obj6.selectionError = tmp41;
    obj6.saveError = tmp8Result10[0];
    obj6.experimentalError = tmp44;
    if (changed2) {
      changed2 = "" !== trimmed;
    }
    obj6.canSave = changed2;
    obj6.handleIconChange = callback;
    obj6.handleNameChange = callback2;
    obj6.handleDescriptionChange = callback1;
    obj6.handleFlagChange = callback3;
    obj6.handleSharingModeChange = callback4;
    obj6.handleLiveReloadChange = callback5;
    obj6.handleRoleSelectionChange = callback7;
    obj6.flagsChanged = tmp61;
    obj6.rolesChanged = tmp62;
    obj6.revertCollaboration = callback8;
    obj6.ensureAppInGuild = callback6;
    obj6.handleRequireHostApprovalChange = callback9;
    obj6.submit = callback10;
    return obj6;
  } else if ("collaboration" === str) {
    let GUILD_COLLABORATION = tmp(tmp2[10]).ConjureProjectFlags.GUILD_COLLABORATION;
  } else {
    GUILD_COLLABORATION = ~tmp(tmp2[10]).ConjureProjectFlags.GUILD_COLLABORATION;
  }
}
