// discord_app/modules/conjure/chat/native/ConjureAttachmentPills.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ConjureAttachmentTypes from "../ConjureAttachmentTypes.tsx";
import conjureAttachmentRequests from "../conjureAttachmentRequests.tsx";
import openConjureNativeImages from "openConjureNativeImages.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
let jsx = fn(21).jsx;
const createStyles = fn(5299);
let obj2 = {
  attachmentPills: { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 },
  attachmentPill: null,
};
let obj3 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
obj2.attachmentPill = {
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureAttachmentPills.tsx");

export default function ConjureAttachmentPills(projectId) {
  projectId = projectId.projectId;
  const attachments = projectId.attachments;
  let memo;
  const tmp = closure_6();
  closure_2 = tmp;
  items = [attachments];
  memo = memo.useMemo(() => attachments.filter(ConjureAttachmentTypes.isViewableConjureImage), items);
  const items1 = [projectId, memo];
  closure_4 = memo.useCallback((index) => {
    const result = openConjureNativeImages.openConjureNativeImages(
      projectId,
      memo.map((id) => ({ id: id.id, alt: id.name })),
      index,
    );
  }, items1);
  const items2 = [projectId];
  jsx = memo.useCallback((arg0) => {
    const attachmentUrl = conjureAttachmentRequests.getAttachmentUrl(projectId, arg0);
    attachmentUrl.then((result) => attachments(closure_1_2[8]).openURL(result)).catch(() => {});
  }, items2);
  return (
    <closure_4 style={tmp.attachmentPills}>
      {attachments.map((id, index) => {
        if (null != id.id) {
          const obj = {
            style: closure_2.attachmentPill,
            onPress: projectId(closure_2[5]).isViewableConjureImage(id)
              ? () => closure_4(memo.indexOf(closure_0))
              : () => closure_5(id.id),
            accessibilityLabel: null,
            children: null,
          };
          const intl = projectId(closure_2[10]).intl;
          const obj3 = { name: id.name };
          obj.accessibilityLabel = intl.formatToPlainString(attachments(closure_2[11]).GtNukg, obj3);
          const obj4 = { variant: "body-xs/medium", color: "text-default", children: id.name };
          obj.children = closure_5(projectId(closure_2[12]).Text, obj4);
          id = id.id;
          closure_5(projectId(closure_2[9]).Card, obj, id);
          const obj2 = projectId(closure_2[5]);
        } else {
          const obj5 = { style: closure_2.attachmentPill, children: null };
          const obj6 = { variant: "body-xs/medium", color: "text-muted", children: null };
          const intl2 = projectId(closure_2[10]).intl;
          const obj7 = { name: id.name };
          obj6.children = intl2.formatToPlainString(attachments(closure_2[11]).nd81jR, obj7);
          obj5.children = closure_5(projectId(closure_2[12]).Text, obj6);
          const _HermesInternal = HermesInternal;
          return closure_5(closure_4, obj5, "" + id.name + "-" + index);
        }
      })}
    </closure_4>
  );
}
