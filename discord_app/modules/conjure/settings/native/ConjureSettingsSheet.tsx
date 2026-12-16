// discord_app/modules/conjure/settings/native/ConjureSettingsSheet.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02126_asyncRequireImpl.js";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import openConjureProject from "../../projects/openConjureProject.tsx";
import askConjureToConnectAppDefault from "../../linked_apps/askConjureToConnectApp.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureConnectionStore from "../../connection/ConjureConnectionStore.tsx";
import ConjureModelSettingsStore from "../../model_settings/ConjureModelSettingsStore.tsx";
import ConjureProjectStore_mod from "../../projects/ConjureProjectStore.tsx";

const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;

require = fn;
function openLinkedAppSettings(projectId) {
  ActionSheetActionCreatorsDefault.hideActionSheet(ConjureSettingsSheet);
  const obj3 = {
    content: application_id(ConjureSettingsSheet, { projectId, initialTab: "linked" }, projectId),
    key: ConjureSettingsSheet,
  };
  ActionSheetActionCreators.showActionSheet(obj3);
}
class ConjureSettingsSheet {
  constructor(arg0) {
    projectId = global.projectId;
    onOpenChat = global.onOpenChat;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    isScoped = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    closure_14 = undefined;
    closure_15 = undefined;
    closure_16 = undefined;
    saving = undefined;
    canSave = undefined;
    tmp = onOpenChat;
    stringResult = closure_2;
    ({ guildId, initialTab, scopeKeys, note, notifyAgent, onSaved, isPreview } = global);
    tmp3 = onOpenChat(closure_2[12])();
    height = tmp3.height;
    num = 0;
    ({ ref, onLayout } = tmp3);
    tmp4 = closure_16;
    if (undefined !== height) {
      num = height;
    }
    tmp4Result = tmp4(num);
    obj = closure_5;
    ref1 = closure_5.useRef(null);
    closure_2 = ref1;
    intl = projectId;
    obj2 = projectId(stringResult[13]);
    items = [];
    items[0] = isScoped;
    items1 = [];
    items1[0] = projectId;
    stateFromStores = obj2.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
    closure_3 = stateFromStores;
    obj3 = projectId(stringResult[13]);
    items2 = [];
    items2[0] = closure_8;
    items3 = [];
    items3[0] = projectId;
    stateFromStores1 = obj3.useStateFromStores(
      items2,
      () => null != ConjureModelSettingsStore.getModelSettings(projectId),
      items3,
    );
    closure_4 = stateFromStores1;
    obj4 = projectId(stringResult[13]);
    items4 = [];
    items4[0] = closure_7;
    items5 = [];
    items5[0] = projectId;
    tmp10 = null != stateFromStores;
    stateFromStores2 = obj4.useStateFromStores(
      items4,
      () => "open" === ConjureConnectionStore.getConnState(projectId),
      items5,
    );
    if (tmp10) {
      tmp11 = closure_10;
      tmp10 = closure_10(stateFromStores);
    }
    closure_5 = tmp10;
    tmp12 = null != stateFromStores;
    if (tmp12) {
      tmp13 = closure_9;
      tmp12 = closure_9(stateFromStores);
    }
    closure_6 = tmp12;
    tmp15 = stateFromStores;
    tmpResult = tmp(stringResult[14]);
    if (stateFromStores == null) {
      tmp15 = null;
    }
    live = tmpResult(tmp15);
    guild_id = undefined;
    tmpResult1 = tmp(stringResult[15]);
    if (stateFromStores != null) {
      guild_id = stateFromStores.guild_id;
    }
    if (guild_id == null) {
      guild_id = guildId;
    }
    obj1 = { readOnly: !tmp10 };
    tmp16Result = tmpResult1(projectId, guild_id, obj1);
    closure_7 = tmp16Result;
    tmp19 = tmp(stringResult[16])({ projectId, scopeKeys, note, notifyAgent, onSaved, isPreview });
    closure_8 = tmp19;
    tmp20 = tmp(stringResult[17])(projectId, tmp12);
    tmp21 = tmp(stringResult[18])(projectId);
    tmp22 = null != tmp21;
    closure_9 = tmp22;
    tmp23 = tmp20.callers.length > 0 || tmp20.targets.length > 0;
    closure_10 = tmp23;
    isScoped = tmp19.isScoped;
    loaded = tmp19.loaded;
    if (loaded) {
      tmp24 = tmp19.valueCount > 0 || 0 === tmp19.secretCount;
      loaded = tmp24;
    }
    closure_12 = loaded;
    tmp25 = tmp19.secretCount > 0;
    closure_13 = tmp25;
    items6 = [, , , , , ,];
    items6[0] = tmp12;
    items6[1] = tmp22;
    items6[2] = tmp23;
    items6[3] = stateFromStores1;
    items6[4] = tmp10;
    items6[5] = loaded;
    items6[6] = tmp25;
    memo = obj.useMemo(() => {
      let tmp2 = closure_5;
      if (!closure_5) {
        tmp2 = closure_6;
      }
      items = [];
      if (tmp2) {
        items.push("project");
      }
      if (loaded) {
        items.push("app");
      }
      if (closure_13) {
        items.push("secrets");
      }
      if (closure_9) {
        items.push("permissions");
      }
      if (stateFromStores1) {
        items.push("model");
      }
      let tmp9 = closure_6;
      if (!closure_6) {
        tmp9 = closure_10;
      }
      if (tmp9) {
        items.push("linked");
      }
      if (closure_6) {
        items.push("database");
      }
      if (closure_5) {
        items.push("experimental");
      }
      return items;
    }, items6);
    closure_14 = memo;
    items7 = [, ,];
    items7[0] = onOpenChat;
    guild_id1 = undefined;
    if (stateFromStores != null) {
      guild_id1 = stateFromStores.guild_id;
    }
    items7[1] = guild_id1;
    items7[2] = projectId;
    items8 = [];
    items8[0] = projectId;
    callback = obj.useCallback(() => {
      askConjureToConnectAppDefault(projectId);
      const current = ref1.current;
      if (current != null) {
        current.closeActionSheet();
      }
      if (null != onOpenChat) {
        onOpenChat();
      } else {
        let guild_id;
        if (stateFromStores != null) {
          guild_id = stateFromStores.guild_id;
        }
        if (null != guild_id) {
          openConjureProject.openConjureProject(stateFromStores.guild_id, projectId);
        } else {
          openConjureHomeScreenDefault(projectId);
        }
      }
    }, items7);
    callback1 = obj.useCallback(() => {
      ActionSheetActionCreatorsDefault.hideActionSheet(ConjureSettingsSheet);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.openLazy(asyncRequireImpl(19268, dependencyMap.paths), ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, {
        projectId,
        initialTab: "database",
      });
    }, items8);
    tmp29 = closure_4(obj.useState(null), 2);
    tmp30 = tmp29[1];
    closure_15 = tmp30;
    items9 = [,];
    items9[0] = tmp29[0];
    items9[1] = initialTab;
    found = items9.find((item) => {
      let hasItem = null != item;
      if (hasItem) {
        hasItem = memo.includes(item);
      }
      return hasItem;
    });
    if (found == null) {
      found = memo[0];
    }
    closure_16 = found;
    saving = tmp10;
    if (tmp10) {
      saving = tmp16Result.saving;
    }
    if (!saving) {
      saving = tmp19.saving;
    }
    hasItem = tmp10;
    if (!tmp10) {
      hasItem = isScoped;
    }
    if (!hasItem) {
      str = "app";
      hasItem = memo.includes("app");
    }
    if (!hasItem) {
      str2 = "secrets";
      hasItem = memo.includes("secrets");
    }
    canSave = tmp19.canSave;
    if (!canSave) {
      canSave2 = !isScoped;
      if (!isScoped) {
        canSave2 = tmp10;
      }
      if (canSave2) {
        canSave2 = tmp16Result.canSave;
      }
      canSave = canSave2;
    }
    items10 = [, , , , , , ,];
    items10[0] = tmp19;
    items10[1] = canSave;
    items10[2] = tmp10;
    items10[3] = tmp16Result;
    items10[4] = saving;
    items10[5] = isScoped;
    items10[6] = found;
    items10[7] = memo;
    tmp34 = closure_12;
    callback2 = obj.useCallback(
      closure_3(function* () {
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp4 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_1 = tmp5;
                closure_0 = tmp2;
                closure_128_0 = undefined;
                closure_128_1 = undefined;
                closure_128_2 = undefined;
                closure_128_3 = undefined;
                if (canSave) {
                  if (!saving) {
                    let validateResult = null;
                    if (canSave.canSave) {
                      validateResult = null;
                      if (!isScoped) {
                        validateResult = canSave.validate();
                      }
                    }
                    if (null == validateResult) {
                      let submitResult = null;
                      if (!isScoped) {
                        submitResult = null;
                        if (closure_5) {
                          submitResult = closure_7.submit();
                        }
                      }
                      items = [submitResult, canSave.submit()];
                      c2 = 1;
                      c3 = 1;
                      const obj5 = { value: Promise.all(items), done: false };
                      return obj5;
                    } else if (!isScoped) {
                      let str2 = "app";
                      if ("secretFields" === validateResult) {
                        str2 = "secrets";
                      }
                      closure_15(str2);
                    }
                  }
                }
                c3 = 3;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_128_0 = value;
              closure_128_1 = stateFromStores1(closure_128_0, 2);
              closure_128_2 = closure_128_1[0];
              closure_128_3 = closure_128_1[1];
              if (null == closure_128_2) {
                if (closure_128_3) {
                  const current = closure_129_2.current;
                  if (current != null) {
                    current.closeActionSheet();
                  }
                }
              }
              if (null == closure_128_2) {
                let str = "secrets";
                if ("secrets" !== closure_129_16) {
                  if (closure_129_14.includes("app")) {
                    str = "app";
                  }
                  closure_129_15(str);
                }
              }
            }
            closure_129_15(closure_128_2);
          } catch (tmp32) {
            c3 = tmp;
            throw tmp32;
          }
        }
      }),
      items10,
    );
    intl2 = intl(stringResult[26]).intl;
    if (isScoped) {
      A7dQd9 = tmp(stringResult[8]).A7dQd9;
    } else {
      A7dQd9 = intl(stringResult[26]).t["R3BPH+"];
    }
    obj23 = { text: intl2.string(A7dQd9), variant: "primary", loading: saving, disabled: !canSave, onPress: callback2 };
    tmp34Result = tmp34(intl(stringResult[25]).Button, obj23);
    obj24 = {
      ref: ref1,
      startExpanded: true,
      keyboardShouldPersistTaps: "always",
      dismissAccessibilityLabel: null,
      header: null,
      footer: null,
      children: null,
    };
    intl3 = intl(stringResult[26]).intl;
    obj24.dismissAccessibilityLabel = intl3.string(tmp(stringResult[8]).bA4VU5);
    if (isScoped) {
      intlResult = intl(stringResult[29]);
      name = undefined;
      if (stateFromStores != null) {
        name = stateFromStores.name;
      }
      conjureSetupTitleResult = intlResult.conjureSetupTitle(name);
    } else {
      intl4 = intl(stringResult[26]).intl;
      conjureSetupTitleResult = intl4.string(tmp(stringResult[8]).I2XSKe);
    }
    obj25 = { title: conjureSetupTitleResult, subtitle: null, trailing: null };
    formatToPlainStringResult = undefined;
    if (null != tmp19.progress) {
      intl5 = intl(stringResult[26]).intl;
      formatToPlainStringResult = intl5.formatToPlainString(tmp(stringResult[8]).hoevP8, tmp19.progress);
    }
    obj25.subtitle = formatToPlainStringResult;
    obj26 = {
      onPress() {
        const current = ref1.current;
        let closeActionSheetResult;
        if (current != null) {
          closeActionSheetResult = current.closeActionSheet();
        }
        return closeActionSheetResult;
      },
    };
    obj25.trailing = tmp34(intl(stringResult[30]).ActionSheetCloseButton, obj26);
    obj24.header = tmp34(intl(stringResult[28]).BottomSheetTitleHeader, obj25);
    tmp41Result = undefined;
    if (isScoped) {
      obj27 = { style: null, ref: null, onLayout: null, children: null };
      obj27.style = tmp4Result.footer;
      obj27.ref = ref;
      obj27.onLayout = onLayout;
      tmp34Result1 = null;
      tmp41 = closure_13;
      tmp42 = closure_6;
      if (null != tmp19.status) {
        str3 = "text-muted";
        if (tmp19.statusIsError) {
          str3 = "text-feedback-critical";
        }
        obj28 = {
          variant: "body-xs/normal",
          color: null,
          lineClamp: null,
          accessibilityLabel: null,
          accessibilityLiveRegion: "polite",
          children: null,
        };
        obj28.color = str3;
        obj28.lineClamp = intl(stringResult[29]).SETUP_STATUS_MAX_LINES;
        ({ status: obj12.accessibilityLabel, status: obj12.children } = tmp19);
        tmp34Result1 = tmp34(intl(stringResult[31]).Text, obj28);
      }
      items11 = [,];
      items11[0] = tmp34Result1;
      obj29 = { bottom: true, children: null };
      obj29.children = tmp34Result;
      items11[1] = tmp34(intl(stringResult[32]).SafeAreaPaddingView, obj29);
      obj27.children = items11;
      tmp41Result = tmp41(tmp42, obj27);
    }
    obj24.footer = tmp41Result;
    tmp44 = closure_13;
    obj30 = { style: tmp4Result.container, children: null };
    tmp34Result2 = null;
    tmp45 = closure_6;
    if (!isScoped) {
      num2 = 1;
      tmp34Result2 = null;
      if (memo.length > 1) {
        tmp34Result2 = null;
        if (null != found) {
          tmp47 = SettingsTabStrip;
          obj31 = { tabs: null, selected: null, onSelect: null };
          obj31.tabs = memo;
          obj31.selected = found;
          obj31.onSelect = tmp30;
          str4 = ",";
          tmp34Result2 = tmp34(SettingsTabStrip, obj31, memo.join(","));
        }
      }
    }
    items12 = [, , , , , , , , , ,];
    items12[0] = tmp34Result2;
    if (isScoped) {
      fields = tmp19.fields;
    } else {
      str5 = "app";
      fields = null;
    }
    items12[1] = fields;
    tmp44Result = null;
    if (!isScoped) {
      str6 = "project";
      tmp44Result = null;
      if ("project" === found) {
        obj32 = { spacing: null, children: null };
        obj32.spacing = tmp(stringResult[10]).space.PX_24;
        items13 = [,];
        items13[0] = tmp16Result.fields;
        obj33 = { projectId: null, canEdit: null };
        obj33.projectId = projectId;
        obj33.canEdit = tmp12;
        items13[1] = tmp34(tmp(stringResult[34]), obj33, projectId);
        obj32.children = items13;
        tmp44Result = tmp44(intl(stringResult[33]).Stack, obj32);
      }
    }
    items12[2] = tmp44Result;
    tmp34Result3 = null;
    if (!isScoped) {
      str7 = "linked";
      tmp34Result3 = null;
      if ("linked" === found) {
        obj34 = { linkedApps: null, onOpenSettings: null, onConnectApp: null };
        obj34.linkedApps = tmp20;
        tmp52 = saving;
        obj34.onOpenSettings = saving;
        tmp53 = undefined;
        tmpResult2 = tmp(stringResult[35]);
        if (tmp12) {
          tmp53 = callback;
        }
        obj34.onConnectApp = tmp53;
        tmp34Result3 = tmp34(tmpResult2, obj34);
      }
    }
    items12[3] = tmp34Result3;
    tmp34Result4 = null;
    if (!isScoped) {
      str8 = "database";
      tmp34Result4 = null;
      if ("database" === found) {
        obj35 = {
          projectId: null,
          hasPreview: null,
          isLive: null,
          hasConnectedApps: null,
          onManageBackups: null,
          onOpenConnectedApps: null,
        };
        obj35.projectId = projectId;
        obj35.hasPreview = tmp20.hasPreview;
        tmpResult3 = tmp(stringResult[36]);
        if (!live) {
          live = tmp20.live;
        }
        obj35.isLive = live;
        obj35.hasConnectedApps = tmp23;
        obj35.onManageBackups = callback1;
        obj35.onOpenConnectedApps = function onOpenConnectedApps() {
          return closure_15("linked");
        };
        tmp34Result4 = tmp34(tmpResult3, obj35);
      }
    }
    items12[4] = tmp34Result4;
    experimentalFields = null;
    if (!isScoped) {
      str9 = "experimental";
      experimentalFields = null;
      if ("experimental" === found) {
        experimentalFields = tmp16Result.experimentalFields;
      }
    }
    items12[5] = experimentalFields;
    secretFields = null;
    if (!isScoped) {
      str10 = "secrets";
      secretFields = null;
      if ("secrets" === found) {
        secretFields = tmp19.secretFields;
      }
    }
    items12[6] = secretFields;
    tmp34Result5 = null;
    if (!isScoped) {
      str11 = "permissions";
      tmp34Result5 = null;
      if ("permissions" === found) {
        tmp34Result5 = null;
        if (null != tmp21) {
          obj36 = { permissions: null };
          obj36.permissions = tmp21;
          tmp34Result5 = tmp34(tmp(stringResult[37]), obj36);
        }
      }
    }
    items12[7] = tmp34Result5;
    tmp34Result6 = null;
    if (!isScoped) {
      str12 = "model";
      tmp34Result6 = null;
      if ("model" === found) {
        obj37 = { projectId: null };
        obj37.projectId = projectId;
        tmp34Result6 = tmp34(intl(stringResult[38]).ConjureModelSettingsContent, obj37);
      }
    }
    items12[8] = tmp34Result6;
    tmp60 = null;
    if (!isScoped) {
      tmp60 = null;
      if (null == found) {
        if (stateFromStores2) {
          obj38 = { variant: "body-sm/normal", color: "text-muted", children: null };
          intl = intl(stringResult[26]).intl;
          stringResult = intl.string(tmp(stringResult[8]).lJJayk);
          obj38.children = stringResult;
          tmp34Result7 = tmp34(intl(stringResult[31]).Text, obj38);
        } else {
          tmp34Result7 = tmp34(intl(stringResult[39]).ActivityIndicator, {});
        }
        tmp62 = tmp34Result7;
      }
    }
    items12[9] = tmp60;
    tmp63 = null;
    if (!isScoped) {
      tmp63 = null;
      if (hasItem) {
        str13 = "linked";
        if ("linked" !== found) {
          str14 = "database";
          if ("database" !== found) {
            str15 = "permissions";
          }
          tmp63 = tmp34Result;
        }
        tmp63 = null;
      }
    }
    items12[10] = tmp63;
    obj30.children = items12;
    obj24.children = tmp44(tmp45, obj30);
    return tmp34(intl(stringResult[27]).ActionSheet, obj24);
  }
}
function SettingsTabStrip(tabs) {
  tabs = tabs.tabs;
  ({ selected, onSelect: importDefault } = tabs);
  let index;
  let setActiveIndex;
  const tmp2 = require("useMeasuredLayout")();
  const width = tmp2.width;
  let num = 0;
  ({ ref, onLayout } = tmp2);
  if (undefined !== width) {
    num = width;
  }
  items = [tabs];
  const memo = noop.useMemo(
    () =>
      tabs.map((id) => {
        obj = { id, label: null, page: null };
        const intl = tabs(index[26]).intl;
        obj.label = intl.string(closure_1_15[id]);
        return obj;
      }),
    items,
  );
  obj = tabs(index[40]);
  const segmentedControlState = obj.useSegmentedControlState({
    items: memo,
    pageWidth: num,
    defaultIndex: Math.max(0, tabs.indexOf(selected)),
    onSetActiveIndex(arg0) {
      if (null != tabs[arg0]) {
        importDefault(tmp);
      }
    },
  });
  index = tabs.indexOf(selected);
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items1 = [index, setActiveIndex];
  const effect = noop.useEffect(() => {
    if (index >= 0) {
      setActiveIndex(tmp, false);
    }
  }, items1);
  const obj3 = { ref, onLayout, children: null };
  if (tabs.length > 3) {
    const obj4 = { state: segmentedControlState };
    let tmp8Result = closure_12(tmp4(tmp[41]).Tabs, obj4);
  } else {
    const obj5 = { state: segmentedControlState };
    tmp8Result = closure_12(tmp4(tmp[42]).SegmentedControl, obj5);
  }
  obj3.children = tmp8Result;
  return closure_12(View, obj3);
}
const View = fn(17).View;
let ConjureProjectStore = fn(5489);
({ canPublishProject: closure_9, isProjectOwner: closure_10 } = ConjureProjectStore);
let ConjureProjectStore = ConjureProjectStore_mod;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const ConjureSettingsSheet = "ConjureSettingsSheet";
let obj = {
  project: _modDef4451.W0eQfN,
  app: _modDef4451.lFaJYF,
  secrets: _modDef4451.vDpCPU,
  permissions: _modDef4451.mfJiDj,
  model: _modDef4451.Rs3qc9,
  linked: _modDef4451.fBEHdq,
  database: _modDef4451["8sBs86"],
  experimental: _modDef4451["0Pe9uw"],
};
const createStyles = fn(5310);
let closure_16 = createStyles.createStyles((paddingBottom) => {
  obj = { container: { gap: nativeDefault.space.PX_16, paddingBottom }, footer: null };
  const obj2 = { gap: nativeDefault.space.PX_16, paddingBottom };
  obj.footer = {
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_12,
    gap: nativeDefault.space.PX_8,
  };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/native/ConjureSettingsSheet.tsx");

export default ConjureSettingsSheet;
export const CONJURE_SETTINGS_SHEET_KEY = "ConjureSettingsSheet";
export function openConjureProjectSettings(c1, guildId, callback5) {
  const obj2 = {
    key: ConjureSettingsSheet,
    content: application_id(ConjureSettingsSheet, {
      projectId: importDefault,
      guildId,
      isPreview: true,
      onOpenChat: callback5,
    }),
  };
  ActionSheetActionCreators.showActionSheet(obj2);
}
