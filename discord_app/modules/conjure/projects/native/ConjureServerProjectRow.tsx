// discord_app/modules/conjure/projects/native/ConjureServerProjectRow.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const PX_20 = nativeDefault.space.PX_20;
const more = "more";
const createStyles = fn(5398);
let obj = {
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_12,
    paddingHorizontal: nativeDefault.space.PX_8,
    paddingVertical: nativeDefault.space.PX_6,
    borderRadius: nativeDefault.radii.md,
  },
  deleting: { opacity: 0.5 },
  icon: { flexShrink: 0 },
  statusBadge: null,
  statusSpinner: null,
  body: null,
  caption: null,
  captionTime: null,
  captionDot: null,
  owner: null,
  ownerName: null,
  trailing: null,
  unreadPill: null,
};
let size = {
  position: "absolute",
  right: -nativeDefault.space.PX_8,
  bottom: -nativeDefault.space.PX_6,
  width: PX_20,
  height: PX_20,
  borderRadius: nativeDefault.radii.round,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
};
obj.statusBadge = size;
let obj4 = { transform: null };
let items = [{ scale: 0.7 }];
obj4.transform = items;
obj.statusSpinner = obj4;
let obj3 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.md,
};
obj.body = { flex: 1, gap: nativeDefault.space.PX_4 };
let obj5 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj.caption = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.captionTime = { flexShrink: 0 };
const size1 = {
  width: nativeDefault.space.PX_4,
  height: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj.captionDot = size1;
let obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj.owner = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1 };
obj.ownerName = { flexShrink: 1 };
let obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1 };
obj.trailing = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
const size2 = {
  position: "absolute",
  left: -nativeDefault.space.PX_16,
  top: "50%",
  width: nativeDefault.space.PX_4,
  height: nativeDefault.space.PX_8,
  marginTop: -nativeDefault.space.PX_4,
  borderTopRightRadius: nativeDefault.radii.xs,
  borderBottomRightRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE,
};
obj.unreadPill = size2;
let closure_8 = createStyles.createStyles(obj);
let obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureServerProjectRow.tsx");

export default noop.memo(function ConjureServerProjectRow(project) {
  project = project.project;
  ({ onPress: importDefault, onMore } = project);
  const tmp = closure_8();
  const conjureProjectItemState = project(onMore[5]).useConjureProjectItemState(project);
  ({ deleting, status } = conjureProjectItemState);
  const obj = project(onMore[5]);
  const conjureProjectBadge = project(onMore[6]).useConjureProjectBadge(project.id);
  const tmp7 = require("useConjureActivityLine")(project.id);
  const obj2 = project(onMore[6]);
  const messageAuthorUser = project(onMore[8]).useMessageAuthorUser(project.owner_user_id);
  const obj3 = project(onMore[8]);
  const name = project(onMore[9]).useName(messageAuthorUser);
  const arr = require("useConjureOtherActiveUsers")(project.id, project.guild_id, { subscribePresence: true });
  let result = null;
  if (!deleting) {
    result = tmp2(onMore[10]).formatConjureActiveUsersAriaLabel(arr);
    const tmp2Result = tmp2(onMore[10]);
  }
  let tmp11 = !deleting;
  if (!deleting) {
    tmp11 = "in_progress" === status;
  }
  let tmp12 = !deleting;
  if (!deleting) {
    tmp12 = null != conjureProjectBadge;
  }
  let tmp13 = null;
  if (!deleting) {
    tmp13 = null;
    if (null != conjureProjectBadge) {
      tmp13 = null;
      if (conjureProjectBadge > 0) {
        tmp13 = conjureProjectBadge;
      }
    }
  }
  const obj4 = project(onMore[9]);
  const result1 = project(onMore[5]).conjureProjectActivityTimeLabel(project, "full");
  if (!deleting) {
    if (!tmp11) {
      items = [result1];
      let tmp15 = null;
      if (null != messageAuthorUser) {
        tmp15 = name;
      }
      items[1] = tmp15;
      const _Boolean = Boolean;
      const found = items.filter(Boolean);
      const obj5 = { style: tmp.caption, children: null };
      let tmp20 = null;
      const joined = found.join(", ");
      if (null != result1) {
        const obj6 = { variant: "body-xs/normal", color: "text-subtle", style: tmp.captionTime, children: result1 };
        tmp20 = closure_5(tmp2(onMore[13]).Text, obj6);
      }
      const items1 = [tmp20, ,];
      let tmp22 = null;
      if (null != result1) {
        tmp22 = null;
        if (null != messageAuthorUser) {
          const obj7 = { style: tmp.captionDot };
          tmp22 = closure_5(View, obj7);
        }
      }
      items1[1] = tmp22;
      let tmp18Result = null;
      if (null != messageAuthorUser) {
        const obj8 = { style: tmp.owner, children: null };
        const obj9 = { user: messageAuthorUser, guildId: null, size: null, accessible: false };
        const guild_id = project.guild_id;
        obj9.guildId = guild_id;
        obj9.size = tmp2(onMore[14]).AvatarSizes.SIZE_16;
        const items2 = [closure_5(tmp2(onMore[14]).Avatar, obj9)];
        const obj10 = {
          variant: "body-xs/normal",
          color: "text-subtle",
          lineClamp: 1,
          style: tmp.ownerName,
          children: name,
        };
        items2[1] = closure_5(tmp2(onMore[13]).Text, obj10);
        obj8.children = items2;
        tmp18Result = closure_6(View, obj8);
      }
      items1[2] = tmp18Result;
      obj5.children = items1;
      const items3 = [project.name, , , ,];
      let stringResult = null;
      if (tmp11) {
        stringResult = null;
        if (null != tmp7) {
          const intl3 = tmp2(onMore[11]).intl;
          stringResult = intl3.string(require("../../intl/ConjureUntranslated.messages.js")["Y8pS+n"]);
        }
      }
      items3[1] = stringResult;
      items3[2] = joined;
      items3[3] = result;
      let stringResult1 = null;
      if (tmp12) {
        const intl4 = tmp2(onMore[11]).intl;
        stringResult1 = intl4.string(require("../../intl/ConjureUntranslated.messages.js")["N+3Pzk"]);
      }
      items3[4] = stringResult1;
      const _Boolean2 = Boolean;
      const found1 = items3.filter(Boolean);
      const items4 = [onMore, project];
      const joined1 = found1.join(", ");
      const callback = noop.useCallback((nativeEvent) => {
        if (nativeEvent.nativeEvent.actionName === more) {
          onMore(project);
        }
      }, items4);
      const items5 = [tmp.row];
      let deleting2 = deleting;
      if (deleting) {
        deleting2 = tmp.deleting;
      }
      const obj11 = {
        style: null,
        disabled: null,
        onPress: null,
        onLongPress: null,
        accessibilityLabel: null,
        accessibilityHint: null,
        accessibilityState: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
        children: null,
      };
      items5[1] = deleting2;
      obj11.style = items5;
      obj11.disabled = deleting;
      obj11.onPress = function onPress() {
        return importDefault(project);
      };
      obj11.onLongPress = function onLongPress() {
        return onMore(project);
      };
      obj11.accessibilityLabel = joined1;
      let stringResult2;
      if (null != tmp13) {
        const intl5 = tmp2(onMore[11]).intl;
        stringResult2 = intl5.string(require("../../intl/ConjureUntranslated.messages.js").hfIuc7);
      }
      obj11.accessibilityHint = stringResult2;
      const obj12 = { disabled: deleting };
      obj11.accessibilityState = obj12;
      let tmp38;
      if (!deleting) {
        const obj13 = { name: more, label: null };
        const intl6 = tmp2(onMore[11]).intl;
        obj13.label = intl6.string(tmp2(onMore[11]).t["UKOtz+"]);
        const items6 = [obj13];
        tmp38 = items6;
      }
      obj11.accessibilityActions = tmp38;
      obj11.onAccessibilityAction = callback;
      const obj14 = { style: tmp.icon, children: null };
      const obj15 = { project, size: "card" };
      const items7 = [closure_5(require("ConjureProjectIcon"), obj15)];
      let tmp40Result = null;
      if (tmp11) {
        const obj16 = { style: tmp.statusBadge, children: null };
        const obj17 = { size: "small", style: tmp.statusSpinner };
        obj16.children = closure_5(tmp2(onMore[17]).ActivityIndicator, obj17);
        tmp40Result = closure_5(View, obj16);
      }
      items7[1] = tmp40Result;
      obj14.children = items7;
      const items8 = [closure_6(View, obj14), ,];
      const obj18 = { style: tmp.body, children: null };
      let str4 = "text-subtle";
      if (tmp12) {
        str4 = "text-strong";
      }
      const obj19 = { variant: "body-md/medium", color: str4, lineClamp: 1, children: project.name };
      const items9 = [closure_5(tmp2(onMore[13]).Text, obj19), closure_6(View, obj5)];
      obj18.children = items9;
      items8[1] = closure_6(View, obj18);
      if (deleting) {
        let tmp40Result4 = closure_5(tmp2(onMore[17]).ActivityIndicator, { size: "small" });
      } else if (arr.length > 0) {
        const obj20 = { style: tmp.trailing, children: null };
        const obj21 = { users: arr, guildId: null, size: "sm", maxAvatars: 3, accessible: false };
        const guild_id2 = project.guild_id;
        obj21.guildId = guild_id2;
        const items10 = [closure_5(tmp2(onMore[18]).ConjureBouncingAvatarPile, obj21)];
        let tmp40Result5 = null;
        if (null != tmp13) {
          const obj22 = { value: tmp13 };
          tmp40Result5 = closure_5(require("ConjureNumberBadge"), obj22);
        }
        items10[1] = tmp40Result5;
        obj20.children = items10;
        tmp40Result4 = closure_6(View, obj20);
      } else {
        tmp40Result4 = null;
      }
      items8[2] = tmp40Result4;
      obj11.children = items8;
      const items11 = [closure_6(tmp2(onMore[15]).AnimatedPressableHighlight, obj11)];
      let tmp40Result6 = null;
      if (tmp12) {
        const obj23 = {
          style: tmp.unreadPill,
          pointerEvents: "none",
          accessibilityElementsHidden: true,
          importantForAccessibility: "no",
        };
        tmp40Result6 = closure_5(View, obj23);
      }
      const obj24 = { children: null };
      items11[1] = tmp40Result6;
      obj24.children = items11;
      return closure_6(View, obj24);
    }
  }
  if (deleting) {
    const intl2 = tmp2(onMore[11]).intl;
    let stringResult3 = intl2.string(require("../../intl/ConjureUntranslated.messages.js").Yh5pAc);
  } else {
    stringResult3 = tmp7;
    if (tmp7 == null) {
      const intl = tmp2(onMore[11]).intl;
      stringResult3 = intl.string(require("../../intl/ConjureUntranslated.messages.js")["Y8pS+n"]);
    }
  }
  closure_5(project(onMore[13]).Text, {
    variant: "body-xs/normal",
    color: "text-subtle",
    lineClamp: 1,
    children: stringResult3,
  });
  const tmp2Result2 = project(onMore[5]);
});
