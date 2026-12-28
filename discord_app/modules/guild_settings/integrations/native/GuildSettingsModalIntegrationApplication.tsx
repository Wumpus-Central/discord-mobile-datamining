// discord_app/modules/guild_settings/integrations/native/GuildSettingsModalIntegrationApplication.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openGuildSettingsRemoveAppAlertDefault from "openGuildSettingsRemoveAppAlert.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
import GuildSettingsIntegrationsStore from "../GuildSettingsIntegrationsStore.tsx";

const require = fn;
const Permissions = fn(1071).Permissions;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9, Fragment: closure_10 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  form: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER },
  formContent: null,
  icon: null,
  headerText: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
obj2.formContent = { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_12 };
let size = { width: 48, height: 48, borderRadius: nativeDefault.radii.md };
obj2.icon = size;
obj2.headerText = { flexShrink: 1 };
let closure_11 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/guild_settings/integrations/native/GuildSettingsModalIntegrationApplication.tsx",
);

export default function GuildSettingsModalIntegrationApplication(applicationId) {
  applicationId = applicationId.applicationId;
  let navigation;
  let guild;
  let integration;
  closure_5 = undefined;
  let name;
  const tmp = closure_11();
  const tmp3 = integration;
  navigation = navigation(integration[8]).useNavigation();
  const tmp6 = guild(integration[9])(applicationId);
  guild = tmp6.guild;
  integration = tmp6.integration;
  const isRemoved = tmp6.isRemoved;
  let application;
  if (integration != null) {
    application = integration.application;
  }
  let id;
  let obj = navigation(integration[8]);
  if (guild != null) {
    id = guild.id;
  }
  items = [applicationId];
  const tmp5Result = guild(tmp3[10]);
  const hasItem = guild(tmp3[10])(id, items).includes(applicationId);
  let obj2 = {
    applicationId,
    shouldFetch: true,
    entryPoint: "server_integrations",
    location: "GuildSettingsModalIntegrationApplication",
    onBeforeOpen: null,
  };
  const tmp5ResultResult = guild(tmp3[10])(id, items);
  obj2.onBeforeOpen = guild(tmp3[12]).close;
  const tmp5Result1Result = guild(tmp3[11])(obj2);
  closure_5 = tmp5Result1Result;
  const tmp13 = guild(tmp3[13])(guild, application);
  const tmp5Result7 = guild(tmp3[11]);
  const items1 = [closure_5];
  const items2 = [guild];
  name = undefined;
  const stateFromStores = navigation(tmp3[14]).useStateFromStores(
    items1,
    () => PermissionStore.can(Permissions.MANAGE_ROLES, guild),
    items2,
  );
  if (application != null) {
    name = application.name;
  }
  const items3 = [name, navigation];
  const layoutEffect = application.useLayoutEffect(() => {
    if (null != name) {
      const obj = { title: tmp };
      navigation.setOptions(obj);
    }
  }, items3);
  const items4 = [isRemoved, navigation];
  const effect = application.useEffect(() => {
    if (isRemoved) {
      navigation.goBack();
    }
  }, items4);
  if (null != guild) {
    if (null != integration) {
      if (null != application) {
        let userTag = null;
        if (null != integration.user) {
          userTag = tmp5(tmp3[15]).getUserTag(integration.user);
          const tmp5Result8 = tmp5(tmp3[15]);
        }
        let obj3 = { style: tmp.form, contentContainerStyle: null, children: null };
        const items5 = [tmp.formContent, applicationId.contentContainerStyle];
        obj3.contentContainerStyle = items5;
        let obj4 = { spacing: tmp5(tmp3[7]).space.PX_24, children: null };
        const obj5 = { spacing: tmp5(tmp3[7]).space.PX_16, children: null };
        const obj6 = { direction: "horizontal", align: "center", spacing: tmp5(tmp3[7]).space.PX_16, children: null };
        if (hasItem) {
          const obj7 = { application, size: 48 };
          let tmp21Result = closure_8(tmp5(tmp3[18]), obj7);
        } else {
          const obj8 = { source: null, style: null };
          const tmp5Result9 = tmp5(tmp3[19]);
          ({ id: obj12.id, icon: obj12.icon } = application);
          obj8.source = tmp5(tmp3[20]).getApplicationIconSource({ id: null, icon: null, size: 48 });
          obj8.style = tmp.icon;
          tmp21Result = closure_8(tmp5Result9, obj8);
          const obj9 = { id: null, icon: null, size: 48 };
          const tmp5Result10 = tmp5(tmp3[20]);
        }
        const items6 = [tmp21Result];
        const obj10 = { spacing: tmp5(tmp3[7]).space.PX_4, style: tmp.headerText, children: null };
        const obj11 = { variant: "heading-lg/semibold", children: application.name };
        const items7 = [closure_8(tmp2(tmp3[21]).Text, obj11), ,];
        const obj13 = { direction: "horizontal", align: "center", spacing: tmp5(tmp3[7]).space.PX_4, children: null };
        const obj14 = { size: "xs", color: tmp5(tmp3[7]).colors.ICON_MUTED };
        const items8 = [closure_8(tmp2(tmp3[22]).ClockIcon, obj14)];
        const obj15 = { variant: "body-sm/medium", color: "text-muted", children: null };
        const intl = tmp2(tmp3[23]).intl;
        const obj16 = { timestamp: tmp5(tmp3[24]).extractTimestamp(integration.id) };
        obj15.children = intl.formatToPlainString(tmp2(tmp3[23]).t.gcdJ8J, obj16);
        items8[1] = closure_8(tmp2(tmp3[21]).Text, obj15);
        obj13.children = items8;
        items7[1] = closure_9(tmp2(tmp3[17]).Stack, obj13);
        let tmp19Result = null;
        if (null != userTag) {
          const obj17 = { direction: "horizontal", align: "center", spacing: tmp5(tmp3[7]).space.PX_4, children: null };
          const obj18 = { size: "xs", color: tmp5(tmp3[7]).colors.ICON_MUTED };
          const items9 = [closure_8(tmp2(tmp3[25]).UserIcon, obj18)];
          const obj19 = { variant: "body-sm/medium", color: "text-muted", children: null };
          const intl2 = tmp2(tmp3[23]).intl;
          const obj20 = { user: userTag };
          obj19.children = intl2.formatToPlainString(tmp2(tmp3[23]).t.qE7oqs, obj20);
          items9[1] = closure_8(tmp2(tmp3[21]).Text, obj19);
          obj17.children = items9;
          tmp19Result = closure_9(tmp2(tmp3[17]).Stack, obj17);
        }
        items7[2] = tmp19Result;
        obj10.children = items7;
        items6[1] = closure_9(tmp2(tmp3[17]).Stack, obj10);
        obj6.children = items6;
        const items10 = [closure_9(tmp2(tmp3[17]).Stack, obj6)];
        let tmp21Result4 = null;
        if (null != application.description) {
          tmp21Result4 = null;
          if ("" !== application.description) {
            const obj21 = { bio: application.description, guildId: guild.id, lineClamp: 6 };
            tmp21Result4 = closure_8(tmp5(tmp3[26]), obj21);
          }
        }
        items10[1] = tmp21Result4;
        obj5.children = items10;
        const items11 = [closure_9(tmp2(tmp3[17]).Stack, obj5), , , , ,];
        let tmp21Result5 = null;
        if (null != tmp5Result1Result) {
          const obj22 = { hasIcons: true, children: null };
          const obj23 = { icon: null, label: null, trailing: null, onPress: null };
          const obj24 = { IconComponent: tmp2(tmp3[30]).MagicWandIcon };
          obj23.icon = closure_8(tmp2(tmp3[29]).TableRowIcon, obj24);
          obj23.label = tmp5Result1Result.label;
          obj23.trailing = closure_8(tmp2(tmp3[31]).TableRowArrow, {});
          obj23.onPress = isRemoved(function* () {
            if (integration === 2) {
              integration = 3;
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
                integration = 2;
                if (0 === v1) {
                  if (arg0 === 1) {
                    integration = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    integration = 3;
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    closure_0 = tmp4;
                    v1 = 1;
                    integration = 1;
                    const obj4 = { value: v1(integration[32])(name.hasChanges()), done: false };
                    return obj4;
                  }
                } else if (arg0 === 1) {
                  integration = 3;
                  throw value;
                } else if (arg0 === 2) {
                  integration = 3;
                  const obj = { value, done: true };
                  return obj;
                } else {
                  if (value) {
                    closure_128_5.onEdit();
                  }
                  integration = 3;
                  return { value: "JSON", done: null };
                }
              } catch (tmp12) {
                integration = tmp;
                throw tmp12;
              }
            }
          });
          obj22.children = closure_8(tmp2(tmp3[28]).TableRow, obj23);
          tmp21Result5 = closure_8(tmp2(tmp3[27]).TableRowGroup, obj22);
        }
        items11[1] = tmp21Result5;
        let tmp21Result6 = null;
        if (stateFromStores) {
          const obj25 = { guildId: guild.id, application, hasCommandsScope: null };
          const tmp5Result12 = tmp5(tmp3[33]);
          obj25.hasCommandsScope = tmp2(tmp3[34]).integrationHasCommandsScope(integration);
          tmp21Result6 = closure_8(tmp5Result12, obj25);
          const tmp2Result2 = tmp2(tmp3[34]);
        }
        items11[2] = tmp21Result6;
        const obj26 = { guild, application, integration };
        items11[3] = closure_8(tmp5(tmp3[35]), obj26);
        const obj27 = { guild, applicationId: application.id };
        items11[4] = closure_8(tmp5(tmp3[36]), obj27);
        const intl3 = tmp2(tmp3[23]).intl;
        const string = intl3.string;
        const t = tmp2(tmp3[23]).t;
        if (tmp13) {
          let stringResult = string(t.hdneL4);
        } else {
          stringResult = string(t.xRCMqx);
        }
        const obj28 = { children: null };
        const obj29 = { hasIcons: false, helperText: stringResult, children: null };
        const obj30 = { variant: "danger", label: null, disabled: null, onPress: null };
        const intl4 = tmp2(tmp3[23]).intl;
        obj30.label = intl4.string(tmp2(tmp3[23]).t.ebGf4m);
        obj30.disabled = !tmp13;
        obj30.onPress = function onPress() {
          const obj = { guildId: guild.id, app: { integrationId: integration.id, application, integration } };
          return openGuildSettingsRemoveAppAlertDefault(obj);
        };
        obj29.children = closure_8(tmp2(tmp3[28]).TableRow, obj30);
        items11[5] = closure_8(tmp2(tmp3[27]).TableRowGroup, obj29);
        obj4.children = items11;
        obj3.children = closure_9(tmp2(tmp3[17]).Stack, obj4);
        const items12 = [closure_8(tmp2(tmp3[16]).Form, obj3), closure_8(tmp2(tmp3[38]).NavScrim, {})];
        obj28.children = items12;
        return closure_9(closure_10, obj28);
      }
    }
  }
  return null;
}
