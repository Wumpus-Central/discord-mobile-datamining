// discord_app/modules/conjure/settings/useConjureProjectSettingsDraft.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import useConjureSharingMode from "../share/useConjureSharingMode.tsx";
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
  let first;
  closure_16 = undefined;
  let first1;
  closure_18 = undefined;
  setShareLinksEnabled = undefined;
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
  c34 = undefined;
  let share_links_enabled;
  closure_36 = undefined;
  let install_scope1;
  closure_38 = undefined;
  let roleIds;
  closure_40 = undefined;
  closure_41 = undefined;
  let changed;
  let changed2;
  let setIcon;
  let clearIcon;
  let setDescription;
  let setCover;
  let setScreenshotCover;
  let clearCover;
  let setChecked;
  let setChecked2;
  let callback10;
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
  const tmp7 = require("useConjureAppIdentityDraft")(arg0, "collaboration" !== str);
  changes = tmp7.changes;
  const commit = tmp7.commit;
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
  [tmp11, c10] = stateFromStores(save.useState(str2), 2);
  const tmp12 = stateFromStores(save.useState(null), 2);
  closure_11 = tmp13;
  const tmp10 = stateFromStores(save.useState(str2), 2);
  [str3, c12] = stateFromStores(save.useState(tmp11), 2);
  const tmp16 = stateFromStores(save.useState(commit), 2);
  iter = tmp16[0];
  closure_14 = tmp17;
  const tmp18 = stateFromStores(save.useState(null), 2);
  first = tmp18[0];
  closure_16 = tmp20;
  const tmp21 = stateFromStores(
    save.useState(() => {
      items = [...prop];
      return items;
    }),
    2,
  );
  first1 = tmp21[0];
  closure_18 = tmp22;
  const tmp23 = tmp5(str[8])(arg0);
  ({ shareLinksEnabled, setShareLinksEnabled } = tmp23);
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
  const tmp9Result = stateFromStores(save.useState(tmp25), 2);
  if (tmp25 !== tmp9Result[0]) {
    tmp9Result[1](tmp25);
    tmp17(tmp15);
    tmp20(null);
    const items2 = [];
    HermesBuiltin.arraySpread(prop, 0);
    tmp22(items2);
    tmp13(null);
  }
  const tmp9Result7 = stateFromStores(save.useState(false), 2);
  first2 = tmp9Result7[0];
  closure_21 = tmp9Result7[1];
  const tmp14 = stateFromStores(save.useState(tmp11), 2);
  tmp15 = commit;
  [tmp39, c22] = stateFromStores(save.useState(null), 2);
  const tmp9Result8 = stateFromStores(save.useState(null), 2);
  [tmp41, c23] = stateFromStores(save.useState(null), 2);
  const tmp9Result10 = stateFromStores(save.useState(null), 2);
  closure_24 = tmp9Result10[1];
  closure_25 = obj5.useRef(0);
  const tmp9Result9 = stateFromStores(save.useState(null), 2);
  [tmp44, c26] = stateFromStores(save.useState(null), 2);
  const tmp9Result11 = stateFromStores(save.useState(null), 2);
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
      first3 = tmp12[0];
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
    let isGuildCollaboration = tmp(tmp2[10]).getConjureProjectAccessSettings(tmp55).isGuildCollaboration;
    let tmp56 = null;
    if (null != stateFromStores) {
      const obj6 = {};
      let merged = Object.assign(stateFromStores);
      obj6.flags = num2;
      tmp56 = obj6;
    }
    let conjureSharingModeResult = null;
    if (null != tmp56) {
      conjureSharingModeResult = tmp(tmp2[11]).conjureSharingMode(tmp56, shareLinksEnabled);
      const tmpResult4 = tmp(tmp2[11]);
    }
    c34 = conjureSharingModeResult;
    let tmp61 = first;
    if (first == null) {
      tmp61 = conjureSharingModeResult;
    }
    let tmp62 = tmp48;
    if (tmp48) {
      tmp62 = null == tmp61;
    }
    if (tmp62) {
      tmp62 = !tmp23.loadFailed;
    }
    let conjureSharingChangeResult = null;
    if (null != first) {
      conjureSharingChangeResult = null;
      if (null != tmp56) {
        conjureSharingChangeResult = tmp(tmp2[11]).conjureSharingChange(tmp56, shareLinksEnabled, first);
        const tmpResult5 = tmp(tmp2[11]);
      }
    }
    let tmp64;
    if (tmp6) {
      if (tmp48) {
        share_links_enabled = undefined;
        if (conjureSharingChangeResult != null) {
          share_links_enabled = conjureSharingChangeResult.share_links_enabled;
        }
        tmp64 = share_links_enabled;
      }
    }
    share_links_enabled = tmp64;
    closure_36 = tmp66;
    install_scope1 = undefined;
    if (stateFromStores != null) {
      install_scope1 = stateFromStores.install_scope;
    }
    const items3 = [install_scope1];
    let tmp69 = null != stateFromStores;
    const memo = obj5.useMemo(() => useConjureSharingMode.conjureSharingOptions(install_scope1), items3);
    if (tmp69) {
      tmp69 = trimmed !== tmp11;
    }
    closure_38 = tmp69;
    roleIds = undefined;
    if (first3 != null) {
      roleIds = first3.roleIds;
    }
    if (roleIds == null) {
      roleIds = prop;
    }
    let tmp71 = tmp48;
    if (tmp48) {
      tmp71 = (tmp55 ^ num2) & -1;
    }
    closure_40 = tmp71;
    let tmp72 = "without_collaboration" !== str && tmp50;
    if (tmp72) {
      tmp72 = !tmp(tmp2[13]).haveSameRoleIds(first1, roleIds);
      const tmpResult6 = tmp(tmp2[13]);
    }
    closure_41 = tmp72;
    changed = tmp69;
    if (!tmp69) {
      changed = tmp71;
    }
    if (!changed) {
      changed = tmp66;
    }
    if (!changed) {
      changed = tmp72;
    }
    if (!changed) {
      changed = tmp7.changed;
    }
    changed2 = changed;
    if (!changed) {
      changed2 = conjureLiveReloadSetting.changed;
    }
    if (!changed2) {
      changed2 = conjureRequireHostApprovalSetting.changed;
    }
    setIcon = tmp7.setIcon;
    clearIcon = tmp7.clearIcon;
    setDescription = tmp7.setDescription;
    setCover = tmp7.setCover;
    setScreenshotCover = tmp7.setScreenshotCover;
    clearCover = tmp7.clearCover;
    setChecked = conjureLiveReloadSetting.setChecked;
    setChecked2 = conjureRequireHostApprovalSetting.setChecked;
    const items4 = [setIcon];
    const items5 = [clearIcon];
    const callback = obj5.useCallback((channelId) => {
      setIcon(channelId);
      closure_24(null);
    }, items4);
    const items6 = [setCover];
    const callback1 = obj5.useCallback(() => {
      clearIcon();
      closure_24(null);
    }, items5);
    const items7 = [setScreenshotCover];
    const callback2 = obj5.useCallback((arg0) => {
      setCover(arg0);
      closure_24(null);
    }, items6);
    const items8 = [clearCover];
    const callback3 = obj5.useCallback((arg0) => {
      setScreenshotCover(arg0);
      closure_24(null);
    }, items7);
    const items9 = [setDescription];
    const callback4 = obj5.useCallback(() => {
      clearCover();
      closure_24(null);
    }, items8);
    const callback5 = obj5.useCallback((description) => {
      setDescription(description);
      closure_24(null);
    }, items9);
    const items10 = [num2];
    const callback6 = obj5.useCallback((arg0) => {
      _undefined(arg0);
      _undefined2(null);
      closure_24(null);
    }, []);
    const items11 = [num2, conjureSharingModeResult];
    const callback7 = obj5.useCallback((arg0, arg1) => {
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
    }, items10);
    const items12 = [setChecked];
    const callback8 = obj5.useCallback((arg0) => {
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
      if (arg0 !== c34) {
        tmp3 = arg0;
      }
      closure_16(tmp3);
      closure_24(null);
    }, items11);
    const callback9 = obj5.useCallback((arg0) => {
      setChecked(arg0);
      closure_24(null);
    }, items12);
    const items13 = [arg1, stateFromStores];
    callback10 = obj5.useCallback(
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
                              value: closure_0(tmp63[15]).fetchConjureAppInGuild(stateFromStores, closure_1),
                              done: false,
                            };
                            return obj5;
                          }
                        }
                        obj13 = closure_0(tmp63[14]);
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
                    value: closure_0(tmp63[16]).requestConjureInstallConsent(closure_129_4.id, closure_129_1),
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
                  value: closure_0(tmp63[15]).fetchConjureAppInGuild(closure_129_4, closure_129_1),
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
      items13,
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
              closure_1 = tmp7;
              closure_129_0 = closure_0;
              if (closure_0.length > closure_0(str[9]).MAX_PROJECT_COLLABORATOR_ROLES) {
                const intl = closure_0(tmp29[17]).intl;
                const obj4 = { max: closure_0(tmp29[9]).MAX_PROJECT_COLLABORATOR_ROLES };
                _undefined3(intl.formatToPlainString(closure_1(tmp29[18])["dH7+/Z"], obj4));
                c5 = 3;
                return { value: false, done: true };
              } else {
                c3 = 1;
                if (closure_0.some((item) => !closure_1_17.includes(item))) {
                  c4 = 2;
                  c5 = 1;
                  const obj5 = { value: callback10(), done: false };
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
          closure_1_18(closure_129_0);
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
    const items14 = [callback10, first1];
    const items15 = [roleIds];
    const callback11 = obj5.useCallback(function () {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }, items14);
    const items16 = [setChecked2];
    const callback12 = obj5.useCallback(() => {
      closure_14(closure_7);
      items = [...roleIds];
      closure_18(items);
      _undefined3(null);
    }, items15);
    const callback13 = obj5.useCallback((arg0) => {
      setChecked2(arg0);
      _undefined4(null);
    }, items16);
    const items17 = [
      commit,
      iter,
      (num2 & ~iter.mask) | (iter.value & iter.mask),
      tmp71,
      arg1,
      changed2,
      changes,
      tmp69,
      -1,
      stateFromStores,
      arg0,
      changed,
      tmp72,
      save2,
      save,
      saveTimeoutMs,
      first2,
      str,
      first1,
      setShareLinksEnabled,
      tmp64,
      undefined !== tmp64,
      first,
      trimmed,
    ];
    let obj7 = {
      iconURL: null,
      coverURL: null,
      coverFromScreenshot: null,
      description: null,
      liveReload: null,
      hostApproval: null,
      name: null,
      nameError: null,
      nameChanged: null,
      sharingMode: null,
      sharingOptions: null,
      sharingLoading: null,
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
      handleIconRemove: null,
      handleCoverChange: null,
      handleScreenshotCoverChange: null,
      handleCoverRemove: null,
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
    ({
      iconURL: obj11.iconURL,
      coverURL: obj11.coverURL,
      coverFromScreenshot: obj11.coverFromScreenshot,
      description: obj11.description,
    } = tmp7);
    obj7.liveReload = conjureLiveReloadSetting;
    obj7.hostApproval = conjureRequireHostApprovalSetting;
    obj7.name = str3;
    obj7.nameError = tmp39;
    obj7.nameChanged = tmp69;
    obj7.sharingMode = tmp61;
    obj7.sharingOptions = memo;
    obj7.sharingLoading = tmp62;
    let tmp89 = tmp48;
    const callback14 = obj5.useCallback(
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
                closure_129_1 = undefined;
                closure_129_2 = undefined;
                closure_129_3 = undefined;
                closure_129_4 = undefined;
                value = undefined;
                let savedFlags;
                let savedShareLinks;
                closure_129_0 = function _saveRecord() {
                  const self = this;
                  const tmp = saveTimeoutMs(function* () {
                    closure_3 = tmp2;
                    closure_2 = tmp3;
                    project = project.getProject(closure_0);
                    closure_0 = project;
                    if (project == null) {
                      closure_0 = c4;
                    }
                    if ("all" === closure_2) {
                      let tmp19 = closure_1_33;
                    } else {
                      let flags;
                      if (tmp13 != null) {
                        flags = tmp13.flags;
                      }
                      let guild_id = flags;
                      if (flags == null) {
                        guild_id = 0;
                      }
                      tmp19 = (guild_id & ~closure_1_31) | (closure_1_33 & closure_1_31);
                    }
                    closure_130_0 = tmp19;
                    const obj4 = {};
                    const merged = Object.assign(closure_1_6);
                    if (closure_1_38) {
                      obj4.name = name;
                    }
                    let tmp25 = closure_1_40;
                    if (closure_1_40) {
                      obj4.flags = tmp19;
                    }
                    if (closure_1_36) {
                      obj4.share_links_enabled = share_links_enabled;
                    }
                    let tmp28 = closure_1_41;
                    if (closure_1_41) {
                      items = [];
                      HermesBuiltin.arraySpread(closure_1_17, 0);
                      obj4.collaborator_role_ids = items.sort();
                    }
                    if (tmp25) {
                      tmp25 = tmp19 & closure_1_31 & closure_2_0(5553).ConjureProjectFlags.GUILD_COLLABORATION;
                    }
                    if (closure_0 != null) {
                      guild_id = tmp13.guild_id;
                    }
                    let tmp37 = null == guild_id;
                    if (tmp37) {
                      tmp37 = null != guild_id;
                    }
                    if (tmp37) {
                      if (!tmp28) {
                        tmp28 = tmp25;
                      }
                      tmp37 = tmp28;
                    }
                    if (tmp37) {
                      obj4.guild_id = guild_id;
                    }
                    yield closure_2_0(7984).updateProjectSettings(closure_0, obj4);
                    const obj = { savedFlags: closure_130_0, savedShareLinks: null };
                    if (closure_1_36) {
                      const tmp11 = share_links_enabled;
                    }
                    obj.savedShareLinks = tmp11;
                    return obj;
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
                      if (closure_38) {
                        result = _null(tmp4[19]).conjureProjectNameError(trimmed);
                        let obj4 = _null(tmp4[19]);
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
                          const result1 = _null(tmp4[21]).queueConjureProjectSave(closure_0, function saveRecord() {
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
                          const obj5 = _null(tmp4[21]);
                          _null = saveTimeoutMs;
                          if (saveTimeoutMs == null) {
                            _null = null;
                          }
                          c5 = 3;
                          c6 = 1;
                          const obj7 = { value: _null(tmp4[22]).awaitConjureSaveAnswer(result1, _null), done: false };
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
              const intl2 = _null(tmp4[17]).intl;
              closure_130_24(intl2.string(tmp6(tmp4[18])["9JPr8h"]));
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
                savedFlags = value.savedFlags;
                savedShareLinks = value.savedShareLinks;
                closure_130_10(closure_130_30);
                const obj9 = { flags: savedFlags, roleIds: null };
                items = [];
                HermesBuiltin.arraySpread(closure_130_17, 0);
                obj9.roleIds = items;
                closure_130_11(obj9);
                closure_130_14(commit);
                closure_130_16(null);
                if (null != savedShareLinks) {
                  closure_130_19(savedShareLinks);
                }
                closure_130_7();
              } else {
                const items1 = [];
                HermesBuiltin.arraySpread(closure_130_17, 0);
                closure_129_4 = items1;
                const result2 = _null(tmp4[22]).handleLateConjureSave(closure_129_2, (savedShareLinks) => {
                  savedShareLinks = savedShareLinks.savedShareLinks;
                  if (ref.current === closure_1_1) {
                    closure_2_10(trimmed);
                    const obj = { flags: tmp, roleIds };
                    closure_2_11(obj);
                    closure_2_14((arg0) => {
                      let tmp = arg0;
                      if (arg0 === closure_1_13) {
                        tmp = closure_2_7;
                      }
                      return tmp;
                    });
                    closure_2_16((arg0) => {
                      let tmp = null;
                      if (arg0 !== closure_1_15) {
                        tmp = arg0;
                      }
                      return tmp;
                    });
                    if (null != savedShareLinks) {
                      setShareLinksEnabled(savedShareLinks);
                    }
                    commit(c6);
                    closure_2_24(null);
                  }
                });
                const intl = _null(tmp4[17]).intl;
                closure_130_24(intl.string(tmp6(tmp4[18])["9JPr8h"]));
                c4 = 0;
                closure_130_21(false);
                c6 = 3;
                return { value: "project", done: true };
              }
            }
            if (closure_130_5()) {
              if (!closure_130_8()) {
                const intl4 = _null(tmp4[17]).intl;
                closure_130_26(intl4.string(tmp6(tmp4[18])["9JPr8h"]));
                const str2 = "experimental";
              }
            } else {
              const intl3 = _null(tmp4[17]).intl;
              closure_130_24(intl3.string(tmp6(tmp4[18]).XzkNBw));
            }
            c4 = 0;
            closure_130_21(false);
            c6 = 3;
          } catch (tmp107) {
            closure_3 = tmp107;
            if (tmp5 === c4) {
              c6 = tmp3;
              throw tmp107;
            } else if (tmp2 === tmp109) {
              c5 = tmp2;
            } else {
              c5 = tmp;
            }
          }
        }
      }),
      items17,
    );
    if (tmp48) {
      tmp89 = !tmp62;
    }
    obj7.canChangeSharing = tmp89;
    obj7.isGuildCollaboration = isGuildCollaboration;
    obj7.selectedRoleIds = first1;
    if (isGuildCollaboration) {
      isGuildCollaboration = 0 === first1.length;
    }
    obj7.showsManageServerDefault = isGuildCollaboration;
    obj7.supportsVisibility = tmp48;
    obj7.supportsCollaboration = tmp49;
    obj7.supportsCollaboratorRoles = tmp50;
    obj7.checkingAppInGuild = tmp46;
    obj7.saving = first2;
    obj7.selectionError = tmp41;
    obj7.saveError = tmp9Result10[0];
    obj7.experimentalError = tmp44;
    if (changed2) {
      changed2 = "" !== trimmed;
    }
    obj7.canSave = changed2;
    obj7.handleIconChange = callback;
    obj7.handleIconRemove = callback1;
    obj7.handleCoverChange = callback2;
    obj7.handleScreenshotCoverChange = callback3;
    obj7.handleCoverRemove = callback4;
    obj7.handleNameChange = callback6;
    obj7.handleDescriptionChange = callback5;
    obj7.handleFlagChange = callback7;
    obj7.handleSharingModeChange = callback8;
    obj7.handleLiveReloadChange = callback9;
    obj7.handleRoleSelectionChange = callback11;
    obj7.flagsChanged = tmp71;
    obj7.rolesChanged = tmp72;
    obj7.revertCollaboration = callback12;
    obj7.ensureAppInGuild = callback10;
    obj7.handleRequireHostApprovalChange = callback13;
    obj7.submit = callback14;
    return obj7;
  } else if ("collaboration" === str) {
    let GUILD_COLLABORATION = tmp(tmp2[9]).ConjureProjectFlags.GUILD_COLLABORATION;
  } else {
    GUILD_COLLABORATION = ~tmp(tmp2[9]).ConjureProjectFlags.GUILD_COLLABORATION;
  }
}
