// discord_app/modules/conjure/chat/native/ConjureNativeComposer.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils2 from "../../../../utils/PlatformUtils.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import RunAfterInteractionsUtils from "../../../../utils/native/RunAfterInteractionsUtils.tsx";
import WarningIcon from "../../../../design/components/Icon/native/redesign/generated/WarningIcon.tsx";
import PlusLargeIcon from "../../../../design/components/Icon/native/redesign/generated/PlusLargeIcon.tsx";
import conjureStoredAttachments2 from "../conjureStoredAttachments.tsx";
import openConjureNativeImages from "openConjureNativeImages.tsx";
import conjureComposerPrefill2 from "../conjureComposerPrefill.tsx";
import ConjureModelSettingsSheet from "../../model_settings/native/ConjureModelSettingsSheet.tsx";
import ConjureChatActionCreators from "../ConjureChatActionCreators.tsx";
import conjurePickedFiles from "conjurePickedFiles.tsx";
import conjureAttachmentDrafts from "../conjureAttachmentDrafts.tsx";
import ImageCarousel from "../../../../components_native/chat/ImageCarousel.tsx";
import conjureComposerPills from "conjureComposerPills.tsx";
import conjureMentions from "../conjureMentions.tsx";
import ChatInputParser from "../../../chat_input/native/ChatInputParser.tsx";
import ChatInputNativeCommandsDefault from "../../../chat_input/native/ChatInputNativeCommands.tsx";
import ImagesIcon from "../../../../design/components/Icon/native/redesign/generated/ImagesIcon.tsx";
import FileUpIcon from "../../../../design/components/Icon/native/redesign/generated/FileUpIcon.tsx";
import BrowserPlusIcon from "../../../../design/components/Icon/native/redesign/generated/BrowserPlusIcon.tsx";
import ChatArrowRightIcon from "../../../../design/components/Icon/native/redesign/generated/ChatArrowRightIcon.tsx";
import ChatInputActionButtonDefault from "../../../chat_input/native/action_buttons/ChatInputActionButton.tsx";
import StopIcon from "../../../../design/components/Icon/native/redesign/generated/StopIcon.tsx";
import ArrowLargeUpIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowLargeUpIcon.tsx";
import ChatInputActionButtonTransitionItemDefault from "../../../chat_input/native/action_buttons/ChatInputActionButtonTransitionItem.tsx";
import ConjureDesignFeedback from "../../design_feedback/ConjureDesignFeedback.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import ConjureModelSettingsStore from "../../model_settings/ConjureModelSettingsStore.tsx";
import ConjureComposerDraftStore from "../ConjureComposerDraftStore.tsx";

const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;

require = fn;
function trailingItemKey(key) {
  return key.key;
}
function ConjureNativeDraftTile(draft) {
  draft = draft.draft;
  const onOpen = draft.onOpen;
  const onRemove = draft.onRemove;
  const tmp = closure_18();
  const contentType = draft.contentType;
  const token = useToken.useToken(nativeDefault.colors.TEXT_OVERLAY_LIGHT);
  const startsWithResult = contentType.startsWith("image/");
  let tmp7 = startsWithResult;
  if (startsWithResult) {
    tmp7 = null != draft.previewUrl;
  }
  if (tmp7) {
    tmp7 = "" !== draft.previewUrl;
  }
  items = [onOpen, draft.localId];
  const items1 = [onRemove, draft.localId];
  const callback = noop.useCallback(() => onOpen(draft.localId), items);
  const callback1 = noop.useCallback(() => onRemove(draft.localId), items1);
  const obj2 = {
    itemKey: String(draft.localId),
    uri: null,
    fileName: null,
    isImage: null,
    isVideo: null,
    accessibilityLabel: null,
    accessibilityHint: null,
    removeAccessibilityLabel: null,
    onPress: null,
    onRemove: null,
    children: null,
  };
  let str2 = draft.previewUrl;
  if (str2 == null) {
    str2 = "";
  }
  obj2.uri = str2;
  obj2.fileName = draft.name;
  obj2.isImage = startsWithResult;
  const contentType2 = draft.contentType;
  obj2.isVideo = contentType2.startsWith("video/");
  if ("uploading" === draft.status) {
    const intl3 = util.intl;
    const obj3 = { name: draft.name };
    let formatToPlainStringResult = intl3.formatToPlainString(_modDef4499.MWTYwv, obj3);
  } else if (null != draft.errorText) {
    const intl2 = util.intl;
    ({ name: obj4.name, errorText: obj4.error } = draft);
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4499.U2WbGx, { name: null, error: null });
    const obj5 = { name: null, error: null };
  } else {
    const intl = util.intl;
    const obj6 = { name: draft.name };
    formatToPlainStringResult = intl.formatToPlainString(util.t.MJHFt9, obj6);
  }
  obj2.accessibilityLabel = formatToPlainStringResult;
  let formatToPlainStringResult1;
  if (tmp7) {
    const intl4 = util.intl;
    const obj7 = { name: draft.name };
    formatToPlainStringResult1 = intl4.formatToPlainString(_modDef4499.GtNukg, obj7);
  }
  obj2.accessibilityHint = formatToPlainStringResult1;
  const intl5 = util.intl;
  obj2.removeAccessibilityLabel = intl5.formatToPlainString(util.t.FxKgb3, { name: draft.name });
  let tmp14;
  if (tmp7) {
    tmp14 = callback;
  }
  obj2.onPress = tmp14;
  obj2.onRemove = callback1;
  if ("uploading" === draft.status) {
    const obj9 = { style: tmp.draftOverlay, children: null };
    const obj10 = { size: "small", color: token };
    obj9.children = application_id(timestampProducer, obj10);
    let tmp11Result = application_id(React5, obj9);
  } else {
    tmp11Result = null;
    if ("error" === draft.status) {
      const obj11 = { style: tmp.draftOverlay, children: null };
      const obj21 = { size: "sm", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
      obj11.children = application_id(WarningIcon.WarningIcon, obj21);
      tmp11Result = application_id(React5, obj11);
    }
  }
  obj2.children = tmp11Result;
  return application_id(ImageCarousel.ImageCarouselTile, obj2);
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, Pressable: metroImportDefault, StyleSheet, View: closure_8 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = jsxProd);
const PX_32 = nativeDefault.space.PX_32;
let closure_16 = (PX_32 - 20) / 2;
let createStyles = fn(5398);
let obj2 = {
  pill: {
    backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
    color: nativeDefault.colors.MENTION_FOREGROUND,
    borderRadius: nativeDefault.radii.xs,
  },
};
let closure_17 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let obj5 = {
  container: null,
  containerFlushTop: null,
  boxShadow: null,
  box: null,
  boxFocused: null,
  boxSending: null,
  sendingStatus: null,
  replyBar: null,
  replyTarget: null,
  replyPreview: null,
  boxContents: null,
  inputRow: null,
  actionsRow: null,
  actionsAccessory: null,
  input: null,
  prefixPill: null,
  draftCarousel: null,
  archiveHint: null,
  archiveHintText: null,
  draftOverlay: null,
  actionButton: null,
  trailingButton: null,
  trailingSlot: null,
  sendButtonActive: null,
  sendIconActive: null,
  sendingButton: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
  color: nativeDefault.colors.MENTION_FOREGROUND,
  borderRadius: nativeDefault.radii.xs,
};
obj5.container = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_4,
  paddingBottom: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_8,
};
obj5.containerFlushTop = { paddingTop: 0 };
let obj6 = {
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingTop: nativeDefault.space.PX_4,
  paddingBottom: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_8,
};
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj5.boxShadow = {
  borderRadius: nativeDefault.radii.lg,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
let obj7 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj5.box = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  borderRadius: nativeDefault.radii.lg,
  overflow: "hidden",
};
let obj8 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  borderRadius: nativeDefault.radii.lg,
  overflow: "hidden",
};
obj5.boxFocused = { borderColor: nativeDefault.colors.BORDER_SUBTLE };
let obj9 = { borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj5.boxSending = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
let obj10 = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj5.sendingStatus = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_6,
};
let obj11 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_6,
};
obj5.replyBar = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_8,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj12 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_8,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj5.replyTarget = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj5.replyPreview = { flex: 1 };
let obj13 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj5.boxContents = { padding: nativeDefault.space.PX_10, gap: nativeDefault.space.PX_10 };
let obj14 = { padding: nativeDefault.space.PX_10, gap: nativeDefault.space.PX_10 };
obj5.inputRow = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_6 };
let obj15 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_6 };
obj5.actionsRow = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj5.actionsAccessory = { flex: 1, flexDirection: "row", alignItems: "center" };
const PlatformUtils = fn(1383);
let num = 0;
if (!PlatformUtils.isIOS()) {
  num = nativeDefault.space.PX_6;
}
obj5.input = { flex: 1, paddingHorizontal: num };
let obj16 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj5.prefixPill = {
  alignItems: "center",
  justifyContent: "center",
  minWidth: nativeDefault.space.PX_24,
  minHeight: nativeDefault.space.PX_24,
  marginTop: nativeDefault.space.PX_4,
  marginStart: nativeDefault.space.PX_6,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT,
};
obj5.draftCarousel = { marginTop: -fn(11422).IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 };
let obj18 = {
  alignItems: "center",
  justifyContent: "center",
  minWidth: nativeDefault.space.PX_24,
  minHeight: nativeDefault.space.PX_24,
  marginTop: nativeDefault.space.PX_4,
  marginStart: nativeDefault.space.PX_6,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT,
};
obj5.archiveHint = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj5.archiveHintText = { flex: 1 };
let obj20 = {};
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj20.alignItems = "center";
obj20.justifyContent = "center";
obj20.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX;
obj5.draftOverlay = obj20;
let size = { width: PX_32, height: PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm };
obj5.actionButton = size;
const size1 = {
  width: PX_32,
  height: PX_32,
  marginHorizontal: 0,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
};
obj5.trailingButton = size1;
obj5.trailingSlot = { width: PX_32, height: PX_32, alignItems: "center", justifyContent: "center" };
let obj19 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderRadius: nativeDefault.radii.sm,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj5.sendButtonActive = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  borderColor: nativeDefault.colors.BACKGROUND_BRAND,
};
const size2 = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT,
};
obj5.sendIconActive = size2;
let obj21 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  borderColor: nativeDefault.colors.BACKGROUND_BRAND,
};
obj5.sendingButton = {
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  borderColor: nativeDefault.colors.BACKGROUND_BRAND,
};
let closure_18 = createStyles.createStyles(obj5);
let c21 = 1;
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

export default function ConjureNativeComposer(projectId) {
  projectId = projectId.projectId;
  ({ canSend, aiPaused } = projectId);
  if (aiPaused === undefined) {
    aiPaused = false;
  }
  let running = projectId.running;
  let onSend = projectId.onSend;
  let replyingTo = projectId.replyingTo;
  if (replyingTo === undefined) {
    replyingTo = null;
  }
  const onCancelReply = projectId.onCancelReply;
  ({ queued, onJumpToReplying } = projectId);
  if (queued === undefined) {
    queued = [];
  }
  const confirmBeforeSend = projectId.confirmBeforeSend;
  const onInterrupt = projectId.onInterrupt;
  const onDraftHasTextChange = projectId.onDraftHasTextChange;
  let flag = projectId.hidden;
  if (flag === undefined) {
    flag = false;
  }
  const onImport = projectId.onImport;
  const onImportHeldFile = projectId.onImportHeldFile;
  const onSendToOtherProjects = projectId.onSendToOtherProjects;
  const onSendFiles = projectId.onSendFiles;
  ({ stackedAccessory, placeholder, sending } = projectId);
  if (sending === undefined) {
    sending = false;
  }
  const focusRequest = projectId.focusRequest;
  const onFocusChange = projectId.onFocusChange;
  canSend = undefined;
  closure_17 = undefined;
  closure_18 = undefined;
  let conjureAgentHiddenMode;
  let str;
  closure_21 = undefined;
  closure_22 = undefined;
  let callback;
  let pill;
  let callback1;
  closure_27 = undefined;
  c28 = undefined;
  let ref;
  let conjureAttachmentDraftList;
  let first1;
  closure_32 = undefined;
  closure_33 = undefined;
  let memo;
  c35 = undefined;
  c36 = undefined;
  let callback2;
  let first2;
  closure_40 = undefined;
  let conjureStoredAttachments;
  let memo1;
  closure_43 = undefined;
  closure_44 = undefined;
  let start;
  closure_46 = undefined;
  let callback6;
  let callback7;
  let memo3;
  let onOpen;
  let callback8;
  let callback10;
  let callback11;
  closure_54 = undefined;
  c55 = undefined;
  let callback12;
  let callback13;
  let token;
  let callback15;
  c60 = undefined;
  let first3;
  let localId;
  closure_63 = undefined;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  closure_17 = tmp2;
  let tmp3 = canSend;
  if (canSend) {
    let tmp4 = tmp2;
    if (!tmp2) {
      tmp4 = !projectId(onSend[17]).isPendingNativeCreateId(projectId);
      let obj = projectId(onSend[17]);
    }
    tmp3 = tmp4;
  }
  closure_18 = tmp3;
  let intl = projectId;
  let stringResult1 = onSend;
  let tmp8 = !tmp2;
  conjureAgentHiddenMode = tmp8;
  if (null == onSendFiles) {
    conjureAgentHiddenMode = obj2.useConjureAgentHiddenMode(projectId);
  }
  const first = onCancelReply(
    confirmBeforeSend.useState(() =>
      conjureComposerPills.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId)),
    ),
    1,
  )[0];
  const tmp12 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp12[0];
  closure_21 = tmp12[1];
  obj2 = projectId(onSend[18]);
  const conjureLinkPrefetch = intl(stringResult1[20]).useConjureLinkPrefetch(str);
  closure_22 = confirmBeforeSend.useRef(first.pills);
  confirmBeforeSend.useRef(str);
  items = [str];
  const effect = confirmBeforeSend.useEffect(() => {
    closure_23.current = str;
  }, items);
  let items1 = [projectId];
  callback = confirmBeforeSend.useCallback((current) => {
    const obj = ConjureChatActionCreators;
    obj.setComposerDraft(projectId, conjureComposerPills.encodeConjurePills(current, closure_22.current));
    closure_21(current);
  }, items1);
  const tmp16 = closure_17();
  pill = tmp16;
  let items2 = [tmp16];
  callback1 = confirmBeforeSend.useCallback((arr, arg1) => {
    let isIOSResult = null == arg1;
    if (isIOSResult) {
      isIOSResult = PlatformUtils2.isIOS();
    }
    if (!isIOSResult) {
      const obj2 = ChatInputNativeCommandsDefault;
      const obj3 = conjureComposerPills;
      obj2.updateTextBlocks(
        ref.current,
        obj3.conjurePillNodes(arr, closure_22.current, ChatInputParser.convertToNativeStyle(pill.pill)),
        arg1,
      );
    }
  }, items2);
  const tmp18 = "" !== str.trim();
  closure_27 = tmp18;
  let items3 = [tmp18, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_27);
    }
    return tmpResult;
  }, items3);
  const intlResult = intl(stringResult1[20]);
  [num, tmp21] = onCancelReply(confirmBeforeSend.useState(null), 2);
  c28 = tmp21;
  ref = confirmBeforeSend.useRef(null);
  const tmp23 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp23[0] !== projectId) {
    tmp23[1](projectId);
    tmp21(null);
  }
  const items4 = [projectId];
  const effect2 = obj3.useEffect(() => {
    const decodeConjurePillsResult = conjureComposerPills.decodeConjurePills(
      ConjureComposerDraftStore.getDraft(projectId),
    );
    closure_22.current = decodeConjurePillsResult.pills;
    closure_21(decodeConjurePillsResult.text);
    ChatInputNativeCommandsDefault.setText(ref.current, decodeConjurePillsResult.text);
    callback1(decodeConjurePillsResult.text);
  }, items4);
  const items5 = [flag];
  const effect3 = obj3.useEffect(() => {
    if (flag) {
      ChatInputNativeCommandsDefault.blur(ref.current);
    }
  }, items5);
  const tmp20 = onCancelReply(confirmBeforeSend.useState(null), 2);
  conjureAttachmentDraftList = intl(stringResult1[24]).useConjureAttachmentDraftList(projectId, "chat");
  const tmp10Result = onCancelReply(confirmBeforeSend.useState([]), 2);
  first1 = tmp10Result[0];
  closure_32 = tmp10Result[1];
  closure_33 = obj3.useRef(first1);
  const items6 = [first1];
  const effect4 = obj3.useEffect(() => {
    closure_33.current = first1;
  }, items6);
  const items7 = [null != onSendFiles, first1, conjureAttachmentDraftList];
  memo = obj3.useMemo(() => {
    if (closure_17) {
      let mapped = first1.map((localId) => {
        ({ file, errorText } = localId);
        const obj = {
          localId: localId.localId,
          name: file.name,
          contentType: file.contentType,
          status: null,
          errorText: null,
          previewUrl: null,
        };
        str = "ready";
        if (null != errorText) {
          str = "error";
        }
        obj.status = str;
        obj.errorText = errorText;
        obj.previewUrl = file.uri;
        return obj;
      });
    } else {
      mapped = conjureAttachmentDraftList;
    }
    return mapped;
  }, items7);
  const intlResult1 = intl(stringResult1[24]);
  [boxFocused, c35] = onCancelReply(confirmBeforeSend.useState(false), 2);
  const tmp10Result4 = onCancelReply(confirmBeforeSend.useState(false), 2);
  [tmp33, c36] = onCancelReply(confirmBeforeSend.useState(null), 2);
  callback2 = obj3.useCallback(() => {
    ChatInputNativeCommandsDefault.focus(ref.current);
    ChatInputNativeCommandsDefault.openSystemKeyboard(ref.current);
  }, []);
  const items8 = [focusRequest, callback2];
  const effect5 = obj3.useEffect(() => {
    if (null != focusRequest) {
      callback2();
    }
  }, items8);
  confirmBeforeSend.useRef(null);
  const effect6 = obj3.useEffect(
    () => () => {
      const current = ref.current;
      let cancelResult;
      if (current != null) {
        cancelResult = current.cancel();
      }
      return cancelResult;
    },
    [],
  );
  const tmp10Result5 = onCancelReply(confirmBeforeSend.useState(null), 2);
  const conjureComposerPrefill = intl(stringResult1[25]).useConjureComposerPrefill(projectId, !flag, (arg0) => {
    const result = conjureComposerPrefill2.conjureComposerPrefilledDraft(ref.current, arg0);
    callback(result);
    ChatInputNativeCommandsDefault.setText(ref.current, result);
    ChatInputNativeCommandsDefault.setSelectedRange(ref.current, result.length, 0);
    callback1(result);
    if (canSend) {
      const current = ref2.current;
      if (current != null) {
        current.cancel();
      }
      ref2.current = RunAfterInteractionsUtils.runAfterInteractions(callback2);
      const tmpResult = RunAfterInteractionsUtils;
    }
  });
  const callback3 = obj3.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.height);
  }, []);
  const tmp10Result6 = onCancelReply(confirmBeforeSend.useState(null), 2);
  first2 = tmp10Result6[0];
  closure_40 = tmp10Result6[1];
  const items9 = [callback, str, callback1];
  const callback4 = obj3.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    closure_40(end);
  }, items9);
  const intlResult2 = intl(stringResult1[25]);
  conjureStoredAttachments = intl(stringResult1[27]).useConjureStoredAttachments(projectId);
  const items10 = [str, first2, canSend, flag, null != onSendFiles];
  memo1 = obj3.useMemo(() => {
    let result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_17) {
            result = conjureMentions.findConjureMentionQuery(str, tmp);
          }
        }
      }
    }
    return result;
  }, items10);
  let text;
  const intlResult3 = intl(stringResult1[27]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp45Result = running(stringResult1[29])(projectId, text);
  closure_43 = tmp45Result;
  const tmp45 = running(stringResult1[29]);
  let str2 = null;
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp44ResultResult = running(stringResult1[29])(projectId, str2, false);
  closure_44 = tmp44ResultResult;
  start = undefined;
  if (memo1 != null) {
    start = memo1.start;
  }
  if (start == null) {
    start = null;
  }
  const items11 = [start, projectId];
  const effect7 = obj3.useEffect(() => {
    if (null != start) {
      conjureStoredAttachments = conjureStoredAttachments2.fetchConjureStoredAttachments(projectId);
    }
  }, items11);
  const items12 = [memo1, tmp45Result, conjureStoredAttachments];
  const memo2 = obj3.useMemo(() => {
    if (null == memo1) {
      items = [];
    } else {
      items = conjureMentions.filterConjureMentionCandidates(closure_43, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items12);
  const items13 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj3.useCallback((kind) => {
    if (null != memo1) {
      const current = closure_22.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        let combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        let name = projectId(onSend[19]).conjureUserPillLabel(kind.user.id);
        const obj = projectId(onSend[19]);
      } else {
        name = kind.file.name;
      }
      const conjurePillTextResult = projectId(onSend[19]).conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: null };
      let conjureFilePillIconResult = null;
      if ("user" !== kind.kind) {
        conjureFilePillIconResult = projectId(onSend[19]).conjureFilePillIcon();
        const obj4 = projectId(onSend[19]);
      }
      obj3.icon = conjureFilePillIconResult;
      const result = current.set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, memo1.start) + combined1;
      const sum1 = sum + str.slice(memo1.end);
      const sum2 = memo1.start + combined1.length;
      callback(sum1);
      closure_40(sum2);
      const obj2 = projectId(onSend[19]);
      running(onSend[22]).setText(ref.current, sum1);
      const obj5 = running(onSend[22]);
      running(onSend[22]).setSelectedRange(ref.current, sum2, 0);
      callback1(sum1);
      let hasItem = "file" === kind.kind;
      if (hasItem) {
        const CONJURE_VIEWABLE_IMAGE_TYPES = projectId(onSend[30]).CONJURE_VIEWABLE_IMAGE_TYPES;
        hasItem = CONJURE_VIEWABLE_IMAGE_TYPES.has(kind.file.content_type);
      }
      if (hasItem) {
        const attachmentUrl = projectId(onSend[31]).getAttachmentUrl(current, kind.file.id);
        attachmentUrl.then(
          (icon) => {
            value = current.get(conjurePillTextResult);
            if (null != value) {
              value.icon = icon;
              callback1(ref.current);
            }
          },
          () => {},
        );
        const obj7 = projectId(onSend[31]);
      }
      const obj6 = running(onSend[22]);
    }
  }, items13);
  const tmp44Result = running(stringResult1[29]);
  const items14 = [onImport];
  const stateFromStores = intl(stringResult1[32]).useStateFromStores(items14, () => onImport.useReducedMotion);
  const bound = Math.min(120, Math.max(tmp54, num));
  const bound1 = Math.max(tmp54, bound);
  const tmp57 = closure_18();
  closure_46 = tmp57;
  const items15 = [projectId, null != onSendFiles, first1.length];
  callback6 = obj3.useCallback((arr) => {
    if (0 !== arr.length) {
      if (closure_17) {
        let length = first1.length;
      } else {
        length = projectId(onSend[24]).getConjureAttachmentDrafts(substr, "chat").length;
        let obj = projectId(onSend[24]);
      }
      const diff = projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[12]).intl;
        let obj2 = { count: projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        _undefined3(intl.formatToPlainString(running(onSend[13]).Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_17) {
        closure_32((arg0) => {
          items = [
            ...arg0,
            ...substr.map((file) => {
              const obj = { localId: null, file, errorText: null };
              closure_21 = tmp + 1;
              obj.localId = +closure_21;
              let result;
              if (null != file.size) {
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  result = substr(dependencyMap[24]).conjureAttachmentTooLargeText(file.contentType);
                  const tmp3Result = substr(dependencyMap[24]);
                }
                obj2 = substr(dependencyMap[30]);
              }
              obj.errorText = result;
              return obj;
            }),
          ];
          return items;
        });
      } else {
        const mapped = arr.map((name) => {
          closure_0 = name;
          const obj = { name: name.name, contentType: name.contentType, previewUrl: name.uri };
          if (null != name.size) {
            if (!obj2.isConjureAttachmentWithinLimit(name.size, name.contentType)) {
              let obj3 = { draft: null };
              const obj4 = {};
              const merged = Object.assign(obj);
              obj4.status = "error";
              obj4.errorText = substr(onSend[24]).conjureAttachmentTooLargeText(name.contentType);
              obj3.draft = obj4;
              const tmpResult = substr(onSend[24]);
            }
            return obj3;
          }
          const obj5 = { draft: null, upload: null };
          const obj6 = {};
          const merged1 = Object.assign(obj);
          obj6.status = "uploading";
          obj5.draft = obj6;
          obj5.upload = function upload() {
            return projectId(onSend[33]).uploadConjurePickedFile(substr, closure_0);
          };
          obj3 = obj5;
        });
        let result = projectId(onSend[24]).addConjureAttachmentDrafts(substr, "chat", mapped);
        let obj3 = projectId(onSend[24]);
      }
    }
  }, items15);
  const items16 = [projectId, null != onSendFiles];
  callback7 = obj3.useCallback((arg0) => {
    closure_0 = arg0;
    if (closure_17) {
      closure_32((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
    } else {
      const result = conjureAttachmentDrafts.removeConjureAttachmentDraft(projectId, "chat", arg0);
    }
  }, items16);
  const items17 = [memo];
  memo3 = obj3.useMemo(
    () =>
      memo.filter((previewUrl) => {
        let startsWithResult = null != previewUrl.previewUrl;
        if (startsWithResult) {
          startsWithResult = "" !== previewUrl.previewUrl;
        }
        if (startsWithResult) {
          const contentType = previewUrl.contentType;
          startsWithResult = contentType.startsWith("image/");
        }
        return startsWithResult;
      }),
    items17,
  );
  const items18 = [memo3];
  onOpen = obj3.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo3.findIndex((localId) => localId.localId === closure_0);
    if (findIndexResult >= 0) {
      const result = openConjureNativeImages.openConjureNativeImageUris(
        memo3.map((previewUrl) => ({ uri: previewUrl.previewUrl, alt: previewUrl.name })),
        findIndexResult,
        { shareable: false, disableDownload: true },
      );
    }
  }, items18);
  const items19 = [callback6];
  callback8 = obj3.useCallback(
    replyingTo(function* () {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          dependencyMap = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              projectId = callback6;
              c1 = 1;
              dependencyMap = 1;
              const obj5 = {
                value: projectId(11399).pickConjurePhotos(
                  "mixed",
                  projectId(11171).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE,
                ),
                done: false,
              };
              return obj5;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            projectId(value);
            dependencyMap = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp10) {
          dependencyMap = tmp;
          throw tmp10;
        }
      }
    }),
    items19,
  );
  const items20 = [callback6, tmp3];
  const callback9 = obj3.useCallback((nativeEvent) => {
    ({ url, type } = nativeEvent.nativeEvent);
    if (closure_18) {
      const obj = { uri: url, name: conjurePickedFiles.pickedName(url, null), contentType: null, size: null };
      if (type == null) {
        type = "application/octet-stream";
      }
      obj.contentType = type;
      items = [obj];
      callback6(items);
    }
  }, items20);
  const items21 = [callback6];
  callback10 = obj3.useCallback(
    replyingTo(function* () {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === onSend) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_1 = tmp5;
              closure_128_0 = undefined;
              onSend = 1;
              c3 = 1;
              const obj5 = { value: tmp2(onSend[35]).handleDocumentSelection({ pickMultiple: true }), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            if (null != closure_128_0) {
              closure_129_47(
                closure_128_0.map((uri) => {
                  const obj = {
                    uri: uri.uri,
                    name: closure_1_0(closure_1_2[33]).pickedName(uri.uri, uri.name),
                    contentType: null,
                    size: null,
                  };
                  str = uri.type;
                  if (str == null) {
                    str = "application/octet-stream";
                  }
                  obj.contentType = str;
                  let size = uri.size;
                  if (size == null) {
                    size = null;
                  }
                  obj.size = size;
                  return obj;
                }),
              );
            }
            c3 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp16) {
          c3 = tmp;
          throw tmp16;
        }
      }
    }),
    items21,
  );
  const items22 = [onSendToOtherProjects, callback];
  callback11 = obj3.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      let obj = projectId(onSend[28]);
      tmp(obj.withConjureMentionNames(projectId(onSend[19]).encodeConjurePills(current, closure_22.current)), () => {
        if (ref.current === current) {
          const _Map = Map;
          const map = new Map();
          closure_22.current = map;
          callback("");
          ChatInputNativeCommandsDefault.setText(ref.current, "");
        }
      });
      const obj2 = projectId(onSend[19]);
    }
  }, items22);
  const items23 = [callback8, callback10, onImport, onSendToOtherProjects, callback11];
  const memo4 = obj3.useMemo(() => {
    const obj = { label: null, IconComponent: null, action: null };
    const intl = util.intl;
    obj.label = intl.string(_modDef4499["51+9lc"]);
    obj.IconComponent = ImagesIcon.ImagesIcon;
    obj.action = callback8;
    items = [obj];
    const obj2 = { label: null, IconComponent: null, action: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(_modDef4499.hFS71Z);
    obj2.IconComponent = FileUpIcon.FileUpIcon;
    obj2.action = callback10;
    items[1] = obj2;
    const items1 = [items];
    if (null != onImport) {
      const obj3 = { label: null, IconComponent: null, action: null };
      const intl3 = util.intl;
      obj3.label = intl3.string(_modDef4499["p/k5i7"]);
      obj3.IconComponent = BrowserPlusIcon.BrowserPlusIcon;
      obj3.action = tmp4;
      const items2 = [obj3];
      items1.push(items2);
    }
    if (null != onSendToOtherProjects) {
      const obj4 = { label: null, IconComponent: null, action: null };
      const intl4 = util.intl;
      obj4.label = intl4.string(_modDef4499["5HmLrK"]);
      obj4.IconComponent = ChatArrowRightIcon.ChatArrowRightIcon;
      obj4.action = callback11;
      const items3 = [obj4];
      items1.push(items3);
    }
    return items1;
  }, items23);
  const intlResult4 = intl(stringResult1[32]);
  const tmp61 = replyingTo;
  let tmp68 = "" !== str.trim();
  if (!tmp68) {
    if (!tmp2) {
      tmp8 = memo.length > 0;
    }
    tmp68 = tmp8;
  }
  closure_54 = tmp68;
  let tmp69 = canSend;
  if (canSend) {
    tmp69 = tmp68;
  }
  if (tmp69) {
    tmp69 = everyResult;
  }
  c55 = tmp69;
  const items24 = [callback];
  callback12 = obj3.useCallback(() => {
    closure_22.current = new Map();
    callback("");
    const map = new Map();
    ChatInputNativeCommandsDefault.setText(ref.current, "");
    _undefined3(null);
  }, items24);
  const items25 = [callback2, callback, callback12, projectId];
  const imperativeHandle = obj3.useImperativeHandle(
    projectId.ref,
    () => ({
      focus: callback2,
      blur() {
        return running(onSend[22]).blur(ref3.current);
      },
      clear() {
        ref4.current = [];
        ref2.current = "";
        closure_1_32([]);
        callback12();
      },
      restore(current, arr) {
        flag = arg2;
        if (arg2 === undefined) {
          flag = false;
        }
        let obj = projectId(onSend[19]);
        const trimmed = projectId(onSend[19]).encodeConjurePills(ref2.current, ref.current).trim();
        str = projectId(onSend[19]).encodeConjurePills(ref2.current, ref.current);
        if (!flag) {
          const _Map = Map;
          const map = new Map();
          ref.current = map;
          ref2.current = current;
          callback(current);
          running(onSend[22]).setText(ref3.current, current);
          _undefined3(null);
          if (null != arr) {
            const mapped = arr.map((file) => {
              const obj = { localId: null, file, errorText: null };
              closure_21 = tmp + 1;
              obj.localId = +closure_21;
              let result;
              if (null != file.size) {
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  result = closure_1_0(dependencyMap[24]).conjureAttachmentTooLargeText(file.contentType);
                  const tmp3Result = closure_1_0(dependencyMap[24]);
                }
                obj2 = closure_1_0(dependencyMap[30]);
              }
              obj.errorText = result;
              return obj;
            });
            ref4.current = mapped;
            closure_1_32(mapped);
          }
          let obj2 = running(onSend[22]);
        } else if ("" === trimmed) {
          projectId(onSend[21]).setComposerDraft(closure_1_0, "");
          const tmpResult = projectId(onSend[21]);
        }
        const tmp6 = "" !== trimmed && trimmed !== current.trim();
      },
      replaceText(arg0) {
        ref.current = new Map();
        callback(arg0);
        const map = new Map();
        running(onSend[22]).setText(ref3.current, arg0);
        callback2();
      },
    }),
    items25,
  );
  const items26 = [
    onSend,
    replyingTo,
    onCancelReply,
    confirmBeforeSend,
    onSendFiles,
    first1,
    projectId,
    tmp69,
    str,
    tmp44ResultResult,
    conjureAgentHiddenMode,
    callback12,
  ];
  callback13 = obj3.useCallback(() => {
    function commitSend() {
      const self = this;
      const apply = closure_3.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    closure_3 = async function _commitSend() {
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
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
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_0 = tmp2;
              if (null == onSendFiles) {
                result = conjureTypedMentions(commitSend[24]).takeConjureAttachmentRefs(closure_0, "chat");
                let id;
                if (id != null) {
                  id = id.id;
                }
                if (c2 != null) {
                  let tmp19;
                  if (result.length > 0) {
                    tmp19 = result;
                  }
                  tmp17(running, tmp19, id);
                }
                if (null != id) {
                  if (onCancelReply != null) {
                    onCancelReply();
                  }
                }
                callback12();
                c2 = 3;
                const obj3 = conjureTypedMentions(commitSend[24]);
              } else {
                c1 = 1;
                c2 = 1;
                const obj5 = {
                  value: tmp29(
                    conjureTypedMentions,
                    first1.map((file) => file.file),
                  ),
                  done: false,
                };
                return obj5;
              }
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (value) {
              closure_1_32([]);
              callback12();
            }
          }
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp24) {
          c2 = tmp;
          throw tmp24;
        }
      }
    };
    if (c55) {
      let obj = projectId(onSend[28]);
      const conjureTypedMentions = obj.resolveConjureTypedMentions(
        projectId(onSend[19]).encodeConjurePills(str, closure_22.current),
        closure_44,
      );
      let result = conjureTypedMentions;
      if (null == onSendFiles) {
        result = conjureTypedMentions;
        if (conjureAgentHiddenMode) {
          result = projectId(onSend[18]).withConjureAgentHiddenPrefix(conjureTypedMentions);
          const tmpResult = projectId(onSend[18]);
        }
      }
      running = result;
      if (null != confirmBeforeSend) {
        if (!tmpResult2.isConjureAgentHiddenMessage(result)) {
          tmp11(() => {
            commitSend();
          });
        }
        tmpResult2 = projectId(onSend[18]);
      }
      commitSend();
      let obj2 = projectId(onSend[19]);
    }
  }, items26);
  everyResult = memo.every((status) => "ready" === status.status);
  const items27 = [onImportHeldFile];
  const items28 = [projectId];
  const items29 = [projectId];
  const stateFromStores1 = intl(stringResult1[32]).useStateFromStores(
    items27,
    () => null != ConjureModelSettingsStore.getModelSettings(projectId),
    items28,
  );
  const callback14 = obj3.useCallback(() => {
    const obj2 = {
      content: application_id(ConjureModelSettingsSheetDefault, { projectId }),
      key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items29);
  const intlResult5 = intl(stringResult1[32]);
  token = intl(stringResult1[14]).useToken(tmp44(stringResult1[9]).colors.ICON_OVERLAY_LIGHT);
  const items30 = [sending, tmp68, running, tmp69];
  const memo5 = obj3.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_54) {
        if (running) {
          str2 = "stop";
        }
        str3 = str2;
      }
      str = str3;
    }
    items = [{ key: str, sendable }];
    return items;
  }, items30);
  const items31 = [tmp57, token, onInterrupt, callback13];
  callback15 = obj3.useCallback((key) => {
    if ("sending" === key.key) {
      const obj2 = { style: null, accessibilityState: null, children: null };
      items = [,];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_46);
      obj2.style = items;
      obj2.accessibilityState = { busy: true };
      const obj3 = { size: "small", color: token };
      obj2.children = application_id(timestampProducer, obj3);
      let tmp14 = application_id(React5, obj2);
    } else if ("stop" === key.key) {
      const obj = {
        style: closure_46.trailingButton,
        IconComponent: StopIcon.StopIcon,
        onPress: onInterrupt,
        disabled: null == onInterrupt,
        accessibilityLabel: null,
      };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(_modDef4499.wiguT0);
      tmp14 = application_id(ChatInputActionButtonDefault, obj);
    } else {
      const obj7 = {
        active: true,
        style: null,
        activeStyle: null,
        activeIconStyle: null,
        IconComponent: null,
        accessibilityLabel: null,
        onPress: null,
        disabled: null,
      };
      ({
        trailingButton: obj4.style,
        sendButtonActive: obj4.activeStyle,
        sendIconActive: obj4.activeIconStyle,
      } = closure_46);
      obj7.IconComponent = ArrowLargeUpIcon.ArrowLargeUpIcon;
      const intl2 = util.intl;
      obj7.accessibilityLabel = intl2.string(util.t.geKm7t);
      obj7.onPress = callback13;
      obj7.disabled = !key.sendable;
      tmp14 = application_id(ChatInputActionButtonDefault, obj7);
    }
    return tmp14;
  }, items31);
  const items32 = [callback15];
  const items33 = [onFocusChange];
  const callback16 = obj3.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback15(arg1) };
    return application_id(ChatInputActionButtonTransitionItemDefault, obj, arg0);
  }, items32);
  const items34 = [onFocusChange];
  const callback17 = obj3.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items33);
  let tmp81 = null != tmp33;
  const callback18 = obj3.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items34);
  if (!tmp81) {
    tmp81 = memo.length > 0;
  }
  if (!tmp81) {
    tmp81 = memo2.length > 0;
  }
  let obj5 = { style: null, onPress: callback2, disabled: bound >= bound1, accessible: false, children: null };
  const items35 = [tmp57.input, { height: bound1 }];
  obj5.style = items35;
  let obj6 = { style: { height: bound }, children: null };
  const intlResult6 = intl(stringResult1[14]);
  let obj4 = {
    items: memo4,
    align: "above",
    children(arg0) {
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = {
        ref,
        style: closure_46.actionButton,
        IconComponent: PlusLargeIcon.PlusLargeIcon,
        onPress,
        disabled: !closure_18,
        accessibilityLabel: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
      };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(_modDef4499.hFS71Z);
      obj.accessibilityActions = accessibilityActions;
      obj.onAccessibilityAction = onAccessibilityAction;
      return application_id(ChatInputActionButtonDefault, obj);
    },
  };
  let obj7 = {
    ref,
    editable: canSend,
    shouldShowCursor: !sending,
    maxHeight: 120,
    verticalInset: canSend,
    placeholder: null,
    accessibilityLabel: null,
    onBeginFocus: null,
    onEndBlur: null,
    onChangeContentSize: null,
    onSelectionOrTextChange: null,
    onPasteImage: null,
  };
  if (placeholder != null) {
    obj7.placeholder = placeholder;
    let intl3 = intl(stringResult1[12]).intl;
    obj7.accessibilityLabel = intl3.string(tmp44(stringResult1[13]).ldNl9x);
    obj7.onBeginFocus = callback17;
    obj7.onEndBlur = callback18;
    obj7.onChangeContentSize = callback3;
    obj7.onSelectionOrTextChange = callback4;
    obj7.onPasteImage = callback9;
    obj6.children = tmp82(tmp86, obj7);
    obj5.children = tmp82(tmp85, obj6);
    let tmp82Result9 = null;
    if (undefined === stackedAccessory) {
      tmp82Result9 = null;
      if (stateFromStores1) {
        const obj8 = {
          style: tmp57.actionButton,
          IconComponent: intl(stringResult1[49]).FiltersHorizontalIcon,
          onPress: callback14,
          disabled: !canSend,
          accessibilityLabel: null,
        };
        let intl4 = intl(stringResult1[12]).intl;
        obj8.accessibilityLabel = intl4.string(tmp44(stringResult1[13])["3E7Yc0"]);
        tmp82Result9 = tmp82(tmp44(stringResult1[42]), obj8);
        const tmp44Result3 = tmp44(stringResult1[42]);
      }
    }
    const obj9 = { style: tmp57.trailingSlot, children: null };
    if (stateFromStores) {
      let callback15Result = callback15(memo5[0]);
    } else {
      const obj10 = { items: memo5, renderItem: callback16, getItemKey: conjureAgentHiddenMode };
      callback15Result = tmp82(intl(stringResult1[50]).TransitionGroup, obj10);
    }
    obj9.children = callback15Result;
    const tmp82Result = tmp82(tmp84, obj5);
    const tmp82Result10 = tmp82(tmp85, obj9);
    let role;
    if (replyingTo != null) {
      role = replyingTo.role;
    }
    let userId;
    if ("user" === role) {
      userId = replyingTo.userId;
    }
    const messageAuthorUser = intl(stringResult1[51]).useMessageAuthorUser(userId);
    const intlResult7 = intl(stringResult1[51]);
    let name = intl(stringResult1[52]).useName(messageAuthorUser);
    let role1;
    if (replyingTo != null) {
      role1 = replyingTo.role;
    }
    if ("assistant" === role1) {
      const intl6 = intl(stringResult1[12]).intl;
      let stringResult = intl6.string(tmp44(stringResult1[13]).uk6jhJ);
    } else {
      stringResult = name;
      if (name == null) {
        const intl5 = intl(stringResult1[12]).intl;
        stringResult = intl5.string(intl(stringResult1[12]).t.KD6OJJ);
      }
    }
    c60 = stringResult;
    const items36 = [replyingTo];
    const memo6 = obj3.useMemo(() => {
      let result = null;
      if (null != replyingTo) {
        result = ConjureDesignFeedback.parseConjureDesignRemark(tmp.content);
      }
      return result;
    }, items36);
    let str5 = "";
    if (null != replyingTo) {
      let body;
      if (memo6 != null) {
        body = memo6.body;
      }
      if (body == null) {
        body = replyingTo.content;
      }
      str5 = body.replace(/\s+/g, " ").trim();
      const str7 = body.replace(/\s+/g, " ");
    }
    if (null == replyingTo) {
      first3 = null;
      if (!sending) {
        first3 = null;
        if (tmp2) {
          first3 = null;
          if (null != onImportHeldFile) {
            first3 = null;
            if (1 === first1.length) {
              first3 = null;
              if (intlResult9.isConjureArchiveFileName(first1[0].file.name)) {
                if (null == first1[0].file.size) {
                  first3 = first1[0];
                } else {
                  first3 = null;
                }
              }
              intlResult9 = intl(stringResult1[54]);
            }
          }
        }
      }
      localId = undefined;
      if (first3 != null) {
        localId = first3.localId;
      }
      if (localId == null) {
        localId = null;
      }
      const items37 = [localId];
      const effect8 = obj3.useEffect(() => {
        if (null != localId) {
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          const intl = util.intl;
          AccessibilityAnnouncer.announce(intl.string(_modDef4499["9+Mpie"]), "polite");
        }
      }, items37);
      const items38 = [onImportHeldFile, callback7, first3];
      closure_63 = obj3.useCallback(
        tmp61(function* () {
          if (c4 === 2) {
            c4 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp7 === 3) {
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
              c4 = 2;
              if (0 === c3) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_1 = tmp3;
                  closure_0 = tmp5;
                  localId = undefined;
                  if (null != first3) {
                    if (null != onImportHeldFile) {
                      localId = first3.localId;
                      c2 = 1;
                      c3 = 2;
                      c4 = 1;
                      const obj4 = { value: tmp15(first3.file), done: false };
                      return obj4;
                    }
                  }
                }
              } else {
                if (1 === tmp8) {
                  c2 = 0;
                } else if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 !== 2) {
                  if (value) {
                    closure_129_48(localId);
                  }
                  c2 = 0;
                }
                c2 = 0;
                c4 = 3;
                const obj = { value, done: true };
                return obj;
              }
              c4 = 3;
            } catch (tmp16) {
              if (tmp4 === c2) {
                c4 = tmp2;
                throw tmp16;
              } else {
                c3 = tmp;
              }
            }
          }
        }),
        items38,
      );
      const items39 = [tmp57.container];
      let containerFlushTop = tmp91;
      if (tmp91) {
        containerFlushTop = !tmp81;
      }
      if (containerFlushTop) {
        containerFlushTop = tmp57.containerFlushTop;
      }
      const obj11 = { style: null, children: null };
      items39[1] = containerFlushTop;
      obj11.style = items39;
      const obj12 = { projectId, suggestions: memo2, onSelect: callback5 };
      const items40 = [tmp82(tmp44(stringResult1[56]), obj12), , , , ,];
      let tmp82Result11 = null;
      if (null != tmp33) {
        const obj13 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp33 };
        tmp82Result11 = tmp82(intl(stringResult1[57]).Text, obj13);
      }
      items40[1] = tmp82Result11;
      items40[2] = memo.map((errorText) => {
        let tmp = null;
        if (null != errorText.errorText) {
          const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: null };
          const intl = projectId(onSend[12]).intl;
          ({ name: obj2.name, errorText: obj2.error } = errorText);
          obj.children = intl.formatToPlainString(running(onSend[13]).U2WbGx, { name: null, error: null });
          tmp = onSendFiles(projectId(onSend[57]).Text, obj, errorText.localId);
          const obj3 = { name: null, error: null };
        }
        return tmp;
      });
      let tmp82Result12 = null;
      if (memo.length > 0) {
        const obj14 = {
          visible: true,
          style: tmp57.draftCarousel,
          children: memo.map((draft) =>
            application_id(ConjureNativeDraftTile, { draft, onOpen, onRemove: callback7 }, draft.localId),
          ),
        };
        tmp82Result12 = tmp82(intl(stringResult1[15]).ImageCarouselRow, obj14);
      }
      items40[3] = tmp82Result12;
      let tmp110Result = null;
      if (null != first3) {
        const obj15 = { style: tmp57.archiveHint, children: null };
        const obj16 = {
          variant: "body-sm/medium",
          color: "text-default",
          style: tmp57.archiveHintText,
          children: null,
        };
        const intl7 = intl(stringResult1[12]).intl;
        obj16.children = intl7.string(tmp44(stringResult1[13])["9+Mpie"]);
        const items41 = [tmp82(intl(stringResult1[57]).Text, obj16)];
        const obj17 = { size: "sm", variant: "secondary", text: null, onPress: null };
        const intl8 = intl(stringResult1[12]).intl;
        obj17.text = intl8.string(tmp44(stringResult1[13])["p/k5i7"]);
        obj17.onPress = function onPress() {
          closure_63();
        };
        items41[1] = tmp82(intl(stringResult1[58]).Button, obj17);
        obj15.children = items41;
        tmp110Result = tmp110(tmp85, obj15);
      }
      items40[4] = tmp110Result;
      let boxShadow;
      if (tmp91) {
        boxShadow = tmp57.boxShadow;
      }
      const obj18 = { style: boxShadow, children: null };
      const items42 = [tmp57.box, ,];
      if (boxFocused) {
        boxFocused = tmp57.boxFocused;
      }
      items42[1] = boxFocused;
      let boxSending = sending;
      if (sending) {
        boxSending = tmp57.boxSending;
      }
      const obj19 = { style: null, children: null };
      items42[2] = boxSending;
      obj19.style = items42;
      let tmp82Result13 = null;
      if (queued.length > 0) {
        const obj20 = { projectId, queued };
        tmp82Result13 = tmp82(tmp44(stringResult1[59]), obj20);
      }
      const items43 = [tmp82Result13, , ,];
      let tmp110Result3 = null;
      if (null != replyingTo) {
        tmp110Result3 = null;
        if (null != onCancelReply) {
          const obj21 = { style: tmp57.replyBar, children: null };
          const obj22 = {
            style: tmp57.replyTarget,
            onPress: onJumpToReplying,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl9 = intl(stringResult1[12]).intl;
          const obj23 = { username: stringResult };
          obj22.accessibilityLabel = intl9.formatToPlainString(intl(stringResult1[12]).t.EpJL4E, obj23);
          const obj24 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: null };
          const intl10 = intl(stringResult1[12]).intl;
          const obj25 = {
            userHook(arg0, arg1) {
              str = "text-default";
              if ("assistant" === replyingTo.role) {
                str = "text-brand";
              }
              return application_id(Text_Text.Text, { variant: "body-sm/semibold", color: str, children }, arg1);
            },
          };
          obj24.children = intl10.format(intl(stringResult1[12]).t["8E4GxS"], obj25);
          const items44 = [tmp82(intl(stringResult1[57]).Text, obj24)];
          // // eliminated: always false
          items44[1] = null;
          obj22.children = items44;
          const items45 = [tmp110(tmp84, obj22)];
          const obj26 = {
            hitSlop: 8,
            onPress: onCancelReply,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl11 = intl(stringResult1[12]).intl;
          obj26.accessibilityLabel = intl11.string(intl(stringResult1[12]).t.jSnJGT);
          const obj27 = { size: "xs", color: tmp44(stringResult1[9]).colors.ICON_MUTED };
          obj26.children = tmp82(intl(stringResult1[60]).CircleXIcon, obj27);
          items45[1] = tmp82(tmp84, obj26);
          obj21.children = items45;
          tmp110Result3 = tmp110(tmp85, obj21);
        }
      }
      items43[1] = tmp110Result3;
      let tmp82Result14 = null;
      if (!tmp2) {
        const obj28 = { projectId, disabled: !canSend };
        tmp82Result14 = tmp82(tmp44(stringResult1[61]), obj28);
      }
      items43[2] = tmp82Result14;
      const obj29 = { style: tmp57.boxContents, children: null };
      const obj30 = { style: tmp57.inputRow, children: null };
      let tmp82Result15 = null;
      if (conjureAgentHiddenMode) {
        const obj31 = {
          style: tmp57.prefixPill,
          hitSlop: 4,
          onPress: callback14,
          accessibilityRole: "button",
          accessibilityLabel: null,
          testID: "conjure-collaborator-chat-pill",
          children: null,
        };
        const intl12 = intl(stringResult1[12]).intl;
        obj31.accessibilityLabel = intl12.string(tmp44(stringResult1[13])["Qcs+fU"]);
        const obj32 = {
          variant: "body-sm/semibold",
          color: "text-brand",
          children: intl(stringResult1[18]).CONJURE_AGENT_HIDDEN_PREFIX,
        };
        obj31.children = tmp82(intl(stringResult1[57]).Text, obj32);
        tmp82Result15 = tmp82(tmp84, obj31);
      }
      const items46 = [tmp82Result15, tmp82Result];
      obj30.children = items46;
      const items47 = [sending(tmp85, obj30)];
      const obj33 = { style: tmp57.actionsRow, children: null };
      if (sending) {
        const obj34 = { style: tmp57.sendingStatus, accessibilityLiveRegion: "polite", children: null };
        const items48 = [tmp82(intl(stringResult1[62]).AILoader, { size: 10, color: "text-subtle" })];
        if (stateFromStores) {
          const obj35 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          intl = intl(stringResult1[12]).intl;
          stringResult1 = intl.string(tmp44(stringResult1[13]).L9EDub);
          obj35.children = stringResult1;
          let tmp82Result16 = tmp82(intl(stringResult1[57]).Text, obj35);
        } else {
          const obj36 = { text: null, variant: "body-xs/medium", color: "text-subtle", duration: null };
          const intl13 = intl(stringResult1[12]).intl;
          obj36.text = intl13.string(tmp44(stringResult1[13]).L9EDub);
          obj36.duration = intl(stringResult1[64]).INDICATOR_PASS_MS;
          tmp82Result16 = tmp82(intl(stringResult1[63]).AIShimmer, obj36);
        }
        items48[1] = tmp82Result16;
        obj34.children = items48;
        tmp110(tmp85, obj34);
      } else {
        const obj37 = { children: null };
        const items49 = [tmp83, ,];
        const obj38 = { style: tmp57.actionsAccessory, children: stackedAccessory };
        items49[1] = tmp82(tmp85, obj38);
        items49[2] = tmp82Result9;
        obj37.children = items49;
        const items50 = [tmp110(focusRequest, obj37), tmp82Result10];
        obj33.children = items50;
        items47[1] = tmp110(tmp85, obj33);
        obj29.children = items47;
        items43[3] = tmp110(tmp85, obj29);
        obj19.children = items43;
        obj18.children = tmp110(tmp85, obj19);
        items40[5] = tmp82(tmp85, obj18);
        obj11.children = items40;
        return tmp110(tmp85, obj11);
      }
    } else if ("" !== str5) {
      let str9 = intl(stringResult1[28]).withConjureMentionNames(str5);
      const intlResult10 = intl(stringResult1[28]);
    } else {
      str9 = replyingTo.previewFallback;
      if (str9 == null) {
        str9 = "";
      }
    }
    const intlResult8 = intl(stringResult1[52]);
  } else {
    let intl2 = intl(stringResult1[12]).intl;
    const tmp44Result4 = tmp44(stringResult1[13]);
    if (aiPaused) {
      let zZ9NgM = tmp44Result4.Z0hyNL;
    } else if (canSend) {
      if (conjureAgentHiddenMode) {
        let prop = tmp44Result4["0/ll2Z"];
      } else {
        prop = running ? tmp44Result4["0BJa/0"] : tmp44Result4.TEeU7z;
      }
    } else {
      zZ9NgM = tmp44Result4.zZ9NgM;
    }
    intl2.string(zZ9NgM);
  }
}
