// discord_app/modules/guild_automod/native/GuildSettingsAutoModeration.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import TableRowGroup from "../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import AutomodTriggerConfigs from "../AutomodTriggerConfigs.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
const AutomodStore = fn(20917);
({
  useAutomodRulesList: closure_4,
  useAutomodRulesLoadFailed: hasOwnProperty,
  useSyncAutomodRulesEffect: closure_6,
} = AutomodStore);
let closure_7 = fn(20919).useAutomodEditingRuleState;
const Constants = fn(1071);
({ GuildSettingsSections: closure_8, HelpdeskArticles: closure_9 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11, Fragment: closure_12 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  stack: { marginTop: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING },
  loading: null,
};
let obj3 = { marginTop: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
obj2.loading = { paddingVertical: nativeDefault.space.PX_24 };
let closure_13 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_automod/native/GuildSettingsAutoModeration.tsx");

export default function GuildSettingsAutoModeration(contentContainerStyle) {
  const guildId = contentContainerStyle.guildId;
  let rulesByTriggerType;
  _slicedToArray = undefined;
  c4 = undefined;
  function renderTriggerType(guildId) {
    c0 = guildId;
    items = rulesByTriggerType[guildId];
    if (items == null) {
      items = [];
    }
    if (0 === items.length) {
      const obj2 = { triggerType: guildId, onPress: null };
      c0 = undefined;
      obj2.onPress = () => {
        if (focused.isFocused()) {
          let GUILD_AUTOMOD_RULE = closure_0;
          if (null != closure_0) {
            c3(GUILD_AUTOMOD_RULE);
          } else {
            c4(guildId, triggerType);
          }
          GUILD_AUTOMOD_RULE = constants.GUILD_AUTOMOD_RULE;
          const obj = { triggerType };
          focused.push(GUILD_AUTOMOD_RULE, obj);
        }
      };
      return closure_1_10(closure_1(rulesByTriggerType[11]), obj2, guildId);
    } else {
      const mapped = items.map((rule) => {
        triggerType = rule;
        return closure_2_10(
          focused(rulesByTriggerType[11]),
          {
            triggerType,
            rule,
            onPress: () => {
              if (focused.isFocused()) {
                let GUILD_AUTOMOD_RULE = closure_0;
                if (null != closure_0) {
                  c3(GUILD_AUTOMOD_RULE);
                } else {
                  c4(guildId, triggerType);
                }
                GUILD_AUTOMOD_RULE = constants.GUILD_AUTOMOD_RULE;
                const obj = { triggerType };
                focused.push(GUILD_AUTOMOD_RULE, obj);
              }
            },
          },
          rule.id,
        );
      });
      if (items.length < guildId(rulesByTriggerType[8]).triggerConfigs[guildId].perGuildMaxCount) {
        let obj = { triggerType: guildId, onPress: null };
        c0 = undefined;
        obj.onPress = () => {
          if (focused.isFocused()) {
            let GUILD_AUTOMOD_RULE = closure_0;
            if (null != closure_0) {
              c3(GUILD_AUTOMOD_RULE);
            } else {
              c4(guildId, triggerType);
            }
            GUILD_AUTOMOD_RULE = constants.GUILD_AUTOMOD_RULE;
            const obj = { triggerType };
            focused.push(GUILD_AUTOMOD_RULE, obj);
          }
        };
        const _HermesInternal = HermesInternal;
        mapped.push(closure_1_10(closure_1(rulesByTriggerType[12]), obj, "" + guildId + "-add"));
        const tmp4 = closure_1(rulesByTriggerType[12]);
      }
      return mapped;
    }
  }
  const tmp = closure_13();
  importDefault = guildId(rulesByTriggerType[10]).useNavigation();
  let tmp4 = _slicedToArray(closure_6(guildId), 2);
  const first = tmp4[0];
  let obj = guildId(rulesByTriggerType[10]);
  rulesByTriggerType = c4(guildId).rulesByTriggerType;
  const tmp6 = renderTriggerType(guildId);
  ({ setEditingRule: c3, createNewEditingRule: c4 } = closure_7());
  const tmp7 = closure_7();
  const availableTriggerTypes = guildId(rulesByTriggerType[8]).useAvailableTriggerTypes(guildId);
  const obj3 = { contentContainerStyle: contentContainerStyle.contentContainerStyle, children: null };
  const obj4 = { style: tmp.stack, spacing: require("native").space.PX_24, children: null };
  const obj5 = { children: null };
  const obj6 = { variant: "body-sm/normal", color: "text-default", children: null };
  let intl = guildId(rulesByTriggerType[9]).intl;
  obj6.children = intl.string(guildId(rulesByTriggerType[9]).t.EwuSCR);
  items = [closure_10(guildId(rulesByTriggerType[15]).Text, obj6)];
  const obj7 = { variant: "body-sm/normal", color: "text-default", children: null };
  let intl2 = guildId(rulesByTriggerType[9]).intl;
  const obj8 = { helpUrl: null };
  let obj2 = guildId(rulesByTriggerType[8]);
  obj8.helpUrl = require("HelpdeskUtils").getArticleURL(constants2.GUILD_AUTOMOD_BLOCKED_MESSAGE);
  obj7.children = intl2.format(guildId(rulesByTriggerType[9]).t["B+sgGt"], obj8);
  items[1] = closure_10(guildId(rulesByTriggerType[15]).Text, obj7);
  obj5.children = items;
  const items1 = [closure_11(guildId(rulesByTriggerType[14]).Stack, obj5)];
  if (tmp6) {
    const obj10 = { type: "critical", role: "alert", message: null, action: null };
    const intl3 = tmp2(tmp3[9]).intl;
    obj10.message = intl3.string(tmp2(tmp3[9]).t.fEptJP);
    const obj11 = { text: null, onPress: null, loading: null };
    const intl4 = tmp2(tmp3[9]).intl;
    obj11.text = intl4.string(tmp2(tmp3[9]).t["7NqTJn"]);
    obj11.onPress = tmp4[1];
    obj11.loading = first;
    obj10.action = obj11;
    let mapped = closure_10(tmp2(tmp3[17]).InlineNotice, obj10);
  } else if (first) {
    const obj12 = { style: tmp.loading };
    mapped = closure_10(tmp2(tmp3[18]).ActivityIndicator, obj12);
  } else {
    const _Object = Object;
    const entries = Object.entries(availableTriggerTypes);
    mapped = entries.map((item) => {
      [tmp, arr] = item;
      if (0 === arr.length) {
        return null;
      } else {
        let obj = dependencyMap;
        if (AutomodTriggerConfigs.AutomodTriggerCategory.MEMBERS === tmp) {
          const intl2 = util.intl;
          let stringResult = intl2.string(util.t.sx4E5v);
        } else if (AutomodTriggerConfigs.AutomodTriggerCategory.CONTENT === tmp) {
          const intl = util.intl;
          stringResult = intl.string(util.t.fphZb0);
        }
        obj = { title: stringResult, hasIcons: true, children: arr.map(renderTriggerType) };
        refs(TableRowGroup.TableRowGroup, obj, tmp);
      }
    });
  }
  const obj13 = { children: null };
  items1[1] = mapped;
  obj4.children = items1;
  obj3.children = closure_11(guildId(rulesByTriggerType[14]).Stack, obj4);
  const items2 = [
    closure_10(guildId(rulesByTriggerType[13]).Form, obj3),
    closure_10(guildId(rulesByTriggerType[20]).NavScrim, {}),
  ];
  obj13.children = items2;
  return closure_11(closure_12, obj13);
}
