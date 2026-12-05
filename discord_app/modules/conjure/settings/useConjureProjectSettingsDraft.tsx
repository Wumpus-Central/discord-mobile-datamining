// discord_app/modules/conjure/settings/useConjureProjectSettingsDraft.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

const require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/settings/useConjureProjectSettingsDraft.tsx");

export default function useConjureProjectSettingsDraft(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  items = [save2];
  let items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(closure_0),
    items1,
  );
  let obj = require("initialize");
  const conjureLiveReloadSetting = require("useConjureLiveReloadSetting").useConjureLiveReloadSetting(arg0);
  const save = conjureLiveReloadSetting.save;
  const tmp6 = require("useConjureAppIdentityDraft")(arg0);
  const changes = tmp6.changes;
  const commit = tmp6.commit;
  let obj2 = require("useConjureLiveReloadSetting");
  const tmp5 = importDefault;
  const conjureRequireHostApprovalSetting = require("ConjureHostApproval").useConjureRequireHostApprovalSetting(arg0);
  save2 = conjureRequireHostApprovalSetting.save;
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.collaborator_role_ids;
  }
  if (prop == null) {
    prop = [];
  }
  let str;
  if (stateFromStores != null) {
    str = stateFromStores.name;
  }
  if (str == null) {
    str = "";
  }
  let obj3 = require("ConjureHostApproval");
  [tmp10, closure_8] = changes(commit.useState(str), 2);
  const tmp9 = changes(commit.useState(str), 2);
  [tmp12, tmp13] = changes(commit.useState(null), 2);
  closure_9 = tmp13;
  const tmp11 = changes(commit.useState(null), 2);
  [str2, closure_10] = changes(commit.useState(tmp10), 2);
  let num;
  if (stateFromStores != null) {
    num = stateFromStores.flags;
  }
  if (num == null) {
    num = 0;
  }
  const tmp8Result = changes(commit.useState(num), 2);
  let flags = tmp8Result[0];
  closure_12 = tmp17;
  const tmp8Result11 = changes(
    commit.useState(() => {
      items = [...prop];
      return items;
    }),
    2,
  );
  const first1 = tmp8Result11[0];
  closure_14 = tmp19;
  const tmp20 = tmp5(stateFromStores[8])(arg0);
  closure_15 = tmp20;
  const memo = obj4.useMemo(() => closure_0(stateFromStores[9]).conjureSharingOptions(), []);
  const tmp8Result12 = changes(commit.useState(null), 2);
  const first2 = tmp8Result12[0];
  closure_17 = tmp24;
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let tmp26 = null;
  if ("guild" === install_scope) {
    let guild_id = stateFromStores.guild_id;
    if (guild_id == null) {
      guild_id = null;
    }
    tmp26 = guild_id;
  }
  const tmp8Result13 = changes(commit.useState(tmp26), 2);
  if (tmp26 !== tmp8Result13[0]) {
    tmp8Result13[1](tmp26);
    let num2;
    if (stateFromStores != null) {
      num2 = stateFromStores.flags;
    }
    if (num2 == null) {
      num2 = 0;
    }
    tmp17(num2);
    const items2 = [];
    HermesBuiltin.arraySpread(prop, 0);
    tmp19(items2);
    tmp24(null);
    tmp13(null);
  }
  let uses_preview_app;
  if (stateFromStores != null) {
    uses_preview_app = stateFromStores.uses_preview_app;
  }
  const tmp14 = changes(commit.useState(tmp10), 2);
  [tmp39, tmp40] = changes(commit.useState(null), 2);
  if (tmp41) {
    tmp40(null);
  }
  const tmp8Result15 = changes(commit.useState(false), 2);
  const first3 = tmp8Result15[0];
  closure_20 = tmp8Result15[1];
  tmp41 = null != tmp39 && tmp39 === uses_preview_app;
  const tmp8Result14 = changes(commit.useState(null), 2);
  [tmp46, closure_21] = changes(commit.useState(null), 2);
  const tmp8Result16 = changes(commit.useState(null), 2);
  [tmp48, closure_22] = changes(commit.useState(null), 2);
  const tmp8Result17 = changes(commit.useState(null), 2);
  [tmp50, closure_23] = changes(commit.useState(null), 2);
  const tmp8Result18 = changes(commit.useState(null), 2);
  [tmp52, closure_24] = changes(commit.useState(null), 2);
  const tmp8Result19 = changes(commit.useState(null), 2);
  [tmp54, closure_25] = changes(commit.useState(false), 2);
  closure_26 = obj4.useRef(null);
  closure_27 = obj4.useRef(false);
  const trimmed = str2.trim();
  let result = null != stateFromStores;
  if (result) {
    result = tmp(tmp2[10]).projectSupportsVisibility(stateFromStores);
    const tmpResult = tmp(tmp2[10]);
  }
  let result1 = tmp57;
  if (null != stateFromStores && "guild" === stateFromStores.install_scope) {
    result1 = null != arg1;
  }
  if (result1) {
    result1 = tmp(tmp2[10]).projectSupportsCollaboratorRoles(stateFromStores);
    const tmpResult4 = tmp(tmp2[10]);
  }
  const tmp8Result20 = changes(commit.useState(false), 2);
  const conjureProjectAccessSettings = require("ConjureUtils").getConjureProjectAccessSettings(flags);
  let isGuildCollaboration = conjureProjectAccessSettings.isGuildCollaboration;
  let shareLinksEnabled = first2;
  if (first2 == null) {
    shareLinksEnabled = tmp20.shareLinksEnabled;
  }
  let str3 = "public";
  if (!conjureProjectAccessSettings.isPublic) {
    let tmp60 = null;
    if (null != shareLinksEnabled) {
      let str4 = "collaborators";
      if (shareLinksEnabled) {
        str4 = "link";
      }
      tmp60 = str4;
    }
    str3 = tmp60;
  }
  let tmp61 = result;
  if (result) {
    tmp61 = null != first2;
  }
  if (tmp61) {
    tmp61 = first2 !== tmp20.shareLinksEnabled;
  }
  closure_30 = tmp61;
  closure_31 = tmp62;
  let tmp63 = result;
  if (result) {
    let num4;
    if (tmp12 != null) {
      num4 = tmp12.flags;
    }
    if (num4 == null) {
      flags = undefined;
      if (stateFromStores != null) {
        flags = stateFromStores.flags;
      }
      num4 = flags;
    }
    if (num4 == null) {
      num4 = 0;
    }
    tmp63 = flags !== num4;
  }
  closure_32 = tmp63;
  let tmp65 = result1;
  if (result1) {
    let roleIds;
    if (tmp12 != null) {
      roleIds = tmp12.roleIds;
    }
    if (roleIds == null) {
      roleIds = prop;
    }
    tmp65 = !tmp(tmp2[12]).haveSameRoleIds(first1, roleIds);
    const tmpResult6 = tmp(tmp2[12]);
  }
  closure_33 = tmp65;
  let flag = tmp39;
  if (tmp39 == null) {
    flag = uses_preview_app;
  }
  if (flag == null) {
    flag = false;
  }
  let tmp68 = tmp67;
  if (null != uses_preview_app) {
    tmp68 = null != tmp39;
  }
  closure_35 = tmp68;
  let changed = tmp62;
  if (!(null != stateFromStores && trimmed !== tmp10)) {
    changed = tmp63;
  }
  if (!changed) {
    changed = tmp61;
  }
  if (!changed) {
    changed = tmp65;
  }
  if (!changed) {
    changed = tmp68;
  }
  if (!changed) {
    changed = tmp6.changed;
  }
  let changed2 = changed;
  if (!changed) {
    changed2 = conjureLiveReloadSetting.changed;
  }
  if (!changed2) {
    changed2 = conjureRequireHostApprovalSetting.changed;
  }
  const setIcon = tmp6.setIcon;
  const setDescription = tmp6.setDescription;
  const setChecked = conjureLiveReloadSetting.setChecked;
  const setChecked2 = conjureRequireHostApprovalSetting.setChecked;
  const items3 = [setIcon];
  const items4 = [setDescription];
  const callback = obj4.useCallback((channelId) => {
    setIcon(channelId);
    closure_1_23(null);
  }, items3);
  const callback1 = obj4.useCallback((description) => {
    setDescription(description);
    closure_1_23(null);
  }, items4);
  const callback2 = obj4.useCallback((arg0) => {
    closure_1_10(arg0);
    closure_1_21(null);
    closure_1_23(null);
  }, []);
  const callback3 = obj4.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_12((arg0) => {
      if (closure_1) {
        let tmp2 = arg0 | closure_0;
      } else {
        tmp2 = arg0 & ~closure_0;
      }
      return tmp2;
    });
    closure_1_22(null);
    closure_1_23(null);
  }, []);
  const callback4 = obj4.useCallback((arg0) => {
    closure_0 = arg0;
    closure_12((arg0) => {
      if ("public" === closure_0) {
        let tmp3 = arg0 | closure_0(stateFromStores[10]).ConjureProjectFlags.PUBLIC;
      } else {
        tmp3 = arg0 & ~closure_0(stateFromStores[10]).ConjureProjectFlags.PUBLIC;
      }
      return tmp3;
    });
    let tmp3 = null;
    if ("public" !== arg0) {
      tmp3 = "link" === arg0;
    }
    closure_17(tmp3);
    closure_1_23(null);
  }, []);
  const items5 = [setChecked];
  const callback5 = obj4.useCallback((arg0) => {
    tmp40(arg0);
    closure_1_23(null);
  }, []);
  const callback6 = obj4.useCallback((arg0) => {
    setChecked(arg0);
    closure_1_23(null);
  }, items5);
  const items6 = [arg1, stateFromStores];
  const callback7 = obj4.useCallback(
    save(function* () {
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
          return { value: "JSON", done: "JSON" };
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
                          closure_2_25(true);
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
            closure_129_27.current = false;
            closure_129_25(false);
            throw tmp63;
          } else if (2 === tmp7) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_27.current = false;
              closure_129_25(false);
              c5 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_128_0 = value;
              if (false !== closure_128_0) {
                if (true === closure_128_0) {
                  closure_129_26.current = closure_129_1;
                }
                c3 = 0;
                closure_129_27.current = false;
                closure_129_25(false);
                c5 = 3;
                return { value: true, done: true };
              } else {
                c4 = 3;
                c5 = 1;
                const obj8 = {
                  value: closure_0(tmp63[15]).requestConjureInstallConsent(closure_129_2.id, closure_129_1),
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
              closure_129_27.current = false;
              closure_129_25(false);
              c5 = 3;
              const obj10 = { value, done: true };
              return obj10;
            } else {
              c4 = 4;
              c5 = 1;
              const obj11 = {
                value: closure_0(tmp63[14]).fetchConjureAppInGuild(closure_129_2, closure_129_1),
                done: false,
              };
              return obj11;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_27.current = false;
            closure_129_25(false);
            c5 = 3;
            const obj12 = { value, done: true };
            return obj12;
          } else {
            closure_128_1 = tmp71;
            if (closure_128_1) {
              closure_129_26.current = closure_129_1;
            }
            c3 = 0;
            closure_129_27.current = false;
            closure_129_25(false);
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
    items6,
  );
  _require = save(function* (arg0) {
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
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_129_0 = closure_0;
            closure_129_1 = undefined;
            if (closure_0.length > closure_0(stateFromStores[10]).MAX_PROJECT_COLLABORATOR_ROLES) {
              const intl = closure_0(stateFromStores[16]).intl;
              const obj4 = { max: closure_0(stateFromStores[10]).MAX_PROJECT_COLLABORATOR_ROLES };
              closure_1_22(intl.formatToPlainString(tmp16(stateFromStores[17])["dH7+/Z"], obj4));
            } else {
              function apply() {
                closure_2_14(closure_1_0);
                closure_2_22(null);
                closure_2_23(null);
              }
              closure_129_1 = apply;
              if (closure_0.some((item) => !closure_1_13.includes(item))) {
                c3 = 1;
                c2 = 2;
                c4 = 1;
                const obj5 = { value: callback7(), done: false };
                return obj5;
              } else {
                apply();
              }
            }
          }
        } else {
          if (1 === tmp6) {
            c3 = 0;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (value) {
              closure_129_1();
            }
            c3 = 0;
          }
          c3 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c4 = 3;
      } catch (tmp15) {
        if (tmp3 === c3) {
          c4 = tmp2;
          throw tmp15;
        } else {
          c2 = tmp;
        }
      }
    }
  });
  const items7 = [callback7, first1];
  const items8 = [setChecked2];
  const callback8 = obj4.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items7);
  const callback9 = obj4.useCallback((arg0) => {
    setChecked2(arg0);
    closure_1_24(null);
  }, items8);
  const items9 = [
    commit,
    flags,
    tmp63,
    arg1,
    changed2,
    changes,
    isGuildCollaboration,
    null != stateFromStores && trimmed !== tmp10,
    tmp68,
    flag,
    stateFromStores,
    arg0,
    changed,
    tmp65,
    save2,
    save,
    first3,
    first1,
    tmp20,
    tmp61,
    first2,
    trimmed,
  ];
  let obj5 = {
    iconURL: tmp6.iconURL,
    description: tmp6.description,
    liveReload: conjureLiveReloadSetting,
    hostApproval: conjureRequireHostApprovalSetting,
    name: str2,
    nameError: tmp46,
    nameChanged: null != stateFromStores && trimmed !== tmp10,
    sharingMode: str3,
    sharingOptions: memo,
    canChangeSharing: null,
    isGuildCollaboration: null,
    usesPreviewApp: null,
    canChangePreviewApp: null,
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
    handleUsesPreviewAppChange: null,
    handleLiveReloadChange: null,
    handleRoleSelectionChange: null,
    ensureAppInGuild: null,
    handleRequireHostApprovalChange: null,
    submit: null,
  };
  let tmp80 = result;
  const callback10 = obj4.useCallback(
    save(function* () {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj4 = { value, done: true };
          return obj4;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === guild_id) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              if (null != stateFromStores) {
                if (changed2) {
                  if (!first3) {
                    let result = null;
                    if (closure_31) {
                      result = tmp4(tmp89[18]).conjureProjectNameError(trimmed);
                      const obj2 = tmp4(tmp89[18]);
                    }
                    if (null != result) {
                      nativeID2(result);
                      c4 = 3;
                      return { value: "project", done: true };
                    } else {
                      const obj6 = {};
                      const merged = Object.assign(changes);
                      if (closure_31) {
                        obj6.name = trimmed;
                      }
                      let tmp43 = closure_32;
                      if (closure_32) {
                        obj6.flags = flags;
                      }
                      if (closure_30) {
                        obj6.share_links_enabled = first2;
                      }
                      let tmp47 = closure_33;
                      if (closure_33) {
                        items = [];
                        HermesBuiltin.arraySpread(first1, 0);
                        obj6.collaborator_role_ids = items.sort();
                      }
                      if (closure_35) {
                        obj6.uses_preview_app = flag;
                      }
                      let tmp53 = null == tmp108.guild_id;
                      if (tmp53) {
                        tmp53 = null != guild_id;
                      }
                      if (tmp53) {
                        if (!tmp47) {
                          if (tmp43) {
                            tmp43 = isGuildCollaboration;
                          }
                          tmp47 = tmp43;
                        }
                        tmp53 = tmp47;
                      }
                      if (tmp53) {
                        obj6.guild_id = guild_id;
                      }
                      closure_20(true);
                      set(null);
                      dependencyMap(null);
                      c3 = 2;
                      if (changed) {
                        guild_id = 3;
                        c4 = 1;
                        const obj7 = { value: tmp4(tmp89[19]).updateProjectSettings(tmp4, obj6), done: false };
                        return obj7;
                      }
                    }
                  }
                }
              }
              c4 = 3;
              return { value: null, done: true };
            }
          } else if (1 === tmp8) {
            c3 = 0;
            closure_128_20(false);
            throw tmp89;
          } else if (2 === tmp8) {
            c3 = 1;
            const intl = tmp4(tmp89[16]).intl;
            closure_128_23(intl.string(guild_id(tmp89[17])["9JPr8h"]));
            c3 = 0;
            closure_128_20(false);
            c4 = 3;
            return { value: "project", done: true };
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_128_20(false);
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_8(closure_128_28);
            const obj8 = { flags: closure_128_11, roleIds: null };
            const items1 = [];
            HermesBuiltin.arraySpread(closure_128_13, 0);
            obj8.roleIds = items1;
            closure_128_9(obj8);
            if (null != closure_128_16) {
              closure_128_15.setShareLinksEnabled(closure_128_16);
            }
            closure_128_17(null);
            closure_128_5();
          }
          if (closure_128_3()) {
            if (!closure_128_6()) {
              const intl3 = tmp4(tmp89[16]).intl;
              closure_128_24(intl3.string(guild_id(tmp89[17])["9JPr8h"]));
              const str2 = "experimental";
            }
          } else {
            const intl2 = tmp4(tmp89[16]).intl;
            closure_128_23(intl2.string(guild_id(tmp89[17]).XzkNBw));
          }
          c3 = 0;
          closure_128_20(false);
          c4 = 3;
        } catch (tmp89) {
          if (tmp5 === c3) {
            c4 = tmp3;
            throw tmp89;
          } else if (tmp2 === tmp91) {
            guild_id = tmp2;
          } else {
            guild_id = tmp;
          }
        }
      }
    }),
    items9,
  );
  if (result) {
    tmp80 = null != tmp20.shareLinksEnabled || tmp20.loadFailed;
    const tmp81 = null != tmp20.shareLinksEnabled || tmp20.loadFailed;
  }
  obj5.canChangeSharing = tmp80;
  obj5.isGuildCollaboration = isGuildCollaboration;
  obj5.usesPreviewApp = flag;
  obj5.canChangePreviewApp = null != uses_preview_app;
  obj5.selectedRoleIds = first1;
  if (isGuildCollaboration) {
    isGuildCollaboration = 0 === first1.length;
  }
  obj5.showsManageServerDefault = isGuildCollaboration;
  obj5.supportsVisibility = result;
  obj5.supportsCollaboration = null != stateFromStores && "guild" === stateFromStores.install_scope;
  obj5.supportsCollaboratorRoles = result1;
  obj5.checkingAppInGuild = tmp54;
  obj5.saving = first3;
  obj5.selectionError = tmp48;
  obj5.saveError = tmp50;
  obj5.experimentalError = tmp52;
  if (changed2) {
    changed2 = "" !== trimmed;
  }
  obj5.canSave = changed2;
  obj5.handleIconChange = callback;
  obj5.handleNameChange = callback2;
  obj5.handleDescriptionChange = callback1;
  obj5.handleFlagChange = callback3;
  obj5.handleSharingModeChange = callback4;
  obj5.handleUsesPreviewAppChange = callback5;
  obj5.handleLiveReloadChange = callback6;
  obj5.handleRoleSelectionChange = callback8;
  obj5.ensureAppInGuild = callback7;
  obj5.handleRequireHostApprovalChange = callback9;
  obj5.submit = callback10;
  return obj5;
}
