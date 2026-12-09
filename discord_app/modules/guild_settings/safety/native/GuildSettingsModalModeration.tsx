// discord_app/modules/guild_settings/safety/native/GuildSettingsModalModeration.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import HelpdeskUtilsDefault from "../../../../utils/HelpdeskUtils.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import TableRadioRow from "../../../../design/components/TableRow/native/TableRadioRow.native.tsx";
import NavScrim from "../../../../design/components/Navigator/native/NavScrim.android.tsx";
import HeaderActionButton from "../../../../design/components/Navigator/native/HeaderActionButton.native.tsx";
import Form from "../../../../design/void/Form/native/index.tsx";
import GuildSettingsActionCreatorsDefault from "../../GuildSettingsActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
import GuildSettingsStore from "../../GuildSettingsStore.tsx";

require = fn;
function GuildSettingsOwnerConfiguredContentLevel(guild) {
  guild = guild.guild;
  let DEFAULT = guild.ownerConfiguredContentLevel;
  if (DEFAULT == null) {
    DEFAULT = constants4.DEFAULT;
  }
  items = [GuildStore];
  const stateFromStores = guild(504).useStateFromStores(items, () => GuildStore.getGuild(guild.id));
  let obj = guild(504);
  const tmp5 = closure_4(stateFromStores);
  const isAgeRestrictedServerSettingVisible = guild(11615).useIsAgeRestrictedServerSettingVisible(stateFromStores);
  let obj2 = guild(11615);
  const restrictedServerSettingNotice = guild(11615).useRestrictedServerSettingNotice(stateFromStores);
  let tmp10Result = null;
  if (isAgeRestrictedServerSettingVisible) {
    const obj4 = { spacing: nativeDefault.space.PX_8, children: null };
    const obj5 = { title: null, hasIcons: false, description: null, children: null };
    const intl = tmp2(1113).intl;
    obj5.title = intl.string(tmp2(1113).t.YJlvBM);
    const intl2 = tmp2(1113).intl;
    const obj6 = { helpArticleLink: HelpdeskUtilsDefault.getArticleURL(constants2.NSFW_SERVER_AGE_RESTRICTION) };
    obj5.description = intl2.format(tmp2(1113).t.iyQQ62, obj6);
    const obj8 = { label: null, value: null, onValueChange: null, disabled: null };
    const intl3 = tmp2(1113).intl;
    obj8.label = intl3.string(tmp2(1113).t.N9xEJF);
    obj8.value = DEFAULT === constants4.AGE_RESTRICTED;
    obj8.onValueChange = tmp8;
    obj8.disabled = tmp5;
    obj5.children = closure_12(tmp2(7672).TableSwitchRow, obj8);
    const items1 = [closure_12(tmp2(6908).TableRowGroup, obj5, "filter-section")];
    let tmp12Result = null;
    if (null != restrictedServerSettingNotice) {
      const obj9 = { type: "info", message: restrictedServerSettingNotice, role: "none" };
      tmp12Result = closure_12(tmp2(8056).InlineNotice, obj9);
    }
    items1[1] = tmp12Result;
    obj4.children = items1;
    tmp10Result = closure_13(tmp2(5724).Stack, obj4);
  }
  return tmp10Result;
}
let closure_4 = fn(5071).isGuildAgeRestrictedByDiscord;
const Constants = fn(1071);
({
  GuildFeatures: closure_8,
  HelpdeskArticles: closure_9,
  Permissions: closure_10,
  GuildNSFWContentLevel: closure_11,
} = Constants);
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = jsxProd);
const createStyles = fn(5204);
let obj2 = { stack: { paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING } };
let closure_15 = createStyles.createLegacyClassComponentStyles(obj2);
const PureComponent = noop.PureComponent;
class GuildSettingsModalModeration extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.handleSaveChanges = function handleSaveChanges() {
      const guild = applyArgumentsResult.props.guild;
      GuildSettingsActionCreatorsDefault.saveGuild(guild.id, {
        verificationLevel: guild.verificationLevel,
        explicitContentFilter: guild.explicitContentFilter,
        ownerConfiguredContentLevel: guild.ownerConfiguredContentLevel,
      });
    };
    return applyArgumentsResult;
  }
}
const prototype = GuildSettingsModalModeration.prototype;
prototype["componentDidMount"] = function componentDidMount() {
  this.updateNavigation();
};
prototype["componentDidUpdate"] = function componentDidUpdate(arg0) {
  this.updateNavigation(arg0);
};
prototype["updateNavigation"] = function updateNavigation(submitting) {
  const self = this;
  ({ submitting, hasChanges, navigation } = this.props);
  if (!tmp) {
    let fn;
    if (submitting) {
      fn = () => null;
    }
    let setOptionsResult = { headerLeft: fn, headerRight: null };
    if (submitting) {
      let fn2 = () => closure_1_12(self(dependencyMap[19]).HeaderSubmittingIndicator, {});
    } else if (hasChanges) {
      fn2 = () => {
        const obj = { onPress: self.handleSaveChanges, text: null };
        const intl = util.intl;
        obj.text = intl.string(util.t["R3BPH+"]);
        return application_id(HeaderActionButton.HeaderActionButton, obj);
      };
    }
    setOptionsResult.headerRight = fn2;
    setOptionsResult = navigation.setOptions(setOptionsResult);
  }
};
prototype["renderVerificationLevelSection"] = function renderVerificationLevelSection() {
  const self = this;
  const guild = this.props.guild;
  let obj = { hasIcons: false, title: null, description: null, value: null, onChange: null, children: null };
  const intl = self(1113).intl;
  obj.title = intl.string(self(1113).t.DpRdYK);
  const intl2 = self(1113).intl;
  obj.description = intl2.format(self(1113).t.iuRk2j, {});
  obj.value = guild.verificationLevel;
  obj.onChange = function onChange(verificationLevel) {
    return self.handleVerificationLevelChange(verificationLevel);
  };
  const features = guild.features;
  const verificationLevelOptions = self(16814).generateVerificationLevelOptions(features.has(constants.COMMUNITY));
  obj.children = verificationLevelOptions.map((item) => {
    ({ name, color, value } = item);
    ({ desc, disabled } = item);
    const obj = { value, label: null, subLabel: null, disabled: null };
    let tmpResult = name;
    if (null != color) {
      const obj2 = { variant: "body-md/semibold", style: null, children: null };
      const obj3 = { color };
      obj2.style = obj3;
      obj2.children = name;
      tmpResult = application_id(Text_Text.Text, obj2);
    }
    obj.label = tmpResult;
    obj.subLabel = desc;
    const canManageGuild = self.props.canManageGuild;
    let tmp5 = !canManageGuild;
    if (canManageGuild) {
      tmp5 = disabled;
    }
    obj.disabled = tmp5;
    return application_id(TableRadioRow.TableRadioRow, obj, "level-" + value);
  });
  return closure_12(self(6906).TableRadioGroup, obj, "level-section");
};
prototype["renderExplicitContentFilter"] = function renderExplicitContentFilter() {
  const self = this;
  const guild = this.props.guild;
  let obj = { hasIcons: false, title: null, description: null, value: null, onChange: null, children: null };
  const intl = self(1113).intl;
  obj.title = intl.string(self(1113).t.bPgfJz);
  const intl2 = self(1113).intl;
  const obj2 = { helpdeskArticle: HelpdeskUtilsDefault.getArticleURL(constants2.SAFE_DIRECT_MESSAGING) };
  obj.description = intl2.format(self(1113).t.BI4ukC, obj2);
  obj.value = guild.explicitContentFilter;
  obj.onChange = function onChange(explicitContentFilter) {
    return self.handleExplicitContentFilterChange(explicitContentFilter);
  };
  const features = guild.features;
  const contentFilterOptions = self(16814).generateContentFilterOptions(features.has(constants.COMMUNITY));
  obj.children = contentFilterOptions.map((value) => {
    value = value.value;
    ({ name, desc, disabled } = value);
    const obj = { value, label: name, subLabel: desc, disabled: null };
    const canManageGuild = self.props.canManageGuild;
    let tmp2 = !canManageGuild;
    if (canManageGuild) {
      tmp2 = disabled;
    }
    obj.disabled = tmp2;
    return application_id(TableRadioRow.TableRadioRow, obj, "filter-" + value);
  });
  return closure_12(self(6906).TableRadioGroup, obj, "filter-section");
};
prototype["render"] = function render() {
  const props = this.props;
  let canManageGuild = props.canManageGuild;
  ({ guild, hasChanges } = props);
  const obj = { contentContainerStyle: null, children: null };
  items = [{ paddingTop: 16 }, this.props.contentContainerStyle];
  obj.contentContainerStyle = items;
  const obj2 = { style: closure_15(this.context).stack, spacing: nativeDefault.space.PX_24, children: null };
  const items1 = [this.renderVerificationLevelSection(), this.renderExplicitContentFilter()];
  if (canManageGuild) {
    const obj3 = { guild, hasChanges };
    canManageGuild = application_id(GuildSettingsOwnerConfiguredContentLevel, obj3);
  }
  const obj4 = { children: null };
  items1[2] = canManageGuild;
  obj2.children = items1;
  obj.children = state(Stack_Stack.Stack, obj2);
  const items2 = [application_id(Form.Form, obj), application_id(NavScrim.NavScrim, {})];
  obj4.children = items2;
  return state(gesture, obj4);
};
prototype["componentWillUnmount"] = function componentWillUnmount() {
  if (this.props.hasChanges) {
    GuildSettingsActionCreatorsDefault.cancelChanges(tmp.props.guild.id);
  }
};
prototype["handleVerificationLevelChange"] = function handleVerificationLevelChange(verificationLevel) {
  GuildSettingsActionCreatorsDefault.updateGuild({ verificationLevel });
};
prototype["handleExplicitContentFilterChange"] = function handleExplicitContentFilterChange(explicitContentFilter) {
  GuildSettingsActionCreatorsDefault.updateGuild({ explicitContentFilter });
};
GuildSettingsModalModeration.contextType = fn(5264).ThemeContext;
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/safety/native/GuildSettingsModalModeration.tsx");

export default function ConnectedGuildSettingsModalModeration(contentContainerStyle) {
  let guild;
  const navigation = guild(1506).useNavigation();
  const obj = guild(1506);
  items = [GuildSettingsStore];
  const stateFromStoresObject = guild(504).useStateFromStoresObject(items, () => {
    props = props.getProps();
    return { guild: props.guild, submitting: props.submitting, hasChanges: props.hasChanges };
  });
  guild = stateFromStoresObject.guild;
  ({ submitting, hasChanges } = stateFromStoresObject);
  guild(504);
  [][0] = PermissionStore;
  let tmp5 = null;
  if (null != guild) {
    const obj3 = {
      navigation,
      guild,
      submitting,
      hasChanges,
      canManageGuild: tmp4,
      contentContainerStyle: contentContainerStyle.contentContainerStyle,
    };
    tmp5 = closure_12(GuildSettingsModalModeration, obj3);
  }
  return tmp5;
}
