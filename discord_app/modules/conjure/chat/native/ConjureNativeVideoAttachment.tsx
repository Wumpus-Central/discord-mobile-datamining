// discord_app/modules/conjure/chat/native/ConjureNativeVideoAttachment.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openConjureNativeImages from "openConjureNativeImages.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, Pressable: metroImportDefault, View: closure_8 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_9, Fragment: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  card: {
    width: "100%",
    maxWidth: 280,
    borderRadius: nativeDefault.radii.sm,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    overflow: "hidden",
  },
  stage: null,
  video: null,
  playTrigger: null,
  playBadge: null,
  footer: null,
  name: null,
  actions: null,
  actionButton: null,
};
let obj3 = {
  width: "100%",
  maxWidth: 280,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  overflow: "hidden",
};
obj2.stage = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  alignItems: "center",
  justifyContent: "center",
};
obj2.video = { width: "100%", height: "100%" };
let size = {
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_6,
  paddingHorizontal: nativeDefault.space.PX_12,
};
obj2.playTrigger = size;
const size1 = {
  width: nativeDefault.space.PX_40,
  height: nativeDefault.space.PX_40,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG,
  alignItems: "center",
  justifyContent: "center",
};
obj2.playBadge = size1;
let obj4 = {
  width: "100%",
  aspectRatio: 1.7777777777777777,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  alignItems: "center",
  justifyContent: "center",
};
obj2.footer = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  paddingVertical: nativeDefault.space.PX_6,
};
obj2.name = { flex: 1 };
let obj5 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_10,
  paddingVertical: nativeDefault.space.PX_6,
};
obj2.actions = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
const size2 = {
  width: nativeDefault.space.PX_24,
  height: nativeDefault.space.PX_24,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.xs,
};
obj2.actionButton = size2;
let closure_12 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeVideoAttachment.tsx");

export default function ConjureNativeVideoAttachment(projectId) {
  projectId = projectId.projectId;
  const attachment = projectId.attachment;
  _slicedToArray = undefined;
  mintAndPlay = undefined;
  ({ onGone, onFallback } = projectId);
  let tmp = closure_12();
  const id = attachment.id;
  const name = attachment.name;
  const ref = mintAndPlay.useRef(null);
  const tmp3 = _slicedToArray(mintAndPlay.useState(false), 2);
  _slicedToArray = tmp3[1];
  const conjureNativeMediaUrl = projectId(id[7]).useConjureNativeMediaUrl({
    projectId,
    attachmentId: id,
    onGone,
    onFallback,
  });
  ({ src, minting, mintAndPlay } = conjureNativeMediaUrl);
  const handlePlaybackError = conjureNativeMediaUrl.handlePlaybackError;
  const recordProgress = conjureNativeMediaUrl.recordProgress;
  const consumeResumeTime = conjureNativeMediaUrl.consumeResumeTime;
  const cancel = conjureNativeMediaUrl.cancel;
  items = [mintAndPlay];
  const items1 = [cancel, projectId, attachment];
  const callback = mintAndPlay.useCallback(
    ref(function* () {
      if (c2 === 2) {
        c2 = 3;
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
          c2 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp4;
              c1 = 1;
              c2 = 1;
              const obj4 = { value: mintAndPlay(), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            if (null != value) {
              closure_128_4(true);
            }
            c2 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp10) {
          c2 = tmp;
          throw tmp10;
        }
      }
    }),
    items,
  );
  const items2 = [projectId, id];
  const callback1 = mintAndPlay.useCallback(() => {
    cancel();
    closure_4(false);
    const result = openConjureNativeImages.openConjureNativeVideo(projectId, attachment);
  }, items1);
  const items3 = [consumeResumeTime];
  const callback2 = mintAndPlay.useCallback(() => {
    const result = openConjureNativeImages.openConjureNativeAttachment(projectId, id, { download: true });
  }, items2);
  const items4 = [recordProgress];
  const callback3 = mintAndPlay.useCallback((duration) => {
    const tmp = consumeResumeTime(duration.duration);
    if (null != tmp) {
      const current = ref.current;
      if (current != null) {
        current.seek(tmp);
      }
    }
  }, items3);
  const callback4 = mintAndPlay.useCallback((currentTime) => {
    recordProgress(currentTime.currentTime);
  }, items4);
  [][0] = handlePlaybackError;
  let obj2 = { style: tmp.card, children: null };
  let obj3 = { style: tmp.stage, children: null };
  if (tmp3[0]) {
    if (null != src) {
      let obj4 = {
        ref,
        source: null,
        controls: true,
        paused: false,
        resizeMode: "contain",
        onLoad: null,
        onProgress: null,
        onEnd: null,
        onError: null,
        style: null,
      };
      const obj5 = { uri: src };
      obj4.source = obj5;
      obj4.onLoad = callback3;
      obj4.onProgress = callback4;
      obj4.onEnd = conjureNativeMediaUrl.resetPosition;
      obj4.onError = tmp12;
      obj4.style = tmp.video;
      let tmp15Result = tmp15(attachment(tmp5[9]), obj4);
      let tmp25 = attachment;
    }
    obj3.children = tmp15Result;
    const items5 = [tmp15(tmp14, obj3)];
    const obj6 = { style: tmp.footer, children: null };
    const obj7 = { style: tmp.name, children: null };
    const obj8 = { variant: "body-xs/medium", color: "text-default", lineClamp: 1, children: name };
    obj7.children = tmp15(tmp4(tmp5[13]).Text, obj8);
    const items6 = [tmp15(tmp14, obj7)];
    const obj9 = { style: tmp.actions, children: null };
    const obj10 = {
      style: tmp.actionButton,
      onPress: callback1,
      accessibilityRole: "button",
      accessibilityLabel: null,
      children: null,
    };
    const intl2 = tmp4(tmp5[10]).intl;
    const obj11 = { name };
    obj10.accessibilityLabel = intl2.formatToPlainString(tmp25(tmp5[11])["1wFFRD"], obj11);
    const obj12 = { size: "xs", color: tmp25(tmp5[6]).colors.ICON_MUTED };
    obj10.children = tmp15(tmp4(tmp5[15]).MaximizeIcon, obj12);
    const items7 = [tmp15(recordProgress, obj10)];
    const obj13 = {
      style: tmp.actionButton,
      onPress: callback2,
      accessibilityRole: "button",
      accessibilityLabel: null,
      children: null,
    };
    const intl3 = tmp4(tmp5[10]).intl;
    const obj14 = { name };
    obj13.accessibilityLabel = intl3.formatToPlainString(tmp25(tmp5[11])["g5+7Vs"], obj14);
    const obj15 = { size: "xs", color: tmp25(tmp5[6]).colors.ICON_MUTED };
    obj13.children = tmp15(tmp4(tmp5[16]).DownloadIcon, obj15);
    items7[1] = tmp15(recordProgress, obj13);
    obj9.children = items7;
    items6[1] = closure_11(tmp14, obj9);
    obj6.children = items6;
    items5[1] = closure_11(tmp14, obj6);
    obj2.children = items5;
    return closure_11(tmp14, obj2);
  }
  const obj16 = {
    style: tmp.playTrigger,
    onPress: callback,
    disabled: minting,
    accessibilityRole: "button",
    accessibilityLabel: null,
    accessibilityState: null,
    children: null,
  };
  const intl = tmp4(tmp5[10]).intl;
  const tmp18 = attachment(id[11]);
  if (minting) {
    let tbvgaB = tmp18.tbvgaB;
    let tmp20 = tmp17;
  } else {
    tbvgaB = tmp18["b+Wa7A"];
    tmp20 = tmp17;
  }
  obj16.accessibilityLabel = intl.formatToPlainString(tbvgaB, { name });
  obj16.accessibilityState = { disabled: minting, busy: minting };
  if (minting) {
    let tmp15Result2 = tmp15(handlePlaybackError, { size: "small" });
  } else {
    const obj17 = { children: null };
    const obj18 = { style: tmp.playBadge, children: null };
    const obj19 = { size: "sm", color: tmp20(tmp5[6]).colors.ICON_STRONG };
    obj18.children = tmp15(tmp4(tmp5[12]).PlayIcon, obj19);
    const items8 = [tmp15(tmp14, obj18)];
    const obj20 = {
      variant: "body-xs/normal",
      color: "text-muted",
      tabularNumbers: true,
      children: tmp4(tmp5[14]).formatConjureAttachmentSize(attachment.size),
    };
    items8[1] = tmp15(tmp4(tmp5[13]).Text, obj20);
    obj17.children = items8;
    tmp15Result2 = closure_11(closure_10, obj17);
    const tmp4Result = tmp4(tmp5[14]);
  }
  obj16.children = tmp15Result2;
  tmp15Result = tmp15(recordProgress, obj16);
  tmp25 = tmp20;
  let obj = projectId(id[7]);
}
