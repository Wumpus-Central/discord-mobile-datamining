// discord_app/modules/conjure/presence/native/ConjurePreviewPresenceChip.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5398);
const obj2 = {
  row: {
    alignItems: "center",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
  },
  rowInSheet: { alignItems: "flex-start" },
  chip: null,
  chipInline: null,
  avatarWrap: null,
  dot: null,
  label: null,
};
let obj3 = {
  alignItems: "center",
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_4,
};
obj2.chip = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  maxWidth: "100%",
  minHeight: nativeDefault.space.PX_32,
  paddingStart: nativeDefault.space.PX_6,
  paddingEnd: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_6,
  maxWidth: "100%",
  minHeight: nativeDefault.space.PX_32,
  paddingStart: nativeDefault.space.PX_6,
  paddingEnd: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.chipInline = { flexShrink: 1, maxWidth: "50%", minHeight: nativeDefault.space.PX_40 };
obj2.avatarWrap = { position: "relative" };
let size = {
  position: "absolute",
  right: nativeDefault.space.PX_0,
  bottom: nativeDefault.space.PX_0,
  width: nativeDefault.space.PX_8,
  height: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.round,
  borderWidth: 2,
  borderColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_POSITIVE,
};
obj2.dot = size;
obj2.label = { flexShrink: 1 };
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/presence/native/ConjurePreviewPresenceChip.tsx");

export default function ConjurePreviewPresenceChip(project) {
  project = project.project;
  const previewApplicationId = project.previewApplicationId;
  const previewFrameId = project.previewFrameId;
  let flag = project.inline;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = project.inSheet;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const onBeforeOpen = project.onBeforeOpen;
  currentUser = undefined;
  localActivity = undefined;
  let obj = closure_7();
  const conjurePreviewPresences = project(previewFrameId[5]).useConjurePreviewPresences(
    project.id,
    previewApplicationId,
  );
  ({ currentUser, localActivity, collaborators } = conjurePreviewPresences);
  closure_4 = tmp4;
  if (!(null != localActivity && null != currentUser)) {
    const first = collaborators[0];
    let user;
    if (first != null) {
      user = first.user;
    }
    currentUser = user;
  }
  if (!(null != localActivity && null != currentUser)) {
    const first1 = collaborators[0];
    let activity;
    if (first1 != null) {
      activity = first1.activity;
    }
    if (activity == null) {
      activity = null;
    }
    localActivity = activity;
  }
  items = [
    null != localActivity && null != currentUser,
    onBeforeOpen,
    previewApplicationId,
    previewFrameId,
    project.id,
    localActivity,
    currentUser,
  ];
  if (null != currentUser) {
    if (null != localActivity) {
      const text = previewApplicationId(tmp2[8])(localActivity).text;
      tmp(tmp2[5]);
      if (tmp4) {
        let str2 = "";
        if (null != text) {
          str2 = "";
          if ("" !== text) {
            const _HermesInternal = HermesInternal;
            str2 = "" + text + " ";
          }
        }
        const _HermesInternal2 = HermesInternal;
        let combined = "" + str2 + tmp24;
      } else {
        const intl = tmp(tmp2[9]).intl;
        const obj3 = { name: tmp(tmp2[11]).getName(currentUser) };
        combined = intl.formatToPlainString(tmp22(tmp2[10])["N+hGq1"], obj3);
        const tmpResult2 = tmp(tmp2[11]);
      }
      const intl2 = tmp(tmp2[9]).intl;
      const obj4 = { summary: combined };
      const items1 = [obj.chip];
      let chipInline = flag;
      const formatToPlainStringResult = intl2.formatToPlainString(previewApplicationId(tmp2[10]).kVsMwh, obj4);
      if (flag) {
        chipInline = obj.chipInline;
      }
      const obj5 = {
        style: null,
        onPress: null,
        accessibilityRole: "button",
        accessibilityLabel: null,
        children: null,
      };
      items1[1] = chipInline;
      obj5.style = items1;
      obj5.onPress = tmp9;
      obj5.accessibilityLabel = formatToPlainStringResult;
      const obj6 = { style: obj.avatarWrap, children: null };
      const obj7 = {
        size: tmp(tmp2[13]).AvatarSizes.XXSMALL,
        user: currentUser,
        guildId: project.guild_id,
        animate: false,
      };
      const items2 = [currentUser(tmp(tmp2[13]).Avatar, obj7)];
      const obj8 = { style: obj.dot };
      items2[1] = currentUser(closure_4, obj8);
      obj6.children = items2;
      const items3 = [localActivity(closure_4, obj6)];
      const obj9 = {
        variant: "body-xs/semibold",
        color: "text-default",
        lineClamp: 1,
        maxFontSizeMultiplier: 2,
        style: obj.label,
        children: combined,
      };
      items3[1] = currentUser(tmp(tmp2[14]).Text, obj9);
      obj5.children = items3;
      const tmp14Result = localActivity(previewApplicationId(tmp2[12]), obj5);
      if (flag) {
        return tmp14Result;
      } else {
        obj = { style: null, children: null };
        obj.style = flag2 ? obj.rowInSheet : obj.row;
        obj.children = tmp14Result;
        tmp17(tmp16, obj);
        const tmp20 = flag2 ? obj.rowInSheet : obj.row;
      }
      tmp16 = closure_4;
      tmp17 = currentUser;
      const tmp22Result = previewApplicationId(tmp2[12]);
    }
  }
  return null;
}
