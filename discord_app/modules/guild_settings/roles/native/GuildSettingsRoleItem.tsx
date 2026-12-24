// discord_app/modules/guild_settings/roles/native/GuildSettingsRoleItem.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import GuildActionCreatorsDefault from "../../../../actions/GuildActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
const DEFAULT_ROLE_COLOR_HEX = fn(1071).DEFAULT_ROLE_COLOR_HEX;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
let c9 = "body-md/semibold";
const createStyles = fn(5398);
let obj = {
  row: { flexDirection: "row", gap: 4, alignItems: "center" },
  everyone: {
    tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
    borderRadius: 20,
    padding: 8,
  },
  label: null,
  sparkleIcon: null,
  container: null,
  gradient: null,
};
let prop = fn(5925).TextStyleSheet["body-md/semibold"];
let num;
if (prop != null) {
  num = prop.lineHeight;
}
if (num == null) {
  num = 20;
}
obj.label = { lineHeight: num + 1 };
let obj3 = {
  tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderRadius: 20,
  padding: 8,
};
let obj4 = { lineHeight: num + 1 };
obj.sparkleIcon = { tintColor: nativeDefault.colors.ICON_MUTED };
let size = {
  width: 32,
  height: 32,
  borderRadius: nativeDefault.radii.round,
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
obj.container = size;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj.gradient = {};
let closure_10 = createStyles.createStyles(obj);
let obj5 = { tintColor: nativeDefault.colors.ICON_MUTED };
let obj6 = {};
size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/roles/native/GuildSettingsRoleItem.tsx");

export default noop.memo(function GuildSettingsRoleItem(guildId) {
  const tmp4 = closure_10();
  const role = guildId.role;
  ({ sorting, locked, onPress: importDefault, onMoveUp } = guildId);
  const onMoveDown = guildId.onMoveDown;
  ({ sortHandlers, isEveryoneRole, guildId } = guildId);
  ({ onLongPress, numMembers, isLastRole, isFirstRole } = guildId);
  const tmp3 = require("useHasEnhancedRoleColors")(guildId.guildId, null);
  const roleIconProps = role(onMoveUp[9]).useRoleIconProps({ guildId, roleId: role.id, size: 32 });
  const tmp7 = require("useGameOrganizationRoleSource")(guildId, role);
  const tags = role.tags;
  let guild_connections;
  if (tags != null) {
    guild_connections = tags.guild_connections;
  }
  closure_5 = tmp9;
  items = [];
  if (null != onMoveUp) {
    const obj3 = { name: "moveup", label: null };
    let intl = tmp5(onMoveUp[12]).intl;
    obj3.label = intl.string(tmp5(onMoveUp[12]).t.Yl8E4h);
    items.push(obj3);
  }
  if (null != onMoveDown) {
    let obj4 = { name: "movedown", label: null };
    let intl2 = tmp5(onMoveUp[12]).intl;
    obj4.label = intl2.string(tmp5(onMoveUp[12]).t["5PbXSy"]);
    items.push(obj4);
  }
  const items1 = [onMoveUp, onMoveDown];
  if (sorting) {
    if (!locked) {
      let obj5 = {
        accessibilityLabel: null,
        accessibilityHint: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
      };
      let intl3 = tmp5(onMoveUp[12]).intl;
      let obj6 = { name: role.name };
      obj5.accessibilityLabel = intl3.formatToPlainString(tmp5(onMoveUp[12]).t.Zazao2, obj6);
      let intl4 = tmp5(onMoveUp[12]).intl;
      obj5.accessibilityHint = intl4.string(tmp5(onMoveUp[12]).t.BGMUFB);
      obj5.accessibilityActions = items;
      obj5.onAccessibilityAction = tmp12;
      const merged = Object.assign(sortHandlers);
      let flag = false;
      let flag2 = true;
      let tmp17 = obj5;
      if (!tmp16) {
        const obj7 = { icon: null, accessibilityLabel: null, size: "sm", variant: "destructive", onPress: null };
        const obj8 = { size: "xs", color: require("native").colors.CONTROL_CRITICAL_PRIMARY_TEXT_DEFAULT };
        obj7.icon = closure_7(tmp5(onMoveUp[17]).TrashIcon, obj8);
        const intl5 = tmp5(onMoveUp[12]).intl;
        const obj9 = { name: role.name };
        obj7.accessibilityLabel = intl5.formatToPlainString(tmp5(onMoveUp[12]).t.FiMFTZ, obj9);
        obj7.onPress = function handleDeleteRow() {
          const obj2 = {
            title: null,
            body: null,
            cancelText: null,
            confirmText: null,
            onConfirm: null,
            confirmColor: null,
          };
          const intl = role(onMoveUp[12]).intl;
          obj2.title = intl.formatToPlainString(role(onMoveUp[12]).t.FiMFTZ, { name: name.name });
          const intl2 = role(onMoveUp[12]).intl;
          obj2.body = intl2.string(role(onMoveUp[12]).t.qALKny);
          const intl3 = role(onMoveUp[12]).intl;
          obj2.cancelText = intl3.string(role(onMoveUp[12]).t.gm1Vej);
          const intl4 = role(onMoveUp[12]).intl;
          obj2.confirmText = intl4.string(role(onMoveUp[12]).t.p89ACt);
          name = onMoveDown(function* () {
            if (c2 === 2) {
              c2 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp4 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                const obj4 = { value, done: true };
                return obj4;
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
                    const obj5 = { value, done: true };
                    return obj5;
                  } else if (closure_1_5) {
                    c1 = 1;
                    c2 = 1;
                    const obj6 = {
                      value: tmp2(12472).putRoleConnectionsConfigurations(guildId, tmp2.id, []),
                      done: false,
                    };
                    return obj6;
                  }
                } else if (arg0 === 1) {
                  c2 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 3;
                  const obj = { value, done: true };
                  return obj;
                }
                GuildActionCreatorsDefault.deleteRole(guildId, tmp2.id);
                c2 = 3;
                return { value: "JSON", done: null };
              } catch (tmp16) {
                c2 = tmp;
                throw tmp16;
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
          obj2.confirmColor = require("common/Alert").Colors.RED;
          require("actions/AlertActionCreators").show(obj2);
        };
        flag = false;
        flag2 = true;
        tmp17 = obj5;
        const tmp18 = closure_7(tmp5(onMoveUp[16]).IconButton, obj7);
      }
      tmp16 = role.managed && !tmp9;
    }
    if (tmp5Result.isGameOrganizationRole(role)) {
      let ShieldUserIcon = tmp5(onMoveUp[19]).ExperimentalBannerIcon;
    } else {
      ShieldUserIcon = tmp5(onMoveUp[20]).ShieldUserIcon;
    }
    const intl6 = tmp5(onMoveUp[12]).intl;
    const obj10 = { count: null };
    const _HermesInternal = HermesInternal;
    obj10.count = "" + numMembers;
    const formatToPlainStringResult = intl6.formatToPlainString(tmp5(onMoveUp[12]).t.AWmdd9, obj10);
    if (null != roleIconProps) {
      const obj11 = {};
      const merged1 = Object.assign(roleIconProps);
      let tmp25 = closure_7(require("RoleIcon"), obj11);
      let tmp26 = closure_7;
      const tmpResult = require("RoleIcon");
    } else {
      const tags3 = role.tags;
      let guild_connections1;
      if (tags3 != null) {
        guild_connections1 = tags3.guild_connections;
      }
      if (null === guild_connections1) {
        const obj12 = { size: 32, guildId, role };
        tmp25 = closure_7(require("VerifiedRoleIcon"), obj12);
        tmp26 = closure_7;
      } else {
        if (tmp3) {
          if (null != role.colors) {
            if (null != role.colors.secondary_color) {
              const tmpResult3 = require("../../../../../_runtime/metro/00671__.js");
              const int2hexResult = tmp5(onMoveUp[24]).int2hex(role.colors.primary_color);
              const tmp5Result5 = tmp5(onMoveUp[24]);
              const tmp5Result6 = tmp5(onMoveUp[24]);
              const mixResult = tmpResult3.mix(
                int2hexResult,
                tmp5(onMoveUp[24]).int2hex(role.colors.secondary_color),
                0.5,
                "rgb",
              );
              const hexResult = tmpResult3
                .mix(int2hexResult, tmp5(onMoveUp[24]).int2hex(role.colors.secondary_color), 0.5, "rgb")
                .hex();
              const obj13 = { style: tmp4.container, children: null };
              const iconColorOnRoleColor = tmp5(onMoveUp[25]).getIconColorOnRoleColor(hexResult);
              const obj14 = { colors: null, start: null, end: null, style: null };
              const items2 = [role.colors.primary_color, role.colors.secondary_color, role.colors.tertiary_color];
              const tmp5Result7 = tmp5(onMoveUp[25]);
              const found = items2.filter(tmp5(onMoveUp[27]).isNotNullish);
              obj14.colors = found.map((item) => role(onMoveUp[24]).int2hex(item));
              obj14.start = { x: 0, y: 0 };
              obj14.end = { x: 1, y: 0 };
              obj14.style = tmp4.gradient;
              const items3 = [closure_7(require("LinearGradient"), obj14)];
              const obj15 = { size: "md", color: iconColorOnRoleColor };
              items3[1] = closure_7(ShieldUserIcon, obj15);
              obj13.children = items3;
              tmp25 = closure_8(closure_5, obj13);
              tmp26 = closure_7;
              const tmpResult4 = require("LinearGradient");
            }
          }
        }
        let colorString = role.colorString;
        if (colorString == null) {
          colorString = DEFAULT_ROLE_COLOR_HEX;
        }
        const obj16 = { style: null, children: null };
        const items4 = [tmp4.container];
        const obj17 = { backgroundColor: colorString };
        items4[1] = obj17;
        obj16.style = items4;
        const obj18 = { size: "md", color: tmp5(onMoveUp[25]).getIconColorOnRoleColor(colorString) };
        obj16.children = closure_7(ShieldUserIcon, obj18);
        tmp25 = closure_7(closure_5, obj16);
        tmp26 = closure_7;
        const tmp5Result8 = tmp5(onMoveUp[25]);
      }
    }
    const obj19 = {
      onLongPress,
      onPress: null,
      disabled: null,
      draggable: null,
      dragHandlePressableProps: null,
      trailing: null,
      arrow: null,
      icon: null,
      label: null,
      subLabel: null,
      start: null,
      end: null,
    };
    let handlePress;
    if (!sorting) {
      handlePress = function handlePress() {
        if (importDefault != null) {
          tmp(role);
        }
      };
    }
    obj19.onPress = handlePress;
    if (sorting) {
      sorting = !flag2;
    }
    obj19.disabled = sorting;
    obj19.draggable = flag2;
    obj19.dragHandlePressableProps = tmp17;
    obj19.trailing = tmp18;
    obj19.arrow = flag;
    if (isEveryoneRole) {
      const obj20 = { style: tmp4.everyone, children: tmp26(tmp5(onMoveUp[29]).GroupIcon, {}) };
      let obj21 = obj20;
    } else {
      obj21 = { children: tmp25 };
    }
    obj19.icon = tmp26(closure_5, obj21);
    const obj22 = { style: tmp4.row, children: null };
    const obj23 = { lineClamp: 1, style: tmp4.label, variant, color: "interactive-text-active", children: role.name };
    const items5 = [tmp26(tmp5(onMoveUp[7]).Text, obj23), ,];
    const tags2 = role.tags;
    let prop;
    if (tags2 != null) {
      prop = tags2.subscription_listing_id;
    }
    let tmp26Result = null;
    if (null != prop) {
      const obj24 = {
        size: tmp5(onMoveUp[30]).Icon.Sizes.REFRESH_SMALL_16,
        source: require("../../../../../_runtime/metro/11565__.js"),
        "aria-label": null,
        style: null,
      };
      const intl7 = tmp5(onMoveUp[12]).intl;
      obj24["aria-label"] = intl7.string(tmp5(onMoveUp[12]).t.a2Ak8b);
      obj24.style = tmp4.sparkleIcon;
      tmp26Result = tmp26(tmp5(onMoveUp[30]).Icon, obj24);
    }
    items5[1] = tmp26Result;
    let tmp26Result2 = null;
    if (locked) {
      tmp26Result2 = tmp26(tmp5(onMoveUp[32]).LockIcon, { size: "xxs", color: "icon-subtle" });
    }
    items5[2] = tmp26Result2;
    obj22.children = items5;
    obj19.label = closure_8(closure_5, obj22);
    if (isEveryoneRole) {
      const intl9 = tmp5(onMoveUp[12]).intl;
      let stringResult = intl9.string(tmp5(onMoveUp[12]).t["72gF3G"]);
    } else {
      stringResult = formatToPlainStringResult;
      if (null != tmp7) {
        const intl8 = tmp5(onMoveUp[12]).intl;
        const obj25 = { gameName: tmp7.gameName };
        const _HermesInternal2 = HermesInternal;
        stringResult =
          "" +
          formatToPlainStringResult +
          " \u2022 " +
          intl8.formatToPlainString(require("../../../game_organizations/GameOrganizations.messages.js").mXhr51, obj25);
      }
    }
    obj19.subLabel = stringResult;
    obj19.start = isFirstRole;
    obj19.end = isLastRole;
    return tmp26(tmp5(onMoveUp[28]).TableRow, obj19);
  }
  flag = false;
  flag2 = false;
  if (!sorting) {
    flag = true;
    flag2 = false;
  }
  let obj = role(onMoveUp[9]);
  let obj2 = { guildId, roleId: role.id, size: 32 };
});
