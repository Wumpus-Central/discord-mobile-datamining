// discord_app/modules/guild_settings/integrations/native/GuildSettingsModalIntegrationBot.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import RobotIcon from "../../../../design/components/Icon/native/redesign/generated/RobotIcon.tsx";
import GuildSettingsModalIntegrationEmptyCardDefault from "GuildSettingsModalIntegrationEmptyCard.tsx";
import IntegrationAppUtils from "../../../integration_settings/IntegrationAppUtils.tsx";
import GuildSettingsModalIntegrationSectionTitleDefault from "GuildSettingsModalIntegrationSectionTitle.tsx";
import useIntegrationBotDefault from "../../../integration_settings/useIntegrationBot.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function BotDetails(arg0) {
  ({ guild, application } = arg0);
  const tmp = closure_6();
  importDefault = application(1505).useNavigation();
  const tmp5 = useIntegrationBotDefault(guild, application);
  if (null == tmp5) {
    return null;
  } else {
    ({ bot, roleIds } = tmp5);
    ({ member, grantedPermissions } = tmp5);
    const obj2 = { spacing: tmp4(575).space.PX_16, children: null };
    const obj3 = { direction: "horizontal", align: "center", spacing: tmp4(575).space.PX_8, children: null };
    const obj4 = { source: null, style: null };
    const tmp4Result = tmp4(5907);
    const obj5 = { id: application.id, guildMember: member, bot: null, icon: null, size: 24 };
    ({ bot: obj12.bot, icon: obj12.icon } = application);
    obj4.source = tmp4(1416).getApplicationIconSource(obj5);
    obj4.style = tmp.avatar;
    items = [closure_4(tmp4Result, obj4), ,];
    const obj6 = {
      variant: "body-md/semibold",
      color: "text-strong",
      lineClamp: 1,
      style: tmp.botName,
      children: null,
    };
    const intl4 = application(1113).intl;
    const obj7 = { user: bot.toString() };
    obj6.children = intl4.formatToPlainString(application(1113).t.GyhzGw, obj7);
    items[1] = closure_4(application(5711).Text, obj6);
    const obj8 = { verified: null };
    const tmp4Result3 = tmp4(1416);
    obj8.verified = bot.isVerifiedBot();
    items[2] = closure_4(tmp4(9233), obj8);
    obj3.children = items;
    const items1 = [closure_5(application(5710).Stack, obj3), ,];
    let tmp7Result = null;
    if (roleIds.length > 0) {
      const obj9 = { spacing: tmp4(575).space.PX_8, children: null };
      const obj10 = { variant: "heading-xs/semibold", color: "text-strong", children: null };
      const intl = application(1113).intl;
      const obj11 = { numRoles: roleIds.length };
      obj10.children = intl.formatToPlainString(application(1113).t.PCs0oo, obj11);
      const items2 = [closure_4(application(5711).Text, obj10)];
      const obj13 = { guildId: guild.id, guildMemberRoleIds: roleIds };
      items2[1] = closure_4(application(7643).RolesList, obj13);
      obj9.children = items2;
      tmp7Result = closure_5(application(5710).Stack, obj9);
    }
    items1[1] = tmp7Result;
    const obj14 = { label: null, subLabel: null, arrow: true, start: true, end: true, onPress: null };
    const intl2 = application(1113).intl;
    obj14.label = intl2.string(application(1113).t.xrmhRX);
    const intl3 = application(1113).intl;
    const obj15 = { count: grantedPermissions.length };
    obj14.subLabel = intl3.formatToPlainString(application(1113).t.WABWEC, obj15);
    obj14.onPress = function onPress() {
      return closure_1.push(GuildSettingsSections.INTEGRATION_BOT_PERMISSIONS, { applicationId: application.id });
    };
    items1[2] = closure_4(application(6803).TableRow, obj14);
    obj2.children = items1;
    return closure_5(application(5710).Stack, obj2);
  }
  const obj = application(1505);
}
const GuildSettingsSections = fn(1071).GuildSettingsSections;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5189);
let obj2 = { avatar: null, botName: null };
let size = { width: 24, height: 24, borderRadius: nativeDefault.radii.round };
obj2.avatar = size;
obj2.botName = { flexShrink: 1 };
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/guild_settings/integrations/native/GuildSettingsModalIntegrationBot.tsx",
);

export default function GuildSettingsModalIntegrationBot(application) {
  application = application.application;
  if (null == application.bot) {
    return null;
  } else {
    const obj2 = { spacing: nativeDefault.space.PX_8, children: null };
    const obj3 = { icon: null, title: null };
    const integrationHasBotResult = IntegrationAppUtils.integrationHasBot(application, tmp2);
    obj3.icon = RobotIcon.RobotIcon;
    const intl2 = util.intl;
    obj3.title = intl2.string(util.t.AOdOYr);
    items = [React4(GuildSettingsModalIntegrationSectionTitleDefault, obj3)];
    if (integrationHasBotResult) {
      const obj5 = { children: null };
      const obj6 = { guild: tmp, application };
      obj5.children = React4(BotDetails, obj6);
      let tmp11Result = React4(Card.Card, obj5);
    } else {
      const obj = { text: null };
      const intl = util.intl;
      obj.text = intl.string(util.t.pfLnza);
      tmp11Result = React4(GuildSettingsModalIntegrationEmptyCardDefault, obj);
      const tmp10Result = GuildSettingsModalIntegrationEmptyCardDefault;
    }
    items[1] = tmp11Result;
    obj2.children = items;
    return hasOwnProperty(Stack_Stack.Stack, obj2);
  }
}
