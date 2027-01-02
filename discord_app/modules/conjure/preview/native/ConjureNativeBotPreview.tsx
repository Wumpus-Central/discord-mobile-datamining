// discord_app/modules/conjure/preview/native/ConjureNativeBotPreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import transitionToGuild from "../../../routing/transitionToGuild.native.tsx";
import SlashBoxIcon from "../../../../design/components/Icon/native/redesign/generated/SlashBoxIcon.tsx";
import AnimatedPressableOpacityDefault from "../../shared/native/AnimatedPressableOpacity.tsx";
import conjureBotPreview from "../conjureBotPreview.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureLastPublishStatusStore from "../../publish/ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

require = fn;
function SlashCommandRow(command) {
  command = command.command;
  const onTry = command.onTry;
  let rowDivider = command.showDivider;
  const tmp = closure_16();
  items = [tmp.commandRow];
  if (rowDivider) {
    rowDivider = tmp.rowDivider;
  }
  const obj = { style: items, children: null };
  items[1] = rowDivider;
  const obj2 = { style: tmp.boxTopRow, children: null };
  const obj3 = { style: tmp.commandName, children: null };
  const items1 = [state(SlashBoxIcon.SlashBoxIcon, { size: "xs", color: nativeDefault.colors.ICON_SUBTLE })];
  const obj5 = { variant: "body-sm/semibold", color: "text-strong", lineClamp: 1, children: null };
  const items2 = ["/", command.name];
  obj5.children = items2;
  items1[1] = gesture(Text_Text.Text, obj5);
  obj3.children = items1;
  const items3 = [gesture(React5, obj3)];
  if (command.dmCapable) {
    if (null != onTry) {
      const obj6 = {
        style: tmp.tryPill,
        accessibilityRole: "button",
        accessibilityLabel: null,
        onPress: null,
        children: null,
      };
      const intl2 = util.intl;
      const _HermesInternal = HermesInternal;
      obj6.accessibilityLabel = "" + intl2.string(_modDef4499.PoUMeq) + " /" + command.name;
      obj6.onPress = function onPress() {
        return onTry(command.name);
      };
      const obj7 = { variant: "body-xs/semibold", color: "text-strong", children: null };
      const intl3 = util.intl;
      obj7.children = intl3.string(_modDef4499.PoUMeq);
      obj6.children = state(Text_Text.Text, obj7);
      let tmp4Result = state(AnimatedPressableOpacityDefault, obj6);
      const tmp7Result = AnimatedPressableOpacityDefault;
    }
    items3[1] = tmp4Result;
    obj2.children = items3;
    const items4 = [gesture(React5, obj2)];
    let tmp4Result2 = null;
    if (null != command.description) {
      const obj8 = { variant: "body-xs/normal", color: "text-muted", children: command.description };
      tmp4Result2 = state(Text_Text.Text, obj8);
    }
    items4[1] = tmp4Result2;
    obj.children = items4;
    return gesture(React5, obj);
  }
  const obj9 = { style: tmp.tag, children: null };
  const obj10 = { variant: "body-xs/medium", color: "text-muted", children: null };
  const intl = util.intl;
  obj10.children = intl.string(_modDef4499.htyNAq);
  obj9.children = state(Text_Text.Text, obj10);
  tmp4Result = state(React5, obj9);
  const obj4 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE };
}
function NativeContextMenuTile(command) {
  command = command.command;
  ({ isPersonal, onPreviewMenu: importDefault, showDivider } = command);
  const tmp = closure_16();
  items = [UserStore];
  const stateFromStores = command(504).useStateFromStores(items, () => currentUser.getCurrentUser());
  let globalName;
  if (stateFromStores != null) {
    globalName = stateFromStores.globalName;
  }
  if (globalName == null) {
    let username;
    if (stateFromStores != null) {
      username = stateFromStores.username;
    }
    globalName = username;
  }
  if (globalName == null) {
    const intl = tmp2(1114).intl;
    globalName = intl.string(_modDef4499["Z5jX2/"]);
  }
  let avatarSource;
  if (stateFromStores != null) {
    avatarSource = stateFromStores.getAvatarSource(undefined, false, 48);
  }
  if (avatarSource == null) {
    avatarSource = null;
  }
  const tmp10 = _modDef4499;
  if (2 === command.type) {
    if (isPersonal) {
      let Lys5wi = tmp10.ioUoeg;
    } else {
      Lys5wi = tmp10.Lys5wi;
    }
  } else {
    if (isPersonal) {
      let v2KeEUb = tmp10["2KeEUb"];
      let tmp12 = importDefault;
    } else {
      v2KeEUb = tmp10["/ht1xm"];
      tmp12 = importDefault;
    }
    const items1 = [tmp.contextRow];
    if (showDivider) {
      showDivider = tmp.rowDivider;
    }
    const obj2 = { style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null };
    items1[1] = showDivider;
    obj2.style = items1;
    obj2.accessibilityLabel = command.name;
    obj2.onPress = function onPress() {
      return importDefault(command);
    };
    const obj3 = { style: tmp.targetRow, children: null };
    const obj4 = { style: tmp.targetLeft, children: null };
    let tmp20 = null;
    if (null != avatarSource) {
      const obj5 = { source: avatarSource, style: tmp.targetAvatar };
      tmp20 = closure_13(tmp12(6122), obj5);
    }
    const items2 = [tmp20];
    const obj6 = { style: tmp.targetCopy, children: null };
    const obj7 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, children: globalName };
    const items3 = [closure_13(tmp2(5926).Text, obj7)];
    let tmp22Result = null;
    if (!tmp8) {
      const obj8 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: null };
      const intl2 = tmp2(1114).intl;
      obj8.children = intl2.string(tmp12(4499)["69uivT"]);
      tmp22Result = closure_13(tmp2(5926).Text, obj8);
    }
    items3[1] = tmp22Result;
    obj6.children = items3;
    items2[1] = closure_14(closure_8, obj6);
    obj4.children = items2;
    const items4 = [closure_14(closure_8, obj4)];
    const obj9 = { size: "xs", color: tmp12(575).colors.ICON_MUTED };
    items4[1] = closure_13(tmp2(7889).ChevronSmallRightIcon, obj9);
    obj3.children = items4;
    const items5 = [closure_14(closure_8, obj3)];
    const obj10 = { style: tmp.contextMeta, children: null };
    const obj11 = { style: tmp.commandName, children: null };
    const obj12 = { size: "xs", color: tmp12(575).colors.ICON_SUBTLE };
    const items6 = [closure_13(tmp2(6997).AppsIcon, obj12)];
    const obj13 = { variant: "body-sm/semibold", color: "text-strong", lineClamp: 1, children: command.name };
    items6[1] = closure_13(tmp2(5926).Text, obj13);
    obj11.children = items6;
    const items7 = [closure_14(closure_8, obj11)];
    const obj14 = { variant: "body-xs/normal", color: "text-muted", children: null };
    const intl3 = tmp2(1114).intl;
    obj14.children = intl3.string(v2KeEUb);
    items7[1] = closure_13(tmp2(5926).Text, obj14);
    obj10.children = items7;
    items5[1] = closure_14(closure_8, obj10);
    obj2.children = items5;
    return closure_14(tmp12(15336), obj2);
  }
  const obj = command(504);
}
function NativeBotProfileCard(guildId) {
  ({ description, avatarSource, model } = guildId);
  guildId = guildId.guildId;
  ({ isLive, isOutdated, onTrySlashCommand: dependencyMap, onPreviewContextMenu: _slicedToArray } = guildId);
  ({ displayName, isGuildProject, standalone } = guildId);
  let string = closure_16();
  const obj = { contentContainerStyle: string.scrollContent, children: null };
  const obj2 = { style: string.card, children: null };
  items = [closure_13(closure_8, { style: string.banner }), ,];
  const obj4 = { style: string.avatarWrap, children: null };
  if (null != avatarSource) {
    const obj5 = { source: avatarSource, style: string.avatarImage };
    let tmpResult = closure_13(guildId(6122), obj5);
    let tmp5 = guildId;
    let stringResult = dependencyMap;
  } else {
    const obj6 = { style: string.avatarFallback, children: null };
    if (model.hasBotSurface) {
      const obj7 = { size: "lg", color: guildId(575).colors.ICON_STRONG };
      let tmpResult4 = closure_13(model(12841).RobotIcon, obj7);
      tmp5 = guildId;
      stringResult = dependencyMap;
    } else {
      const obj8 = { size: "lg", color: null };
      tmp5 = guildId;
      obj8.color = guildId(575).colors.ICON_STRONG;
      tmpResult4 = closure_13(model(12936).SlashBoxIcon, obj8);
      stringResult = dependencyMap;
    }
    obj6.children = tmpResult4;
    tmpResult = closure_13(closure_8, obj6);
  }
  obj4.children = tmpResult;
  items[1] = closure_13(closure_8, obj4);
  const obj9 = { style: string.cardBody, children: null };
  const obj10 = { style: string.identity, children: null };
  const obj11 = { style: string.nameRow, children: null };
  let intl = model;
  const items1 = [
    closure_13(model(5926).Heading, { variant: "heading-lg/semibold", color: "text-strong", children: displayName }),
    closure_13(tmp5(9499), {}),
  ];
  obj11.children = items1;
  const items2 = [closure_14(closure_8, obj11)];
  let tmpResult5 = null;
  if (description.length > 0) {
    const obj12 = { variant: "body-sm/normal", color: "text-subtle", children: description };
    tmpResult5 = closure_13(intl(5926).Text, obj12);
  }
  items2[1] = tmpResult5;
  obj10.children = items2;
  const items3 = [closure_14(closure_8, obj10), , , ,];
  let tmpResult6 = null;
  if (model.hasCapabilities) {
    const obj13 = { style: string.divider };
    tmpResult6 = closure_13(closure_8, obj13);
  }
  items3[1] = tmpResult6;
  let tmp3Result = null;
  if (model.slashCommands.length > 0) {
    const obj14 = { style: string.section, children: null };
    const intl2 = intl(1114).intl;
    const items4 = [intl2.string(tmp5(4499)["7R4IAH"])];
    let str = "";
    if (model.slashCommands.length > 4) {
      const _HermesInternal = HermesInternal;
      str = " (" + model.slashCommands.length + ")";
    }
    const obj15 = { variant: "heading-sm/semibold", color: "text-strong", children: null };
    items4[1] = str;
    obj15.children = items4;
    const items5 = [closure_14(intl(5926).Heading, obj15)];
    const obj16 = { style: string.groupList, children: null };
    const slashCommands = model.slashCommands;
    obj16.children = slashCommands.map((command, index) =>
      state(SlashCommandRow, { command, onTry, showDivider: index < model.slashCommands.length - 1 }, command.name),
    );
    items5[1] = closure_13(closure_8, obj16);
    obj14.children = items5;
    tmp3Result = closure_14(closure_8, obj14);
  }
  items3[2] = tmp3Result;
  let tmp3Result4 = null;
  if (model.contextMenuCommands.length > 0) {
    const obj17 = { style: string.section, children: null };
    const obj18 = { variant: "heading-sm/semibold", color: "text-strong", children: null };
    const intl3 = intl(1114).intl;
    obj18.children = intl3.string(tmp5(4499).jrfEiC);
    const items6 = [closure_13(intl(5926).Heading, obj18)];
    const obj19 = { style: string.groupList, children: null };
    const contextMenuCommands = model.contextMenuCommands;
    obj19.children = contextMenuCommands.map((command, index) =>
      state(
        NativeContextMenuTile,
        {
          command,
          isPersonal: model.isPersonal,
          onPreviewMenu,
          showDivider: index < model.contextMenuCommands.length - 1,
        },
        "" + command.type + ":" + command.name,
      ),
    );
    items6[1] = closure_13(closure_8, obj19);
    obj17.children = items6;
    tmp3Result4 = closure_14(closure_8, obj17);
  }
  items3[3] = tmp3Result4;
  if (!standalone) {
    items3[4] = null;
    obj9.children = items3;
    items[2] = closure_14(closure_8, obj9);
    obj2.children = items;
    obj.children = closure_14(closure_8, obj2);
    return closure_13(closure_7, obj);
  } else {
    const obj20 = { style: string.divider };
    const items7 = [closure_13(closure_8, obj20)];
    if (!isGuildProject) {
      const obj21 = { style: string.hintRow, children: null };
      const obj22 = { size: "xs", color: tmp5(575).colors.ICON_MUTED };
      const items8 = [closure_13(intl(6139).CircleInformationIcon, obj22)];
      const obj23 = { variant: "body-xs/normal", color: "text-muted", style: string.hintCopy, children: null };
      const intl4 = intl(1114).intl;
      const tmp5Result = tmp5(4499);
      obj23.children = intl4.string(isLive ? tmp5Result["30CvSM"] : tmp5Result["/wMpDc"]);
      items8[1] = closure_13(intl(5926).Text, obj23);
      obj21.children = items8;
      isLive = { children: null };
      items7[1] = closure_14(closure_8, obj21);
      isLive.children = items7;
      closure_14(closure_15, isLive);
    }
    const obj24 = { style: null, children: null };
    if (isLive) {
      obj24.style = string.footerStack;
      const obj25 = { size: "sm", variant: "secondary", text: null, onPress: null };
      const intl6 = intl(1114).intl;
      obj25.text = intl6.string(tmp5(4499)["70xd5Z"]);
      obj25.onPress = function onPress() {
        return transitionToGuild.transitionToGuild(guildId);
      };
      const items9 = [closure_13(intl(5940).Button, obj25)];
      let tmp3Result6 = null;
      if (isOutdated) {
        isOutdated = { style: string.hintRow, children: null };
        const obj26 = { size: "xs", color: tmp5(575).colors.ICON_MUTED };
        const items10 = [closure_13(intl(6139).CircleInformationIcon, obj26)];
        const obj27 = { variant: "body-xs/normal", color: "text-muted", style: string.hintCopy, children: null };
        intl = intl(1114).intl;
        string = intl.string;
        stringResult = string(tmp5(4499).AOc17X);
        obj27.children = stringResult;
        items10[1] = closure_13(intl(5926).Text, obj27);
        isOutdated.children = items10;
        tmp3Result6 = closure_14(closure_8, isOutdated);
      }
      items9[1] = tmp3Result6;
      obj24.children = items9;
    } else {
      obj24.style = string.hintRow;
      const obj28 = { size: "xs", color: tmp5(575).colors.ICON_MUTED };
      const items11 = [closure_13(intl(6139).CircleInformationIcon, obj28)];
      const obj29 = { variant: "body-xs/normal", color: "text-muted", style: string.hintCopy, children: null };
      const intl5 = intl(1114).intl;
      obj29.children = intl5.string(tmp5(4499)["3JmYas"]);
      items11[1] = closure_13(intl(5926).Text, obj29);
      obj24.children = items11;
    }
  }
  const obj3 = { style: string.banner };
}
get_ActivityIndicator = fn(17);
({
  Modal: hasOwnProperty,
  Pressable: closure_6,
  ScrollView: metroImportDefault,
  View: closure_8,
  StyleSheet,
} = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  container: { flex: 1 },
  segmentedWrap: {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_12,
    paddingBottom: nativeDefault.space.PX_8,
  },
  hiddenPane: { display: "none" },
  dmPane: { flex: 1 },
  scrollContent: null,
  card: null,
  banner: null,
  avatarWrap: null,
  avatarImage: null,
  avatarFallback: null,
  cardBody: null,
  identity: null,
  nameRow: null,
  divider: null,
  section: null,
  groupList: null,
  commandRow: null,
  rowDivider: null,
  boxTopRow: null,
  commandName: null,
  tryPill: null,
  tag: null,
  contextRow: null,
  targetRow: null,
  targetLeft: null,
  targetAvatar: null,
  targetCopy: null,
  contextMeta: null,
  footerStack: null,
  hintRow: null,
  hintCopy: null,
  modalBackdrop: null,
  modalMenuWrap: null,
  modalMenuPanel: null,
  modalMenuItem: null,
  modalMenuItemFocused: null,
  modalMenuLeft: null,
  modalMenuBotAvatar: null,
  modalMenuSeparator: null,
};
let obj3 = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_12,
  paddingBottom: nativeDefault.space.PX_8,
};
obj2.scrollContent = { padding: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_24 };
let obj4 = { padding: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_24 };
obj2.card = {
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  overflow: "hidden",
};
let obj5 = {
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  overflow: "hidden",
};
obj2.banner = { height: nativeDefault.space.PX_80, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let size = {
  marginTop: -nativeDefault.space.PX_40,
  marginHorizontal: nativeDefault.space.PX_16,
  marginBottom: nativeDefault.space.PX_8,
  width: nativeDefault.space.PX_80,
  height: nativeDefault.space.PX_80,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  padding: nativeDefault.space.PX_6,
  alignItems: "center",
  justifyContent: "center",
};
obj2.avatarWrap = size;
const size1 = {
  width: nativeDefault.space.PX_64,
  height: nativeDefault.space.PX_64,
  borderRadius: nativeDefault.radii.round,
};
obj2.avatarImage = size1;
const size2 = {
  width: nativeDefault.space.PX_64,
  height: nativeDefault.space.PX_64,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
obj2.avatarFallback = size2;
let obj6 = { height: nativeDefault.space.PX_80, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
obj2.cardBody = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingBottom: nativeDefault.space.PX_16,
  gap: nativeDefault.space.PX_12,
};
let obj7 = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingBottom: nativeDefault.space.PX_16,
  gap: nativeDefault.space.PX_12,
};
obj2.identity = { gap: nativeDefault.space.PX_4 };
let obj8 = { gap: nativeDefault.space.PX_4 };
obj2.nameRow = { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: nativeDefault.space.PX_6 };
let obj9 = { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: nativeDefault.space.PX_6 };
obj2.divider = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let obj10 = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.section = { gap: nativeDefault.space.PX_8 };
let obj11 = { gap: nativeDefault.space.PX_8 };
obj2.groupList = {
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  overflow: "hidden",
};
let obj12 = {
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  overflow: "hidden",
};
obj2.commandRow = {
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_10,
  gap: nativeDefault.space.PX_4,
};
let obj13 = {
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_10,
  gap: nativeDefault.space.PX_4,
};
obj2.rowDivider = {
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj14 = { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj2.boxTopRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
let obj15 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.commandName = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, flex: 1 };
let obj16 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, flex: 1 };
obj2.tryPill = {
  height: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
let obj17 = {
  height: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
obj2.tag = {
  height: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
let obj18 = {
  height: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  alignItems: "center",
  justifyContent: "center",
};
obj2.contextRow = {
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_10,
  gap: nativeDefault.space.PX_8,
};
let obj19 = {
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_10,
  gap: nativeDefault.space.PX_8,
};
obj2.targetRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
let obj20 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.targetLeft = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1 };
const size3 = {
  width: nativeDefault.space.PX_24,
  height: nativeDefault.space.PX_24,
  borderRadius: nativeDefault.radii.round,
};
obj2.targetAvatar = size3;
obj2.targetCopy = { flex: 1 };
let obj21 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1 };
obj2.contextMeta = { gap: nativeDefault.space.PX_4 };
let obj22 = { gap: nativeDefault.space.PX_4 };
obj2.footerStack = { gap: nativeDefault.space.PX_8 };
let obj23 = { gap: nativeDefault.space.PX_8 };
obj2.hintRow = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8 };
obj2.hintCopy = { flex: 1 };
let obj24 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8 };
obj2.modalBackdrop = {
  flex: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  justifyContent: "center",
  alignItems: "center",
  padding: nativeDefault.space.PX_24,
};
let obj25 = {
  flex: 1,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  justifyContent: "center",
  alignItems: "center",
  padding: nativeDefault.space.PX_24,
};
obj2.modalMenuWrap = { width: "100%", maxWidth: 320, gap: nativeDefault.space.PX_8 };
let obj26 = { width: "100%", maxWidth: 320, gap: nativeDefault.space.PX_8 };
obj2.modalMenuPanel = {
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  padding: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_4,
};
let obj27 = {
  borderRadius: nativeDefault.radii.md,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  padding: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_4,
};
obj2.modalMenuItem = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.xs,
};
let obj28 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  minHeight: nativeDefault.space.PX_32,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.xs,
};
obj2.modalMenuItemFocused = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER };
let obj29 = { backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER };
obj2.modalMenuLeft = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1 };
const size4 = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  borderRadius: nativeDefault.radii.round,
};
obj2.modalMenuBotAvatar = size4;
let obj30 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1 };
obj2.modalMenuSeparator = {
  height: 1,
  backgroundColor: nativeDefault.colors.BORDER_SUBTLE,
  marginHorizontal: nativeDefault.space.PX_8,
  marginVertical: nativeDefault.space.PX_4,
};
let closure_16 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativeBotPreview.tsx");

export default function ConjureNativeBotPreview(projectId) {
  projectId = projectId.projectId;
  ({ previewApplicationId, renderLiveDm, onTrySlashCommand } = projectId);
  let stateFromStores;
  let id;
  let previewBot;
  c6 = undefined;
  let num;
  let ref;
  let segmentedControlState;
  let tmp = closure_16();
  let Text = onTrySlashCommand;
  [name, tmp5] = stateFromStores(id.useState(null), 2);
  dependencyMap = tmp5;
  const tmp3 = stateFromStores;
  const tmp4 = stateFromStores(id.useState(null), 2);
  items = [ConjureProjectStore];
  const items1 = [projectId];
  stateFromStores = projectId(504).useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  let obj2 = projectId(504);
  const items2 = [ConjurePublishStatusStore, ConjureLastPublishStatusStore];
  const items3 = [projectId];
  const stateFromStores1 = projectId(504).useStateFromStores(
    items2,
    () => {
      let publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
      if (publishStatus == null) {
        publishStatus = ConjureLastPublishStatusStore.getPublishStatus(projectId);
      }
      if (publishStatus == null) {
        publishStatus = null;
      }
      return publishStatus;
    },
    items3,
  );
  const obj3 = projectId(504);
  const data = projectId(7836).useApplication(previewApplicationId).data;
  id = undefined;
  if (data != null) {
    const bot = data.bot;
    if (bot != null) {
      id = bot.id;
    }
  }
  if (id == null) {
    id = previewApplicationId;
  }
  const obj4 = projectId(7836);
  const items4 = [segmentedControlState];
  const items5 = [id];
  const stateFromStores2 = projectId(504).useStateFromStores(items4, () => UserStore.getUser(id), items5);
  previewBot = undefined;
  if (stateFromStores1 != null) {
    previewBot = stateFromStores1.previewBot;
  }
  if (previewBot == null) {
    previewBot = null;
  }
  const items6 = [previewBot, stateFromStores];
  const memo = obj.useMemo(() => conjureBotPreview.resolveConjureBotPreviewModel(previewBot, stateFromStores), items6);
  num = 1;
  if (memo.hasCapabilities) {
    num = 0;
  }
  const tmp6Result = projectId(504);
  [tmp13, c6] = tmp3(id.useState(null), 2);
  let projectId1;
  if (tmp13 != null) {
    projectId1 = tmp13.projectId;
  }
  if (projectId1 === projectId) {
    num = tmp13.index;
  }
  ref = obj.useRef(false);
  const tmp3Result = tmp3(id.useState(null), 2);
  let name1;
  if (stateFromStores != null) {
    name1 = stateFromStores.name;
  }
  let name2;
  if (data != null) {
    name2 = data.name;
  }
  let intl = tmp6(1114).intl;
  const conjureBotDisplayName = projectId(19653).resolveConjureBotDisplayName(
    name1,
    name2,
    intl.string(Text(4499).gThNz6),
  );
  let str;
  if (data != null) {
    if (data.description != null) {
      str = str2.trim();
    }
  }
  if (str == null) {
    str = "";
  }
  let icon;
  if (data != null) {
    icon = data.icon;
  }
  if (null != icon) {
    const obj5 = { id: null, icon: null, size: null };
    ({ id: obj9.id, icon: obj9.icon } = data);
    obj5.size = tmp6(19653).CONJURE_BOT_ICON_SIZE;
    let applicationIconSource = Text(1419).getApplicationIconSource(obj5);
    const TextResult = Text(1419);
  } else {
    applicationIconSource = undefined;
    if (stateFromStores2 != null) {
      applicationIconSource = stateFromStores2.getAvatarSource(undefined, false, tmp6(19653).CONJURE_BOT_ICON_SIZE);
    }
    if (applicationIconSource == null) {
      applicationIconSource = null;
    }
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  let tmp22 = null;
  if ("guild" === install_scope) {
    let guild_id;
    if (stateFromStores != null) {
      guild_id = stateFromStores.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    tmp22 = guild_id;
  }
  let publishState;
  if (stateFromStores1 != null) {
    publishState = stateFromStores1.publishState;
  }
  if (publishState == null) {
    publishState = null;
  }
  let isConjureLiveResult = null != publishState;
  if (isConjureLiveResult) {
    isConjureLiveResult = tmp6(11061).isConjureLive(publishState);
    const tmp6Result5 = tmp6(11061);
  }
  const items7 = [projectId];
  const callback = obj.useCallback((index) => {
    if (!ref.current) {
      const obj = { projectId, index };
      _undefined2(obj);
    }
  }, items7);
  const memo1 = obj.useMemo(() => {
    const obj = { id: "profile", label: null, page: null };
    const intl = projectId(_undefined[13]).intl;
    obj.label = intl.string(onTrySlashCommand(_undefined[14]).JAi3el);
    items = [obj];
    const obj2 = { id: "chat", label: null, page: null };
    const intl2 = projectId(_undefined[13]).intl;
    obj2.label = intl2.string(onTrySlashCommand(_undefined[14]).zK5p89);
    items[1] = obj2;
    return items;
  }, []);
  const tmp6Result4 = projectId(19653);
  segmentedControlState = projectId(9484).useSegmentedControlState({
    items: memo1,
    pageWidth: onTrySlashCommand(1503)().width,
    defaultIndex: num,
    onSetActiveIndex: callback,
  });
  const items8 = [num, segmentedControlState];
  const effect = obj.useEffect(() => {
    closure_8.current = true;
    try {
      segmentedControlState.setActiveIndex(num, false, true);
      tmp2.current = false;
    } catch (tmp6) {
      tmp.current = false;
      throw tmp6;
    }
  }, items8);
  const items9 = [projectId, segmentedControlState, onTrySlashCommand];
  const obj6 = {
    visible: null != name,
    transparent: true,
    animationType: "fade",
    onRequestClose() {
      return _undefined(null);
    },
    children: null,
  };
  const obj7 = {
    style: tmp.modalBackdrop,
    onPress() {
      return _undefined(null);
    },
    children: null,
  };
  if (null == name) {
    obj7.children = null;
    obj6.children = closure_13(tmp33, obj7);
    const tmp31Result = closure_13(tmp32, obj6);
    const obj8 = { style: tmp.container, children: null };
    if (memo.hasLiveDmPane) {
      const obj10 = { style: tmp.segmentedWrap, children: null };
      const obj11 = { state: segmentedControlState, variant: "experimental_Small" };
      obj10.children = closure_13(tmp6(9485).SegmentedControl, obj11);
      const items10 = [closure_13(tmp41, obj10), , ,];
      const obj12 = { style: 0 === num ? tmp.container : tmp.hiddenPane, children: null };
      const obj13 = {
        displayName: conjureBotDisplayName,
        description: str,
        avatarSource: applicationIconSource,
        model: memo,
        isGuildProject: tmp21,
        guildId: tmp22,
        isLive: isConjureLiveResult,
        isOutdated: tmp38,
        standalone: false,
        onTrySlashCommand: tmp30,
        onPreviewContextMenu: tmp5,
      };
      obj12.children = closure_13(NativeBotProfileCard, obj13);
      items10[1] = closure_13(tmp41, obj12);
      const obj14 = { style: 1 === num ? tmp.dmPane : tmp.hiddenPane, children: null };
      renderLiveDm = renderLiveDm();
      obj14.children = renderLiveDm;
      tmp = closure_13(tmp41, obj14);
      items10[2] = tmp;
      items10[3] = tmp31Result;
      obj8.children = items10;
      closure_14(tmp41, obj8);
    } else {
      const obj15 = {
        displayName: conjureBotDisplayName,
        description: str,
        avatarSource: applicationIconSource,
        model: memo,
        isGuildProject: tmp21,
        guildId: tmp22,
        isLive: isConjureLiveResult,
        isOutdated: tmp38,
        standalone: true,
        onPreviewContextMenu: tmp5,
      };
      const items11 = [closure_13(NativeBotProfileCard, obj15), tmp31Result];
      obj8.children = items11;
      return closure_14(tmp41, obj8);
    }
  } else {
    const obj16 = { style: tmp.modalMenuWrap, children: null };
    const obj17 = { style: tmp.modalMenuPanel, children: null };
    const obj18 = { style: tmp.modalMenuItem, children: null };
    let intl2 = tmp6(1114).intl;
    if (2 === name.type) {
      let FA2tku = Text(4499).GImk55;
    } else {
      FA2tku = Text(4499).FA2tku;
    }
    const obj19 = { variant: "body-sm/medium", color: "text-subtle", children: intl2.string(FA2tku) };
    obj18.children = closure_13(tmp6(5926).Text, obj19);
    const items12 = [closure_13(ref, obj18), ,];
    const obj20 = { style: tmp.modalMenuSeparator };
    items12[1] = closure_13(ref, obj20);
    const obj21 = { style: null, children: null };
    const items13 = [,];
    ({ modalMenuItem: arr12[0], modalMenuItemFocused: arr12[1] } = tmp);
    obj21.style = items13;
    const obj22 = { style: tmp.modalMenuLeft, children: null };
    const obj23 = { size: "xs", color: Text(575).colors.ICON_STRONG };
    const items14 = [closure_13(tmp6(6997).AppsIcon, obj23)];
    const obj24 = { variant: "body-sm/medium", color: "text-strong", children: null };
    const intl3 = tmp6(1114).intl;
    obj24.children = intl3.string(Text(4499).tWZfnD);
    items14[1] = closure_13(tmp6(5926).Text, obj24);
    obj22.children = items14;
    const items15 = [closure_14(ref, obj22)];
    const obj25 = { size: "xs", color: Text(575).colors.ICON_STRONG };
    items15[1] = closure_13(tmp6(7889).ChevronSmallRightIcon, obj25);
    obj21.children = items15;
    items12[2] = closure_14(ref, obj21);
    obj17.children = items12;
    const items16 = [closure_14(ref, obj17)];
    let obj26 = { style: tmp.modalMenuPanel, children: null };
    let obj27 = { style: null, children: null };
    const items17 = [,];
    ({ modalMenuItem: arr16[0], modalMenuItemFocused: arr16[1] } = tmp);
    obj27.style = items17;
    let obj28 = { style: tmp.modalMenuLeft, children: null };
    if (null != applicationIconSource) {
      const obj29 = { source: applicationIconSource, style: tmp.modalMenuBotAvatar };
      let tmp31Result2 = closure_13(Text(6122), obj29);
    } else {
      const obj30 = { size: "xs", color: Text(575).colors.ICON_STRONG };
      tmp31Result2 = closure_13(tmp6(6997).AppsIcon, obj30);
    }
    const items18 = [tmp31Result2];
    Text = tmp6(5926).Text;
    const obj31 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 1, children: null };
    name = name.name;
    obj31.children = name;
    items18[1] = closure_13(Text, obj31);
    obj28.children = items18;
    obj28 = closure_14(tmp35, obj28);
    obj27.children = obj28;
    obj27 = closure_13(tmp35, obj27);
    obj26.children = obj27;
    obj26 = closure_13(tmp35, obj26);
    items16[1] = obj26;
    obj16.children = items16;
    closure_14(ref, obj16);
  }
  const tmp6Result6 = projectId(9484);
}
