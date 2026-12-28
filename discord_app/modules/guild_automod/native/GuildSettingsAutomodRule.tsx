// discord_app/modules/guild_automod/native/GuildSettingsAutomodRule.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import ClipboardUtils from "../../../utils/ClipboardUtils.native.tsx";
import GuildSettingsActionCreatorsDefault from "../../guild_settings/GuildSettingsActionCreators.tsx";
import AutomodRuleUtils from "../AutomodRuleUtils.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const useAutomodRulesList = fn(20924).useAutomodRulesList;
const GuildSettingsAutomodRuleStore = fn(20926);
({ useAutomodEditingRuleActions: metroImportDefault, useAutomodEditingRuleState: closure_8 } =
  GuildSettingsAutomodRuleStore);
const MAX_RULE_NAME_LENGTH = fn(13032).MAX_RULE_NAME_LENGTH;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11, Fragment: closure_12 } = jsxProd);
let c13 = "automod-delete-rule";
const createStyles = fn(5398);
let obj2 = {
  stack: { marginTop: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING },
};
let closure_14 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_automod/native/GuildSettingsAutomodRule.tsx");

export default function GuildSettingsAutomodRule(guildId) {
  guildId = guildId.guildId;
  const triggerType = guildId.triggerType;
  let rulesByTriggerType;
  let hasChanges;
  let isLoading;
  closure_12 = undefined;
  let memo;
  let ref;
  closure_16 = undefined;
  closure_17 = undefined;
  let callback1;
  let name;
  let callback2;
  const tmp = memo();
  const navigation = guildId(rulesByTriggerType[9]).useNavigation();
  const tmp5 = hasChanges(guildId);
  rulesByTriggerType = tmp5.rulesByTriggerType;
  const updateRule = tmp5.updateRule;
  const removeRule = tmp5.removeRule;
  const tmp6 = isLoading();
  const editingRule = tmp6.editingRule;
  hasChanges = tmp6.hasChanges;
  const setEditingRule = tmp6.setEditingRule;
  const tmp7 = setEditingRule();
  isLoading = tmp7.isLoading;
  const errorMessage = tmp7.errorMessage;
  const saveEditingRule = tmp7.saveEditingRule;
  const cancelEditingRule = tmp7.cancelEditingRule;
  let applicationId = null;
  if (null != editingRule) {
    applicationId = null;
    if (tmp2Result.isRuleApplicationFilter(editingRule)) {
      applicationId = editingRule.triggerMetadata.applicationId;
    }
    tmp2Result = tmp2(tmp3[10]);
  }
  items = [cancelEditingRule];
  const callback = editingRule.useCallback(() => {
    cancelEditingRule();
    GuildSettingsActionCreatorsDefault.close();
  }, items);
  const tmp11 = navigation(rulesByTriggerType[12])({
    applicationId,
    shouldFetch: null != applicationId,
    entryPoint: "automod",
    location: "GuildSettingsAutomodRule",
    onBeforeOpen: callback,
  });
  closure_12 = tmp11;
  let obj = guildId(rulesByTriggerType[9]);
  let obj2 = {
    applicationId,
    shouldFetch: null != applicationId,
    entryPoint: "automod",
    location: "GuildSettingsAutomodRule",
    onBeforeOpen: callback,
  };
  guildId(rulesByTriggerType[13]).useIsUndeletableMentionSpamRule(guildId, triggerType);
  const DeveloperMode = tmp2(tmp3[14]).DeveloperMode;
  const setting = DeveloperMode.useSetting();
  const items1 = [rulesByTriggerType];
  memo = editingRule.useMemo(() => AutomodRuleUtils.getRulesFromTriggerTypeMap(rulesByTriggerType), items1);
  ref = editingRule.useRef(null);
  const items2 = [errorMessage];
  const effect = editingRule.useEffect(() => {
    if (null != errorMessage) {
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0, animated: true });
      }
    }
  }, items2);
  const items3 = [cancelEditingRule];
  const effect1 = editingRule.useEffect(() => cancelEditingRule, items3);
  const tmp17 = removeRule(editingRule.useState(false), 2);
  closure_16 = tmp17[1];
  let tmp18 = null != editingRule;
  if (tmp18) {
    tmp18 = !tmp2(tmp3[10]).isBackendPersistedRule(editingRule);
    const tmp2Result5 = tmp2(tmp3[10]);
  }
  let tmp19 = hasChanges;
  if (!hasChanges) {
    tmp19 = tmp18;
  }
  if (tmp19) {
    tmp19 = !tmp17[0];
  }
  closure_17 = tmp19;
  const items4 = [saveEditingRule, memo, updateRule, navigation];
  callback1 = obj3.useCallback(
    updateRule(function* () {
      if (c3 === 2) {
        c3 = 3;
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
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_0 = tmp2;
              closure_128_0 = undefined;
              c2 = 1;
              c3 = 1;
              const obj4 = { value: saveEditingRule(memo), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            if (null != closure_128_0) {
              closure_129_3(closure_128_0);
              if (closure_129_1.isFocused()) {
                closure_129_1.pop();
              }
            }
            c3 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp20) {
          c3 = tmp;
          throw tmp20;
        }
      }
    }),
    items4,
  );
  name = undefined;
  if (editingRule != null) {
    name = editingRule.name;
  }
  const items5 = [hasChanges, name];
  callback2 = obj3.useCallback(() => {
    if (hasChanges) {
      let _Promise1 = new _Promise((arg0) => {
        closure_0 = arg0;
        const obj2 = {
          key: "automod-unsaved-changes",
          title: null,
          content: null,
          confirmText: null,
          onConfirm: null,
          onCloseCallback: null,
        };
        const intl = guildId(rulesByTriggerType[16]).intl;
        obj2.title = intl.string(guildId(rulesByTriggerType[16]).t.kknTmH);
        const intl2 = guildId(rulesByTriggerType[16]).intl;
        obj2.content = intl2.format(guildId(rulesByTriggerType[16]).t["ff/gx7"], { ruleName });
        const intl3 = guildId(rulesByTriggerType[16]).intl;
        obj2.confirmText = intl3.string(guildId(rulesByTriggerType[16]).t["cY+Oob"]);
        obj2.onConfirm = function onConfirm() {
          return closure_0(true);
        };
        obj2.onCloseCallback = function onCloseCallback() {
          return closure_0(false);
        };
        guildId(rulesByTriggerType[15]).showConfirmModal(obj2);
      });
    } else {
      _Promise1 = _Promise.resolve(true);
    }
    return _Promise1;
  }, items5);
  const items6 = [navigation, isLoading, tmp19, callback1, callback2, name];
  const effect2 = obj3.useEffect(() => {
    if (isLoading) {
      let fn = () => null;
    } else {
      fn = NavigatorHeader.getHeaderConditionalBackButton(callback2);
    }
    const obj2 = { headerLeft: fn, headerRight: null, headerTitle: null };
    if (isLoading) {
      let fn2 = () => saveEditingRule(guildId(rulesByTriggerType[17]).HeaderSubmittingIndicator, {});
    } else if (closure_17) {
      fn2 = () => {
        const obj = { onPress, text: null };
        const intl = guildId(rulesByTriggerType[16]).intl;
        obj.text = intl.string(guildId(rulesByTriggerType[16]).t["R3BPH+"]);
        return saveEditingRule(guildId(rulesByTriggerType[18]).HeaderActionButton, obj);
      };
    }
    obj2.headerRight = fn2;
    obj2.headerTitle = function headerTitle() {
      let str = name;
      if (name == null) {
        str = "";
      }
      const obj = { title: str, subtitle: null };
      const intl = guildId(rulesByTriggerType[16]).intl;
      obj.subtitle = intl.string(guildId(rulesByTriggerType[16]).t.uRelgx);
      return saveEditingRule(guildId(rulesByTriggerType[17]).NavigatorHeader, obj);
    };
    navigation.setOptions(obj2);
  }, items6);
  let tmp33Result2 = null;
  if (null != editingRule) {
    tmp33Result2 = null;
    if (editingRule.triggerType === triggerType) {
      let obj4 = { ref, contentContainerStyle: guildId.contentContainerStyle, children: null };
      let obj5 = { style: tmp.stack, spacing: tmp10(tmp3[8]).space.PX_24, children: null };
      let tmp35Result = null != errorMessage;
      if (tmp35Result) {
        let obj6 = {
          variant: "body-sm/normal",
          color: "text-feedback-critical",
          accessibilityLiveRegion: "polite",
          children: errorMessage,
        };
        tmp35Result = tmp35(tmp2(tmp3[21]).Text, obj6);
      }
      const items7 = [tmp35Result, , , , , , ,];
      const result = tmp2(tmp3[10]).isRuleApplicationFilter(editingRule);
      let tmp35Result4 = !result;
      if (!result) {
        const obj7 = { label: null, placeholder: null, maxLength: null, value: null, onChange: null };
        let intl = tmp2(tmp3[16]).intl;
        obj7.label = intl.string(tmp2(tmp3[16]).t.WVAHxF);
        let intl2 = tmp2(tmp3[16]).intl;
        obj7.placeholder = intl2.string(tmp2(tmp3[16]).t["5AO43K"]);
        obj7.maxLength = errorMessage;
        obj7.value = editingRule.name;
        obj7.onChange = function onChange(name) {
          const obj = {};
          const merged = Object.assign(editingRule);
          obj.name = name;
          if (!isLoading) {
            setEditingRule(obj, true);
          }
        };
        tmp35Result4 = tmp35(tmp2(tmp3[22]).TextInput, obj7);
      }
      function handleChangeRule(id) {
        if (!isLoading) {
          setEditingRule(id, true);
        }
      }
      items7[1] = tmp35Result4;
      const obj8 = { label: null, value: null, onValueChange: null, start: true, end: true };
      let intl3 = tmp2(tmp3[16]).intl;
      obj8.label = intl3.string(tmp2(tmp3[16]).t.WrleYK);
      obj8.value = editingRule.enabled;
      obj8.onValueChange = function onValueChange(enabled) {
        const obj = {};
        const merged = Object.assign(editingRule);
        obj.enabled = enabled;
        if (!isLoading) {
          setEditingRule(obj, true);
        }
      };
      items7[2] = saveEditingRule(tmp2(tmp3[23]).TableSwitchRow, obj8);
      const obj9 = {
        rule: editingRule,
        onChangeRule: handleChangeRule,
        onValidityChange(arg0) {
          return closure_16(!arg0);
        },
      };
      items7[3] = saveEditingRule(tmp10(tmp3[24]), obj9);
      const obj10 = { rule: editingRule, onChangeRule: handleChangeRule };
      items7[4] = saveEditingRule(tmp10(tmp3[25]), obj10);
      const obj11 = { rule: editingRule, onChangeRule: handleChangeRule };
      items7[5] = saveEditingRule(tmp10(tmp3[26]), obj11);
      let tmp35Result5 = null;
      if (null != tmp11) {
        const obj12 = { hasIcons: true, children: null };
        const obj13 = { icon: null, label: null, trailing: null, onPress: null };
        const obj14 = { IconComponent: tmp2(tmp3[30]).MagicWandIcon };
        obj13.icon = tmp35(tmp2(tmp3[29]).TableRowIcon, obj14);
        obj13.label = tmp11.label;
        obj13.trailing = tmp35(tmp2(tmp3[31]).TableRowArrow, {});
        obj13.onPress = updateRule(function* () {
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
                  const obj4 = { value: callback2(), done: false };
                  return obj4;
                }
              } else if (arg0 === 1) {
                c2 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                if (value) {
                  closure_128_12.onEdit();
                }
                c2 = 3;
                return { value: "JSON", done: null };
              }
            } catch (tmp9) {
              c2 = tmp;
              throw tmp9;
            }
          }
        });
        obj12.children = tmp35(tmp2(tmp3[28]).TableRow, obj13);
        tmp35Result5 = tmp35(tmp2(tmp3[27]).TableRowGroup, obj12);
      }
      items7[6] = tmp35Result5;
      let tmp33Result = !tmp18;
      if (!tmp18) {
        const obj15 = { variant: "danger", label: null, onPress: null, disabled: null };
        let intl4 = tmp2(tmp3[16]).intl;
        obj15.label = intl4.string(tmp2(tmp3[16]).t["92m/01"]);
        obj15.onPress = function handleDeleteRule() {
          if (null != editingRule) {
            const id = editingRule.id;
            const showConfirmModal = guildId(rulesByTriggerType[15]).showConfirmModal;
            const obj2 = { key, title: null, content: null, confirmText: null, onConfirm: null };
            const intl5 = guildId(rulesByTriggerType[16]).intl;
            const string = intl5.string;
            const t = guildId(rulesByTriggerType[16]).t;
            if (key) {
              obj2.title = string(t.MmpqMC);
              const intl3 = guildId(rulesByTriggerType[16]).intl;
              obj2.content = intl3.string(guildId(rulesByTriggerType[16]).t.XMdBLw);
              const intl4 = guildId(rulesByTriggerType[16]).intl;
              obj2.confirmText = intl4.string(guildId(rulesByTriggerType[16]).t.BddRzS);
              obj2.onConfirm = function onConfirm() {};
              showConfirmModal(obj2);
            } else {
              obj2.title = string(t.Hy8XgL);
              let intl = guildId(rulesByTriggerType[16]).intl;
              let obj = { ruleName: editingRule.name };
              obj2.content = intl.format(guildId(rulesByTriggerType[16]).t.hO7PgW, obj);
              const intl2 = guildId(rulesByTriggerType[16]).intl;
              obj2.confirmText = intl2.string(guildId(rulesByTriggerType[16]).t["cY+Oob"]);
              closure_0 = updateRule(function* () {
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
                        const obj5 = { value, done: true };
                        return obj5;
                      } else {
                        closure_2 = tmp3;
                        closure_1 = tmp7;
                        let v0 = 1;
                        c5 = 2;
                        c6 = 1;
                        const obj6 = { value: closure_0(13037).deleteAutomodRule(id, closure_0), done: false };
                        return obj6;
                      }
                    } else if (1 === tmp7) {
                      v0 = 0;
                      closure_129_0 = closure_3;
                      const aPIError = new closure_0(6078).APIError(closure_129_0);
                      const anyErrorMessage = aPIError.getAnyErrorMessage();
                      closure_0 = anyErrorMessage;
                      if (anyErrorMessage == null) {
                        const intl = closure_0(1114).intl;
                        closure_0 = intl.string(closure_0(1114).t.fEptJP);
                      }
                      closure_0(6115).presentError(closure_0);
                      throw closure_129_0;
                    } else if (arg0 === 1) {
                      c6 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      v0 = 0;
                      c6 = 3;
                      const obj = { value, done: true };
                      return obj;
                    } else {
                      v0 = 0;
                      v0(closure_130_1, closure_0);
                      closure_1.pop();
                      c6 = 3;
                      return { value: "JSON", done: null };
                    }
                  } catch (tmp41) {
                    closure_3 = tmp41;
                    if (tmp4 === v0) {
                      c6 = tmp2;
                      throw tmp41;
                    } else {
                      c5 = tmp;
                    }
                  }
                }
              });
              obj2.onConfirm = function onConfirm() {
                const self = this;
                const apply = closure_0.apply;
                if (typeof apply === "unknown") {
                  let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                } else {
                  applyArgumentsResult = apply(self, arguments);
                }
                return applyArgumentsResult;
              };
              showConfirmModal(obj2);
            }
            const tmp24 = guildId(rulesByTriggerType[15]);
          }
        };
        obj15.disabled = isLoading;
        const items8 = [tmp35(tmp2(tmp3[28]).TableRow, obj15)];
        let tmp35Result6 = setting;
        if (setting) {
          const obj16 = { label: null, onPress: null };
          let intl5 = tmp2(tmp3[16]).intl;
          obj16.label = intl5.string(tmp2(tmp3[16]).t.F64hjn);
          obj16.onPress = function handleCopyRuleId() {
            if (null != editingRule) {
              ClipboardUtils.copy(tmp.id);
              ToastUtils.presentIdCopied();
            }
          };
          tmp35Result6 = tmp35(tmp2(tmp3[28]).TableRow, obj16);
        }
        const obj17 = { hasIcons: false, children: null };
        items8[1] = tmp35Result6;
        obj17.children = items8;
        tmp33Result = tmp33(tmp2(tmp3[27]).TableRowGroup, obj17);
      }
      const obj18 = { children: null };
      items7[7] = tmp33Result;
      obj5.children = items7;
      obj4.children = cancelEditingRule(tmp2(tmp3[20]).Stack, obj5);
      const items9 = [saveEditingRule(tmp2(tmp3[19]).Form, obj4), saveEditingRule(tmp2(tmp3[36]).NavScrim, {})];
      obj18.children = items9;
      tmp33Result2 = tmp33(closure_12, obj18);
      const tmp2Result6 = tmp2(tmp3[10]);
    }
  }
  return tmp33Result2;
}
