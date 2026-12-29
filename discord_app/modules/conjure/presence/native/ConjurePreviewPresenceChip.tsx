// discord_app/modules/conjure/presence/native/ConjurePreviewPresenceChip.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  row: {
    alignItems: "center",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
  },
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
  currentUser = undefined;
  localActivity = undefined;
  const tmp = closure_7();
  const conjurePreviewPresences = project(previewFrameId[5]).useConjurePreviewPresences(
    project.id,
    previewApplicationId,
  );
  ({ currentUser, localActivity, collaborators } = conjurePreviewPresences);
  closure_3 = tmp5;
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
    previewApplicationId,
    previewFrameId,
    project.id,
    localActivity,
    currentUser,
  ];
  if (null != currentUser) {
    if (null != localActivity) {
      const text = previewApplicationId(tmp3[8])(localActivity).text;
      tmp2(tmp3[5]);
      if (tmp5) {
        let str2 = "";
        if (null != text) {
          str2 = "";
          if ("" !== text) {
            const _HermesInternal = HermesInternal;
            str2 = "" + text + " ";
          }
        }
        const _HermesInternal2 = HermesInternal;
        let combined = "" + str2 + tmp23;
      } else {
        const intl = tmp2(tmp3[9]).intl;
        const obj2 = { name: tmp2(tmp3[11]).getName(currentUser) };
        combined = intl.formatToPlainString(tmp21(tmp3[10])["N+hGq1"], obj2);
        const tmp2Result2 = tmp2(tmp3[11]);
      }
      const intl2 = tmp2(tmp3[9]).intl;
      const obj3 = { summary: combined };
      const items1 = [tmp.chip];
      let chipInline = flag;
      const formatToPlainStringResult = intl2.formatToPlainString(previewApplicationId(tmp3[10]).kVsMwh, obj3);
      if (flag) {
        chipInline = tmp.chipInline;
      }
      const obj4 = {
        style: null,
        onPress: null,
        accessibilityRole: "button",
        accessibilityLabel: null,
        children: null,
      };
      items1[1] = chipInline;
      obj4.style = items1;
      obj4.onPress = tmp10;
      obj4.accessibilityLabel = formatToPlainStringResult;
      const obj5 = { style: tmp.avatarWrap, children: null };
      const obj6 = {
        size: tmp2(tmp3[13]).AvatarSizes.XXSMALL,
        user: currentUser,
        guildId: project.guild_id,
        animate: false,
      };
      const items2 = [localActivity(tmp2(tmp3[13]).Avatar, obj6)];
      const obj7 = { style: tmp.dot };
      items2[1] = localActivity(currentUser, obj7);
      obj5.children = items2;
      const items3 = [closure_6(currentUser, obj5)];
      const obj8 = {
        variant: "body-xs/semibold",
        color: "text-default",
        lineClamp: 1,
        maxFontSizeMultiplier: 2,
        style: tmp.label,
        children: combined,
      };
      items3[1] = localActivity(tmp2(tmp3[14]).Text, obj8);
      obj4.children = items3;
      const tmp15Result = closure_6(previewApplicationId(tmp3[12]), obj4);
      let tmp18Result = tmp15Result;
      if (!flag) {
        const obj9 = { style: tmp.row, children: tmp15Result };
        tmp18Result = localActivity(currentUser, obj9);
      }
      return tmp18Result;
    }
  }
  return null;
}
