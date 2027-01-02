// discord_app/modules/conjure/chat/native/ConjureNativeAudioAttachment.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import openConjureNativeImages from "openConjureNativeImages.tsx";
import conjureAudioWaveformUtils from "../conjureAudioWaveformUtils.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function notifyNativeAudioPlayback(arg0) {
  for (const item10006 of set) {
    let item10006Result = item10006(arg0);
    continue;
  }
}
get_ActivityIndicator = fn(17);
({ Pressable: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const set = new Set();
const createStyles = fn(5398);
let obj2 = {
  card: {
    width: "100%",
    maxWidth: 320,
    borderRadius: nativeDefault.radii.md,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    paddingHorizontal: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_10,
    gap: nativeDefault.space.PX_8,
  },
  header: null,
  name: null,
  headerMeta: null,
  downloadButton: null,
  controls: null,
  waveformWrap: null,
  hiddenPlayer: null,
};
let obj3 = {
  width: "100%",
  maxWidth: 320,
  borderRadius: nativeDefault.radii.md,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_10,
  gap: nativeDefault.space.PX_8,
};
obj2.header = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.name = { flex: 1 };
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
};
obj2.headerMeta = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = {
  width: nativeDefault.space.PX_24,
  height: nativeDefault.space.PX_24,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.xs,
};
obj2.downloadButton = size;
let obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj2.controls = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_10 };
obj2.waveformWrap = { flex: 1, justifyContent: "center" };
obj2.hiddenPlayer = { width: 0, height: 0 };
let closure_12 = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeAudioAttachment.tsx");

export default function ConjureNativeAudioAttachment(projectId) {
  projectId = projectId.projectId;
  const attachment = projectId.attachment;
  let first;
  noop = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  mintAndPlay = undefined;
  let handlePlaybackError;
  ({ onGone, onFallback } = projectId);
  const tmp = handlePlaybackError();
  const id = attachment.id;
  const name = attachment.name;
  const ref = noop.useRef(null);
  items = [id];
  const memo = noop.useMemo(() => conjureAudioWaveformUtils.buildPlaceholderWaveform(id), items);
  const combined = "" + projectId + ":" + id;
  const tmp5 = first(noop.useState(false), 2);
  first = tmp5[0];
  noop = tmp5[1];
  [tmp8, c6] = first(noop.useState(false), 2);
  let tmp7 = first(noop.useState(false), 2);
  [tmp10, c7] = first(noop.useState(undefined), 2);
  const tmp9 = first(noop.useState(undefined), 2);
  [tmp12, c8] = first(noop.useState(0), 2);
  closure_9 = noop.useRef(0);
  const tmp11 = first(noop.useState(0), 2);
  const conjureNativeMediaUrl = projectId(ref[8]).useConjureNativeMediaUrl({
    projectId,
    attachmentId: id,
    onGone,
    onFallback,
  });
  const src = conjureNativeMediaUrl.src;
  ({ minting, mintAndPlay } = conjureNativeMediaUrl);
  handlePlaybackError = conjureNativeMediaUrl.handlePlaybackError;
  const recordProgress = conjureNativeMediaUrl.recordProgress;
  const consumeResumeTime = conjureNativeMediaUrl.consumeResumeTime;
  const resetPosition = conjureNativeMediaUrl.resetPosition;
  const cancel = conjureNativeMediaUrl.cancel;
  const items1 = [combined, cancel];
  const effect = noop.useEffect(() => {
    function stopOther(arg0) {
      if (arg0 !== combined) {
        ref.current = ref.current + 1;
        cancel();
        closure_1_5(false);
      }
    }
    src.add(stopOther);
    return () => {
      ref.current = ref.current + 1;
      set.delete(stopOther);
    };
  }, items1);
  const items2 = [first, src, mintAndPlay, combined];
  const items3 = [projectId, id];
  const callback = noop.useCallback(
    combined(function* () {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "Icon", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp5;
              closure_0 = tmp2;
              closure_128_0 = undefined;
              const current = ref.current;
              if (first) {
                ref.current = current + 1;
                closure_5(false);
                c3 = 3;
                const obj4 = { value: undefined, done: true };
                return obj4;
              } else {
                const sum = current + 1;
                ref.current = sum;
                closure_128_0 = sum;
                mintAndPlay(combined);
                if (null == src) {
                  c2 = 1;
                  c3 = 1;
                  const obj5 = { value: mintAndPlay(), done: false };
                  return obj5;
                }
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 3;
            return { value: "Icon", done: null };
          }
          closure_129_6(true);
          closure_129_5(true);
          c3 = 3;
          return { value: "Icon", done: null };
        } catch (tmp25) {
          c3 = tmp;
          throw tmp25;
        }
      }
    }),
    items2,
  );
  const items4 = [resetPosition];
  const callback1 = noop.useCallback(() => {
    const result = openConjureNativeImages.openConjureNativeAttachment(projectId, id, { download: true });
  }, items3);
  const callback2 = noop.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.seek(0);
    }
    resetPosition();
    _undefined3(0);
    closure_5(false);
    _undefined(false);
  }, items4);
  const items5 = [handlePlaybackError, combined];
  const items6 = [consumeResumeTime];
  const callback3 = noop.useCallback(
    combined(function* () {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp5 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "Icon", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp2;
              closure_0 = tmp3;
              closure_128_0 = undefined;
              const sum = ref.current + 1;
              ref.current = sum;
              closure_128_0 = sum;
              closure_5(false);
              c2 = 1;
              c3 = 1;
              const obj4 = { value: handlePlaybackError(), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            let tmp7 = value;
            if (value) {
              tmp7 = closure_128_0 === closure_129_9.current;
            }
            if (tmp7) {
              mintAndPlay(closure_129_3);
              closure_129_6(true);
              closure_129_5(true);
            }
            c3 = 3;
            return { value: "Icon", done: null };
          }
        } catch (tmp25) {
          c3 = tmp;
          throw tmp25;
        }
      }
    }),
    items5,
  );
  const items7 = [recordProgress];
  const callback4 = noop.useCallback((duration) => {
    let isFiniteResult = Number.isFinite(duration.duration);
    if (isFiniteResult) {
      isFiniteResult = duration.duration > 0;
    }
    if (isFiniteResult) {
      _undefined2(duration.duration);
    }
    const tmp4 = consumeResumeTime(duration.duration);
    if (null != tmp4) {
      const current = ref.current;
      if (current != null) {
        current.seek(tmp4);
      }
      _undefined3(tmp4);
    }
  }, items6);
  let num = 0;
  const callback5 = noop.useCallback((currentTime) => {
    if (Number.isFinite(currentTime.currentTime)) {
      recordProgress(currentTime.currentTime);
      _undefined3(currentTime.currentTime);
    }
  }, items7);
  if (null != tmp10) {
    num = 0;
    if (tmp10 > 0) {
      const _Math = Math;
      const _Math2 = Math;
      num = Math.min(1, Math.max(0, tmp12 / tmp10));
    }
  }
  let tmp23;
  if (null != tmp10) {
    let bound = tmp10;
    if (tmp8) {
      const _Math3 = Math;
      bound = Math.max(0, tmp10 - tmp12);
    }
    tmp23 = bound;
  }
  const intl = tmp13(tmp14[10]).intl;
  const formatToPlainString = intl.formatToPlainString;
  const tmp26 = id(ref[11]);
  if (minting) {
    let obj2 = { name };
    let formatToPlainStringResult = formatToPlainString(tmp26.g53mTE, obj2);
    let tmp28 = tmp25;
  } else if (first) {
    let obj3 = { name };
    formatToPlainStringResult = formatToPlainString(tmp26.pTdlPp, obj3);
    tmp28 = tmp25;
  } else {
    let obj4 = { name };
    formatToPlainStringResult = formatToPlainString(tmp26["tar/j3"], obj4);
    tmp28 = tmp25;
  }
  let obj5 = { style: tmp.card, children: null };
  const obj6 = { style: tmp.header, children: null };
  let obj = projectId(ref[8]);
  const items8 = [
    c8(c7, {
      style: tmp.name,
      children: c8(projectId(ref[12]).Text, {
        variant: "body-xs/medium",
        color: "text-default",
        lineClamp: 1,
        children: name,
      }),
    }),
  ];
  const obj8 = { style: tmp.headerMeta, children: null };
  const obj9 = { variant: "body-xs/normal", color: "text-muted", tabularNumbers: true, children: null };
  const obj7 = {
    style: tmp.name,
    children: c8(projectId(ref[12]).Text, {
      variant: "body-xs/medium",
      color: "text-default",
      lineClamp: 1,
      children: name,
    }),
  };
  obj9.children = projectId(ref[13]).formatConjureAttachmentSize(attachment.size);
  const items9 = [c8(projectId(ref[12]).Text, obj9)];
  const obj10 = {
    style: tmp.downloadButton,
    onPress: callback1,
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  };
  const intl2 = tmp13(tmp14[10]).intl;
  obj10.accessibilityLabel = intl2.formatToPlainString(tmp28(ref[11])["g5+7Vs"], { name });
  const tmp13Result = projectId(ref[13]);
  obj10.children = c8(projectId(ref[14]).DownloadIcon, { size: "xs", color: tmp28(ref[6]).colors.ICON_MUTED });
  items9[1] = c8(c6, obj10);
  obj8.children = items9;
  items8[1] = closure_9(c7, obj8);
  obj6.children = items8;
  const items10 = [closure_9(c7, obj6), ,];
  const obj12 = { style: tmp.controls, children: null };
  if (first) {
    let PlayIcon = tmp13(tmp14[16]).PauseIcon;
  } else {
    PlayIcon = tmp13(tmp14[17]).PlayIcon;
  }
  const obj11 = { size: "xs", color: tmp28(ref[6]).colors.ICON_MUTED };
  const items11 = [
    c8(projectId(ref[15]).IconButton, {
      variant: "primary",
      size: "sm",
      icon: c8(PlayIcon, { size: "xs" }),
      loading: minting,
      disabled: minting,
      onPress: callback,
      accessibilityLabel: formatToPlainStringResult,
    }),
    ,
  ];
  const obj14 = { style: tmp.waveformWrap, children: null };
  const obj15 = { waveform: memo, height: null, trimStartRatio: 0, trimEndRatio: null };
  const obj13 = {
    variant: "primary",
    size: "sm",
    icon: c8(PlayIcon, { size: "xs" }),
    loading: minting,
    disabled: minting,
    onPress: callback,
    accessibilityLabel: formatToPlainStringResult,
  };
  obj15.height = tmp28(ref[6]).space.PX_24;
  let num3 = 1;
  if (tmp8) {
    num3 = num;
  }
  obj15.trimEndRatio = num3;
  obj14.children = c8(tmp28(ref[18]), obj15);
  items11[1] = c8(c7, obj14);
  const obj16 = { variant: "body-xs/normal", color: "text-muted", tabularNumbers: true, children: null };
  const tmp28Result = tmp28(ref[18]);
  obj16.children = projectId(ref[7]).formatAudioClock(tmp23);
  items11[2] = c8(projectId(ref[12]).Text, obj16);
  obj12.children = items11;
  items10[1] = closure_9(c7, obj12);
  let tmp31Result = null;
  if (null != src) {
    const obj17 = {
      ref,
      source: null,
      paused: null,
      onLoad: null,
      onProgress: null,
      onEnd: null,
      onError: null,
      style: null,
    };
    const obj18 = { uri: src };
    obj17.source = obj18;
    obj17.paused = !first;
    obj17.onLoad = callback4;
    obj17.onProgress = callback5;
    obj17.onEnd = callback2;
    obj17.onError = callback3;
    obj17.style = tmp.hiddenPlayer;
    tmp31Result = tmp31(tmp28(tmp14[19]), obj17);
  }
  items10[2] = tmp31Result;
  obj5.children = items10;
  return closure_9(c7, obj5);
}
