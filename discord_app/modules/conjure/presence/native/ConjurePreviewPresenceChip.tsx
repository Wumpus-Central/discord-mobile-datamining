// discord_app/modules/conjure/presence/native/ConjurePreviewPresenceChip.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const View = fn(17).View;
const StatusTypes = fn(1071).StatusTypes;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  row: {
    alignItems: "center",
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
  },
  rowInSheet: { alignItems: "flex-start" },
  chip: null,
  chipInline: null,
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
obj2.label = { flexShrink: 1 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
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
  let obj = closure_8();
  const conjurePreviewPresences = project(previewFrameId[6]).useConjurePreviewPresences(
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
  const obj2 = project(previewFrameId[6]);
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const conjurePreviewTargetStatus = project(previewFrameId[6]).useConjurePreviewTargetStatus(
    id,
    tmp4,
    project.guild_id,
  );
  ({ status, streaming, isMobileOnline, isVROnline } = conjurePreviewTargetStatus);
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
      const text = previewApplicationId(tmp2[9])(localActivity).text;
      tmp(tmp2[6]);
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
        let combined = "" + str2 + tmp29;
      } else {
        const intl = tmp(tmp2[10]).intl;
        const obj3 = { name: tmp(tmp2[12]).getName(currentUser) };
        combined = intl.formatToPlainString(tmp27(tmp2[11])["N+hGq1"], obj3);
        const tmpResult5 = tmp(tmp2[12]);
      }
      let STREAMING = status;
      if (streaming) {
        STREAMING = currentUser.STREAMING;
      }
      const obj4 = { isMobile: isMobileOnline, isVR: isVROnline };
      const humanizeStatusResult = tmp(tmp2[12]).humanizeStatus(STREAMING, obj4);
      const intl2 = tmp(tmp2[10]).intl;
      const obj5 = { summary: combined };
      const formatToPlainStringResult = intl2.formatToPlainString(previewApplicationId(tmp2[11]).kVsMwh, obj5);
      let combined1 = formatToPlainStringResult;
      if (null != humanizeStatusResult) {
        const _HermesInternal3 = HermesInternal;
        combined1 = "" + formatToPlainStringResult + ", " + humanizeStatusResult;
      }
      const items1 = [obj.chip];
      let chipInline = flag;
      const tmpResult6 = tmp(tmp2[12]);
      if (flag) {
        chipInline = obj.chipInline;
      }
      const obj6 = {
        style: null,
        onPress: null,
        accessibilityRole: "button",
        accessibilityLabel: null,
        children: null,
      };
      items1[1] = chipInline;
      obj6.style = items1;
      obj6.onPress = tmp11;
      obj6.accessibilityLabel = combined1;
      const obj7 = {
        size: tmp(tmp2[14]).AvatarSizes.XXSMALL,
        user: currentUser,
        guildId: project.guild_id,
        status,
        streaming,
        isMobileOnline,
        isVROnline,
        autoStatusCutout: true,
        animate: false,
      };
      const items2 = [localActivity(tmp(tmp2[14]).Avatar, obj7)];
      const obj8 = {
        variant: "body-xs/semibold",
        color: "text-default",
        lineClamp: 1,
        maxFontSizeMultiplier: 2,
        style: obj.label,
        children: combined,
      };
      items2[1] = localActivity(tmp(tmp2[15]).Text, obj8);
      obj6.children = items2;
      const tmp20Result = closure_7(previewApplicationId(tmp2[13]), obj6);
      if (flag) {
        return tmp20Result;
      } else {
        obj = { style: null, children: null };
        obj.style = flag2 ? obj.rowInSheet : obj.row;
        obj.children = tmp20Result;
        tmp22(closure_4, obj);
        const tmp25 = flag2 ? obj.rowInSheet : obj.row;
      }
      tmp22 = localActivity;
      const tmp27Result = previewApplicationId(tmp2[13]);
    }
  }
  return null;
}
