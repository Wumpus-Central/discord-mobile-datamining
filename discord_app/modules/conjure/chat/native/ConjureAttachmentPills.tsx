// discord_app/modules/conjure/chat/native/ConjureAttachmentPills.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import ConjureAttachmentTypes from "../ConjureAttachmentTypes.tsx";
import useConjureAttachmentImage from "../useConjureAttachmentImage.tsx";
import openConjureNativeImages from "openConjureNativeImages.tsx";
import ConjureNativeVideoAttachmentDefault from "ConjureNativeVideoAttachment.tsx";
import ConjureNativeAudioAttachmentDefault from "ConjureNativeAudioAttachment.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function InlineNativeImage(image) {
  image = image.image;
  const onGone = image.onGone;
  gone = undefined;
  ({ projectId, single, onOpen } = image);
  let tmp = closure_10();
  const conjureAttachmentImage = useConjureAttachmentImage.useConjureAttachmentImage(projectId, image.id);
  ({ src, gone } = conjureAttachmentImage);
  items = [gone, image.id, onGone];
  const effect = noop.useEffect(() => {
    if (gone) {
      onGone(image.id);
    }
  }, items);
  if (gone) {
    return null;
  } else {
    const obj2 = {
      style: single ? tmp.singleImageWrap : tmp.gridImageWrap,
      onPress: onOpen,
      accessibilityRole: "imagebutton",
      accessibilityLabel: null,
      children: null,
    };
    const intl = util.intl;
    const obj3 = { name: image.name };
    obj2.accessibilityLabel = intl.formatToPlainString(_modDef4499.GtNukg, obj3);
    if (null == src) {
      const obj4 = { style: tmp.placeholder, children: null };
      tmp = hasOwnProperty;
      obj4.children = React5(hasOwnProperty, { size: "small" });
      let tmp6Result = React5(metroImportDefault, obj4);
    } else {
      const obj5 = { source: null, style: null, resizeMode: "cover", onError: null };
      const obj6 = { uri: src };
      obj5.source = obj6;
      obj5.style = tmp.image;
      obj5.onError = conjureAttachmentImage.handleError;
      tmp6Result = React5(FastImageDefault, obj5);
    }
    obj2.children = tmp6Result;
    React5(timestampProducer, obj2);
  }
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: hasOwnProperty, Pressable: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  container: { gap: nativeDefault.space.PX_8 },
  imageGrid: null,
  singleImageWrap: null,
  gridImageWrap: null,
  image: null,
  placeholder: null,
  attachmentPills: null,
  attachmentPill: null,
};
let obj3 = { gap: nativeDefault.space.PX_8 };
obj2.imageGrid = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
let obj4 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
obj2.singleImageWrap = {
  width: "100%",
  maxWidth: 280,
  aspectRatio: 1.3333333333333333,
  borderRadius: nativeDefault.radii.sm,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
let obj5 = {
  width: "100%",
  maxWidth: 280,
  aspectRatio: 1.3333333333333333,
  borderRadius: nativeDefault.radii.sm,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.gridImageWrap = {
  width: "48%",
  aspectRatio: 1.3333333333333333,
  borderRadius: nativeDefault.radii.sm,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.image = { width: "100%", height: "100%" };
obj2.placeholder = { width: "100%", height: "100%", alignItems: "center", justifyContent: "center" };
let obj6 = {
  width: "48%",
  aspectRatio: 1.3333333333333333,
  borderRadius: nativeDefault.radii.sm,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.attachmentPills = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
const obj7 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_4 };
obj2.attachmentPill = {
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureAttachmentPills.tsx");

export default function ConjureAttachmentPills(projectId) {
  projectId = projectId.projectId;
  const attachments = projectId.attachments;
  let first;
  noop = undefined;
  closure_10 = undefined;
  const tmp = closure_10();
  closure_2 = tmp;
  let tmp2 = first(
    noop.useState(() => new Set()),
    2,
  );
  first = tmp2[0];
  noop = tmp2[1];
  const tmp4 = first(
    noop.useState(() => new Set()),
    2,
  );
  const first1 = tmp4[0];
  closure_6 = tmp4[1];
  const onGone = noop.useCallback((arg0) => {
    closure_0 = arg0;
    closure_4((has) => {
      let addResult = has;
      if (!has.has(closure_0)) {
        const _Set = Set;
        set = new Set(has);
        addResult = set.add(closure_0);
      }
      return addResult;
    });
  }, []);
  const onFallback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    closure_6((has) => {
      let addResult = has;
      if (!has.has(closure_0)) {
        const _Set = Set;
        set = new Set(has);
        addResult = set.add(closure_0);
      }
      return addResult;
    });
  }, []);
  items = [attachments, first, first1];
  const memo = noop.useMemo(
    () =>
      ConjureAttachmentTypes.partitionConjureAttachments(attachments, (arg0) => {
        const hasItem = set.has(arg0);
        let tmp2 = !hasItem;
        if (!hasItem) {
          tmp2 = !set2.has(arg0);
        }
        return tmp2;
      }),
    items,
  );
  const inlineImages = memo.inlineImages;
  ({ inlineVideos, inlineAudios, otherAttachments } = memo);
  const items1 = [projectId, inlineImages];
  closure_10 = noop.useCallback((index) => {
    const result = openConjureNativeImages.openConjureNativeImages(
      projectId,
      inlineImages.map((id) => ({ id: id.id, alt: id.name })),
      index,
    );
  }, items1);
  const items2 = [projectId];
  closure_11 = noop.useCallback((id) => {
    const result = openConjureNativeImages.openConjureNativeAttachment(projectId, id);
  }, items2);
  const single = 1 === inlineImages.length;
  let obj = { style: tmp.container, children: null };
  let tmp9 = null;
  if (inlineImages.length > 0) {
    let obj2 = {
      style: tmp.imageGrid,
      children: inlineImages.map((image, index) => {
        projectId = index;
        return onFallback(
          closure_11,
          {
            projectId,
            image,
            single,
            onOpen() {
              return closure_10(closure_0);
            },
            onGone,
          },
          image.id,
        );
      }),
    };
    tmp9 = onFallback(tmp8, obj2);
  }
  const items3 = [
    tmp9,
    inlineVideos.map((attachment) =>
      React5(ConjureNativeVideoAttachmentDefault, { projectId, attachment, onGone, onFallback }, attachment.id),
    ),
    inlineAudios.map((attachment) =>
      React5(ConjureNativeAudioAttachmentDefault, { projectId, attachment, onGone, onFallback }, attachment.id),
    ),
  ];
  let tmp11 = null;
  if (otherAttachments.length > 0) {
    let obj3 = {
      style: tmp.attachmentPills,
      children: otherAttachments.map((id, index) => {
        if (null != id.id) {
          if (!first.has(id.id)) {
            const obj = {
              style: closure_2.attachmentPill,
              onPress() {
                return closure_11(id.id);
              },
              accessibilityLabel: null,
              children: null,
            };
            const intl = projectId(closure_2[7]).intl;
            const obj2 = { name: id.name };
            obj.accessibilityLabel = intl.formatToPlainString(attachments(closure_2[8]).GtNukg, obj2);
            const obj3 = { variant: "body-xs/medium", color: "text-default", children: id.name };
            obj.children = onFallback(projectId(closure_2[15]).Text, obj3);
            let tmp12 = onFallback(projectId(closure_2[14]).Card, obj, id.id);
          }
          return tmp12;
        }
        const obj4 = { style: closure_2.attachmentPill, children: null };
        const obj5 = { variant: "body-xs/medium", color: "text-muted", children: null };
        const intl2 = projectId(closure_2[7]).intl;
        obj5.children = intl2.formatToPlainString(attachments(closure_2[8]).nd81jR, { name: id.name });
        obj4.children = onFallback(projectId(closure_2[15]).Text, obj5);
        tmp12 = onFallback(closure_7, obj4, "" + id.name + "-" + index);
        const obj6 = { name: id.name };
      }),
    };
    tmp11 = onFallback(tmp8, obj3);
  }
  items3[3] = tmp11;
  obj.children = items3;
  return inlineImages(onGone, obj);
}
