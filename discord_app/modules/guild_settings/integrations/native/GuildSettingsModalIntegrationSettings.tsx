// discord_app/modules/guild_settings/integrations/native/GuildSettingsModalIntegrationSettings.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import Pressables from "../../../../design/void/Pressables/native/Pressables.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import TableRadioRow from "../../../../design/components/TableRow/native/TableRadioRow.native.tsx";
import TableSwitchRow from "../../../../design/components/TableRow/native/TableSwitchRow.native.tsx";
import GuildSettingsActionCreatorsDefault from "../../GuildSettingsActionCreators.tsx";
import _modDef20586 from "../../../../../_runtime/metro/20586__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildRoleStore from "../../../../stores/GuildRoleStore.tsx";
import GuildSettingsStore from "../../GuildSettingsStore.tsx";

require = fn;
function GraceOption(option) {
  const iter = option.option;
  const onPress = option.onPress;
  return timestampProducer(TableRadioRow.TableRadioRow, {
    value: iter.value,
    label: iter.label,
    legacyCompat_onPress() {
      return onPress(iter.value);
    },
    legacyCompat_selected: option.integration.expire_grace_period === iter.value,
  });
}
function ForceSyncIcon(isSyncing) {
  if (isSyncing.isSyncing) {
    let tmp2Result = timestampProducer(ActivityIndicator, { animating: true, size: "small" });
  } else {
    const obj = { accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null };
    const intl = util.intl;
    obj.accessibilityLabel = intl.string(util.t["+Josox"]);
    obj.onPress = tmp;
    const obj2 = { source: _modDef20586 };
    obj.children = timestampProducer(TableRow.TableRow.Icon, obj2);
    tmp2Result = timestampProducer(Pressables.PressableOpacity, obj);
  }
  return tmp2Result;
}
function TwitchEmoticonsRow(integration) {
  integration = integration.integration;
  const obj = { helperText: null, hasIcons: false, children: null };
  const intl = util.intl;
  obj.helperText = intl.string(util.t["7r4OKg"]);
  const obj2 = { label: null, value: null, onValueChange: null, disabled: null };
  const intl2 = util.intl;
  obj2.label = intl2.string(util.t.bZBLBs);
  obj2.value = Boolean(integration.enable_emoticons);
  obj2.onValueChange = integration.onPress;
  obj2.disabled = integration.syncing;
  obj.children = timestampProducer(TableSwitchRow.TableSwitchRow, obj2);
  return timestampProducer(TableRowGroup.TableRowGroup, obj);
}
const ActivityIndicator = fn(17).ActivityIndicator;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault, Fragment: closure_8 } = jsxProd);
const createStyles = fn(5204);
let obj2 = {
  integrationLabel: { fontSize: 24 },
  integrationIcon: { width: 48, height: 48, marginRight: 16 },
  forceSyncIcon: { marginLeft: 10 },
  value: { textAlign: "right" },
  stackPadding: { paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING },
};
let closure_9 = createStyles.createLegacyClassComponentStyles(obj2);
const PureComponent = noop.PureComponent;
class GuildSettingsModalIntegrationSettings extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.handleExpireBehaviorChange = function handleExpireBehaviorChange(arg0) {
      ({ guildId, integration } = applyArgumentsResult.props);
      GuildSettingsActionCreatorsDefault.updateIntegration(
        guildId,
        integration.id,
        arg0,
        integration.expire_grace_period,
        integration.enable_emoticons,
      );
    };
    applyArgumentsResult.handleExpireGracePeriodChange = function handleExpireGracePeriodChange(arg0) {
      ({ guildId, integration } = applyArgumentsResult.props);
      GuildSettingsActionCreatorsDefault.updateIntegration(
        guildId,
        integration.id,
        integration.expire_behavior,
        arg0,
        integration.enable_emoticons,
      );
    };
    applyArgumentsResult.handleToggleEmotes = function handleToggleEmotes(arg0) {
      ({ guildId, integration } = applyArgumentsResult.props);
      GuildSettingsActionCreatorsDefault.updateIntegration(
        guildId,
        integration.id,
        integration.expire_behavior,
        integration.expire_grace_period,
        arg0,
      );
    };
    applyArgumentsResult.handleSync = function handleSync() {
      ({ guildId, integration } = applyArgumentsResult.props);
      GuildSettingsActionCreatorsDefault.syncIntegration(guildId, integration.id);
    };
    return applyArgumentsResult;
  }
}
GuildSettingsModalIntegrationSettings.prototype["render"] = function render() {
  const self = this;
  const iter = closure_9(this.context);
  const props = this.props;
  const integration = props.integration;
  const role_id = integration.role_id;
  let tmp = null;
  if (null != role_id) {
    tmp = props.guildRoles[role_id];
  }
  if (null != tmp) {
    let obj = { label: null, trailing: null };
    let intl = integration(1113).intl;
    obj.label = intl.string(integration(1113).t.eBtNBa);
    const obj2 = { style: iter.value, variant: "body-md/medium", color: "text-muted", children: tmp.name };
    obj.trailing = closure_6(integration(5725).Text, obj2);
    const tmp2 = closure_6(integration(6817).TableRow, obj);
  }
  if ("youtube" === integration.type) {
    const account = integration.account;
    let name;
    if (account != null) {
      name = account.name;
    }
    const intl2 = integration(1113).intl;
    let stringResult = intl2.string(integration(1113).t.A5MiqO);
    let RdUTrl = integration(1113).t["7lNtce"];
    let combined = name;
    let tmp12 = integration;
    let tmp15 = integration;
  } else {
    const _HermesInternal = HermesInternal;
    combined = "twitch.tv/" + integration.name;
    const intl9 = integration(1113).intl;
    stringResult = intl9.string(integration(1113).t["S/WCrG"]);
    RdUTrl = integration(1113).t.RdUTrl;
    const obj4 = { integration, onPress: self.handleToggleEmotes };
    tmp12 = integration;
    tmp15 = integration;
    const tmp13 = closure_6(TwitchEmoticonsRow, obj4);
  }
  value = self(7438).get(integration.type);
  if (null == value) {
    const _Object = Object;
    const values = Object.values(tmp12(20585).IntegrationExpireGracePeriodTypes);
    const found = values.filter(function isInteger(item) {
      return Number.isInteger(item);
    });
    const mapped = found.map((value) => {
      const obj = { value, label: null };
      const intl = integration(1113).intl;
      obj.label = intl.formatToPlainString(integration(1113).t.eGjmy5, { days: value });
      return obj;
    });
    const obj5 = { style: { flex: 1 }, contentContainerStyle: null, children: null };
    items = [{ paddingTop: 16 }, self.props.contentContainerStyle];
    obj5.contentContainerStyle = items;
    const obj6 = { style: iter.stackPadding, spacing: tmp16(575).space.PX_24, children: null };
    let str1;
    if (integration.user != null) {
      str1 = str.toString();
    }
    const obj7 = { hasIcons: true, children: null };
    const obj8 = { label: str1, subLabel: combined, icon: null };
    obj7.children = closure_6(tmp15(6817).TableRow, obj8);
    const items1 = [closure_6(tmp15(6908).TableRowGroup, obj7), , , ,];
    const obj9 = { title: null, hasIcons: false, children: null };
    const intl3 = tmp15(1113).intl;
    obj9.title = intl3.string(tmp15(1113).t.i17qFc);
    const intl4 = tmp15(1113).intl;
    let str2 = integration.subscriber_count;
    if (str2 == null) {
      str2 = "";
    }
    const obj10 = { label: null, subLabel: null, trailing: null };
    const obj11 = { subscribers: str2 };
    obj10.label = intl4.format(RdUTrl, obj11);
    const intl5 = tmp15(1113).intl;
    const obj12 = { datetime: tmp16(2175)(integration.synced_at).calendar() };
    obj10.subLabel = intl5.formatToPlainString(tmp15(1113).t["+42M+u"], obj12);
    let flag = integration.syncing;
    if (flag == null) {
      flag = false;
    }
    const obj13 = { children: null };
    const obj14 = { isSyncing: flag, onPress: self.handleSync };
    obj10.trailing = closure_6(ForceSyncIcon, obj14);
    const items2 = [closure_6(tmp15(6817).TableRow, obj10), tmp2];
    obj9.children = items2;
    items1[1] = closure_7(tmp15(6908).TableRowGroup, obj9);
    const obj16 = {
      title: stringResult,
      value: integration.expire_behavior,
      onChange: self.handleExpireBehaviorChange,
      hasIcons: false,
      children: null,
    };
    const obj17 = { value: tmp15(20587).IntegrationExpireBehaviorTypes.REMOVE_ROLE, label: null };
    const intl6 = tmp15(1113).intl;
    obj17.label = intl6.string(tmp15(1113).t["6kpw4i"]);
    const items3 = [closure_6(tmp15(6909).TableRadioRow, obj17)];
    const obj18 = { value: tmp15(20587).IntegrationExpireBehaviorTypes.KICK, label: null };
    const intl7 = tmp15(1113).intl;
    obj18.label = intl7.string(tmp15(1113).t.fQUQIJ);
    items3[1] = closure_6(tmp15(6909).TableRadioRow, obj18);
    obj16.children = items3;
    items1[2] = closure_7(tmp15(6906).TableRadioGroup, obj16);
    const obj19 = { title: null, hasIcons: false, children: null };
    const intl8 = tmp15(1113).intl;
    obj19.title = intl8.string(tmp15(1113).t.uiXMow);
    obj19.children = mapped.map((option, index) =>
      timestampProducer(GraceOption, { integration, option, onPress: self.handleExpireGracePeriodChange }, index),
    );
    items1[3] = closure_6(tmp15(6908).TableRowGroup, obj19);
    items1[4] = tmp13;
    obj6.children = items1;
    obj5.children = closure_7(tmp15(5724).Stack, obj6);
    const items4 = [closure_6(tmp15(8206).Form, obj5), closure_6(tmp15(7370).NavScrim, {})];
    obj13.children = items4;
    return closure_7(closure_8, obj13);
  } else {
    const tmp16Result = tmp16(5921);
    const tmp15Result = tmp15(1416);
    const tmp15Result2 = tmp15(5211);
    const icon = { source: null, style: null };
    icon.source = tmp15Result.makeSource(tmp15(5211).isThemeDark(props.theme) ? icon.darkPNG : icon.lightPNG);
    icon.style = iter.integrationIcon;
    closure_6(tmp16Result, icon);
    const tmp20 = tmp15(5211).isThemeDark(props.theme) ? icon.darkPNG : icon.lightPNG;
  }
  const obj3 = self(7438);
};
GuildSettingsModalIntegrationSettings.contextType = fn(5264).ThemeContext;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/guild_settings/integrations/native/GuildSettingsModalIntegrationSettings.tsx",
);

export default function ConnectedGuildSettingsModalIntegrationSettings(integrationId) {
  integrationId = integrationId.integrationId;
  items = [GuildSettingsStore];
  const stateFromStores = integrationId(504).useStateFromStores(items, () => guild.getGuild(), []);
  const obj = integrationId(504);
  const items1 = [GuildSettingsStore];
  const items2 = [integrationId];
  const stateFromStores1 = integrationId(504).useStateFromStores(
    items1,
    () => {
      const integrations = GuildSettingsStore.getProps().integrations;
      let found;
      if (integrations != null) {
        found = integrations.find((id) => {
          let hasItem = id.id === closure_1_0;
          if (hasItem) {
            const SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS = integrationId(
              dependencyMap[29],
            ).SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS;
            hasItem = SUPPORTED_SETTINGS_INTEGRATION_PLATFORMS.includes(id.type);
          }
          return hasItem;
        });
      }
      return found;
    },
    items2,
  );
  const obj2 = integrationId(504);
  const items3 = [GuildRoleStore];
  const stateFromStores2 = integrationId(504).useStateFromStores(items3, () => {
    let rolesSnapshot;
    if (null != stateFromStores) {
      rolesSnapshot = GuildRoleStore.getRolesSnapshot(tmp.id);
    }
    return rolesSnapshot;
  });
  let tmp5 = null;
  if (null != stateFromStores) {
    tmp5 = null;
    if (null != stateFromStores1) {
      tmp5 = null;
      if (null != stateFromStores2) {
        const obj4 = {
          guildId: stateFromStores.id,
          guildRoles: stateFromStores2,
          integration: stateFromStores1,
          theme: tmp4,
          contentContainerStyle: integrationId.contentContainerStyle,
        };
        tmp5 = closure_6(GuildSettingsModalIntegrationSettings, obj4);
      }
    }
  }
  return tmp5;
}
