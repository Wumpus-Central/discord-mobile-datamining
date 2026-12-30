// discord_app/modules/conjure/chat/native/ConjureCollaboratorChatBar.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import native from "../../../../design/void/native.tsx";
import conjureAgentHiddenMessages from "../conjureAgentHiddenMessages.tsx";
import AvatarPile from "../../../../design/components/Pile/native/AvatarPile.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: c3, View: closure_4, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  },
  copy: null,
  controls: null,
  closeButton: null,
};
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_8,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.copy = {
  flex: 1,
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: nativeDefault.space.PX_4,
  rowGap: nativeDefault.space.PX_4,
};
const obj4 = {
  flex: 1,
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: nativeDefault.space.PX_4,
  rowGap: nativeDefault.space.PX_4,
};
obj2.controls = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let size = {
  alignItems: "center",
  justifyContent: "center",
  width: nativeDefault.space.PX_24,
  height: nativeDefault.space.PX_24,
};
obj2.closeButton = size;
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureCollaboratorChatBar.tsx");

export default function ConjureCollaboratorChatBar(projectId) {
  projectId = projectId.projectId;
  let flag = projectId.disabled;
  if (flag === undefined) {
    flag = false;
  }
  let arr;
  let substr;
  let mapped;
  const tmp = closure_9();
  arr = arr(15163)(projectId);
  items = [ConjureProjectStore];
  const items1 = [projectId];
  dependencyMap = projectId(504).useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(projectId);
      let guild_id;
      if (project != null) {
        guild_id = project.guild_id;
      }
      return guild_id;
    },
    items1,
  );
  let obj = projectId(504);
  const conjureAgentHiddenMode = projectId(7987).useConjureAgentHiddenMode(projectId);
  const obj2 = projectId(7987);
  const conjureAgentHiddenUpsellDismissed = projectId(7987).useConjureAgentHiddenUpsellDismissed();
  const obj3 = projectId(7987);
  const items2 = [AccessibilityStore];
  const stateFromStores = projectId(504).useStateFromStores(items2, () => useReducedMotion.useReducedMotion);
  if (0 !== arr.length) {
    if (!conjureAgentHiddenUpsellDismissed) {
      substr = arr;
      if (arr.length > 3) {
        substr = arr.slice(0, 2);
      }
      mapped = arr.map((item) => projectId(closure_2[10]).getName(item));
      const listSummaryLabel = tmp4(14159).getListSummaryLabel(mapped, arr.length);
      const intl = tmp4(1114).intl;
      const obj5 = { users: listSummaryLabel };
      const tmp4Result = tmp4(14159);
      const intl2 = tmp4(1114).intl;
      const obj6 = {
        users: listSummaryLabel,
        avatarsHook(arg0, id) {
          const obj = {
            children: metroImportDefault(AvatarPile.AvatarPile, {
              size: native.AvatarSizes.SIZE_16,
              names: mapped,
              totalCount: arr.length,
              children: substr.map((user) =>
                closure_2_7(
                  projectId(guildId[15]).Avatar,
                  { size: projectId(guildId[15]).AvatarSizes.SIZE_16, user, guildId, animate: false },
                  user.id,
                ),
              ),
            }),
          };
          return metroImportDefault(React4, obj, id);
        },
      };
      const formatResult = intl2.format(tmp2(4499).VG39Xm, obj6);
      const _Array = Array;
      let obj8 = formatResult;
      if (!Array.isArray(formatResult)) {
        const items3 = [formatResult];
        obj8 = items3;
      }
      let durationResult;
      if (!stateFromStores) {
        const FadeInDown = tmp4(1662).FadeInDown;
        durationResult = FadeInDown.duration(200);
      }
      const obj7 = {
        entering: durationResult,
        exiting: null,
        style: null,
        testID: "conjure-collaborator-chat-bar",
        children: null,
      };
      let durationResult1;
      if (!stateFromStores) {
        const FadeOutDown = tmp4(1662).FadeOutDown;
        durationResult1 = FadeOutDown.duration(150);
      }
      obj7.exiting = durationResult1;
      obj7.style = tmp.bar;
      const obj9 = {
        style: tmp.copy,
        accessible: true,
        accessibilityLabel: intl.formatToPlainString(tmp2(4499).U8Rhfl, obj5),
        children: obj8.flatMap((item, index) => {
          closure_0 = index;
          mapped = item;
          if (typeof item === "string") {
            const parts = item.split(/\s+/);
            const found = parts.filter((item) => "" !== item);
            mapped = found.map((children, index) =>
              closure_2_7(
                projectId(closure_2[17]).Text,
                { variant: "body-sm/normal", color: "text-default", accessible: false, children },
                "" + closure_0 + "-" + index,
              ),
            );
          }
          return mapped;
        }),
      };
      const items4 = [closure_7(mapped, obj9)];
      const obj10 = { style: tmp.controls, children: null };
      const obj11 = {
        value: conjureAgentHiddenMode,
        disabled: flag,
        onValueChange(arg0) {
          return conjureAgentHiddenMessages.setConjureAgentHiddenMode(projectId, arg0);
        },
        accessibilityLabel: null,
      };
      const intl3 = tmp4(1114).intl;
      obj11.accessibilityLabel = intl3.string(tmp2(4499)["GXR2+3"]);
      const items5 = [closure_7(tmp4(7881).FormSwitch, obj11)];
      const obj12 = {
        style: tmp.closeButton,
        hitSlop: 8,
        onPress: tmp4(7987).dismissConjureAgentHiddenUpsell,
        accessibilityRole: "button",
        accessibilityLabel: null,
        testID: "conjure-collaborator-chat-bar-dismiss",
        children: null,
      };
      const intl4 = tmp4(1114).intl;
      obj12.accessibilityLabel = intl4.string(tmp4(1114).t.WAI6xu);
      const obj13 = { size: "xs", color: tmp2(575).colors.ICON_MUTED };
      obj12.children = closure_7(tmp4(7107).XSmallIcon, obj13);
      items5[1] = closure_7(substr, obj12);
      obj10.children = items5;
      items4[1] = closure_8(mapped, obj10);
      obj7.children = items4;
      return closure_8(tmp2(1662).View, obj7);
    }
  }
  return null;
}
