// discord_app/modules/conjure/chat/native/ConjureNativeComposer.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useIsScreenReaderEnabled from "../../../a11y/native/useIsScreenReaderEnabled.native.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import setAccessibilityFocus from "../../../a11y/native/setAccessibilityFocus.android.tsx";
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
let result = (PX_32 - 20) / 2;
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
  clearPromptButton: null,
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
let size = {
  width: nativeDefault.space.PX_24,
  height: 20,
  marginTop: result,
  alignItems: "center",
  justifyContent: "center",
};
obj5.clearPromptButton = size;
obj5.draftCarousel = { marginTop: -fn(11419).IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 };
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
const size1 = { width: PX_32, height: PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm };
obj5.actionButton = size1;
const size2 = {
  width: PX_32,
  height: PX_32,
  marginHorizontal: 0,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
};
obj5.trailingButton = size2;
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
const size3 = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT,
};
obj5.sendIconActive = size3;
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
const result1 = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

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
  let flag2 = projectId.screenFocused;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const onImport = projectId.onImport;
  const onImportHeldFile = projectId.onImportHeldFile;
  const onSendToOtherProjects = projectId.onSendToOtherProjects;
  const onSendFiles = projectId.onSendFiles;
  ({ stackedAccessory, placeholder, initialPrompt } = projectId);
  let flag3 = projectId.clearable;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = projectId.sending;
  if (flag4 === undefined) {
    flag4 = false;
  }
  const focusRequest = projectId.focusRequest;
  const onFocusChange = projectId.onFocusChange;
  canSend = undefined;
  closure_18 = undefined;
  getItemKey = undefined;
  let conjureAgentHiddenMode;
  let str;
  closure_22 = undefined;
  closure_23 = undefined;
  let callback;
  let pill;
  let callback1;
  closure_29 = undefined;
  c30 = undefined;
  let ref;
  let conjureAttachmentDraftList;
  let first1;
  closure_34 = undefined;
  closure_35 = undefined;
  let memo;
  c37 = undefined;
  c38 = undefined;
  let callback2;
  let first2;
  closure_42 = undefined;
  let callback3;
  closure_44 = undefined;
  let current;
  let ref1;
  let conjureStoredAttachments;
  let memo1;
  closure_51 = undefined;
  closure_52 = undefined;
  let start;
  closure_54 = undefined;
  let callback8;
  let callback9;
  let memo3;
  let onOpen;
  let callback10;
  let callback12;
  let callback13;
  closure_62 = undefined;
  c63 = undefined;
  let callback14;
  let callback16;
  let token;
  let callback18;
  c68 = undefined;
  let first3;
  let localId;
  closure_71 = undefined;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !flag4;
  }
  closure_18 = tmp2;
  let tmp3 = canSend;
  if (canSend) {
    let tmp4 = tmp2;
    if (!tmp2) {
      tmp4 = !projectId(onSend[17]).isPendingNativeCreateId(projectId);
      let obj = projectId(onSend[17]);
    }
    tmp3 = tmp4;
  }
  getItemKey = tmp3;
  let intl = projectId;
  let stringResult1 = onSend;
  let tmp8 = !tmp2;
  conjureAgentHiddenMode = tmp8;
  if (null == onSendFiles) {
    conjureAgentHiddenMode = obj2.useConjureAgentHiddenMode(projectId);
  }
  let obj3 = confirmBeforeSend;
  const first = onCancelReply(
    confirmBeforeSend.useState(() => {
      const draft = ConjureComposerDraftStore.getDraft(projectId);
      let tmp2 = draft;
      if ("" === draft) {
        tmp2 = draft;
        if (null != initialPrompt) {
          tmp2 = initialPrompt;
        }
      }
      return conjureComposerPills.decodeConjurePills(tmp2);
    }),
    1,
  )[0];
  const tmp12 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp12[0];
  closure_22 = tmp12[1];
  obj2 = projectId(onSend[18]);
  const conjureLinkPrefetch = intl(stringResult1[20]).useConjureLinkPrefetch(str);
  closure_23 = confirmBeforeSend.useRef(first.pills);
  confirmBeforeSend.useRef(str);
  items = [str];
  const effect = confirmBeforeSend.useEffect(() => {
    closure_24.current = str;
  }, items);
  let items1 = [projectId];
  callback = confirmBeforeSend.useCallback((current) => {
    const obj = ConjureChatActionCreators;
    obj.setComposerDraft(projectId, conjureComposerPills.encodeConjurePills(current, closure_23.current));
    closure_22(current);
  }, items1);
  const tmp16 = canSend();
  pill = tmp16;
  confirmBeforeSend.useRef(false);
  let items2 = [tmp16];
  callback1 = confirmBeforeSend.useCallback((arr, arg1) => {
    if (null != arg1) {
      const obj = ChatInputNativeCommandsDefault;
      const obj2 = conjureComposerPills;
      obj.updateTextBlocks(
        ref.current,
        obj2.conjurePillNodes(arr, closure_23.current, ChatInputParser.convertToNativeStyle(pill.pill)),
        arg1,
      );
    } else {
      closure_27.current = true;
    }
  }, items2);
  const tmp18 = "" !== str.trim();
  closure_29 = tmp18;
  let items3 = [tmp18, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_29);
    }
    return tmpResult;
  }, items3);
  const intlResult = intl(stringResult1[20]);
  [num, tmp21] = onCancelReply(confirmBeforeSend.useState(null), 2);
  c30 = tmp21;
  ref = confirmBeforeSend.useRef(null);
  const tmp23 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp23[0] !== projectId) {
    tmp23[1](projectId);
    tmp21(null);
  }
  const items4 = [projectId, initialPrompt];
  const effect2 = obj3.useEffect(() => {
    let draft = ConjureComposerDraftStore.getDraft(projectId);
    let tmp2 = "" === draft;
    if (tmp2) {
      tmp2 = null != initialPrompt;
    }
    if (tmp2) {
      tmp2 = "" !== initialPrompt;
    }
    if (tmp2) {
      draft = initialPrompt;
    }
    const decodeConjurePillsResult = conjureComposerPills.decodeConjurePills(draft);
    closure_23.current = decodeConjurePillsResult.pills;
    closure_22(decodeConjurePillsResult.text);
    ChatInputNativeCommandsDefault.setText(ref.current, decodeConjurePillsResult.text);
    if (tmp2) {
      ChatInputNativeCommandsDefault.setSelectedRange(ref.current, decodeConjurePillsResult.text.length, 0);
      const tmp9Result = ChatInputNativeCommandsDefault;
    }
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
  const tmp10Result = onCancelReply(obj3.useState([]), 2);
  first1 = tmp10Result[0];
  closure_34 = tmp10Result[1];
  closure_35 = obj3.useRef(first1);
  const items6 = [first1];
  const effect4 = obj3.useEffect(() => {
    closure_35.current = first1;
  }, items6);
  const items7 = [null != onSendFiles, first1, conjureAttachmentDraftList];
  memo = obj3.useMemo(() => {
    if (closure_18) {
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
  [boxFocused, c37] = onCancelReply(obj3.useState(false), 2);
  const tmp10Result4 = onCancelReply(obj3.useState(false), 2);
  [tmp33, c38] = onCancelReply(obj3.useState(null), 2);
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
  obj3.useRef(null);
  const effect6 = obj3.useEffect(
    () => () => {
      current = ref.current;
      let cancelResult;
      if (current != null) {
        cancelResult = current.cancel();
      }
      return cancelResult;
    },
    [],
  );
  const tmp10Result6 = onCancelReply(obj3.useState(null), 2);
  first2 = tmp10Result6[0];
  closure_42 = tmp10Result6[1];
  const items9 = [callback, callback1];
  callback3 = obj3.useCallback((arg0, arg1) => {
    callback(arg0);
    closure_42(arg1);
    ChatInputNativeCommandsDefault.setText(ref.current, arg0);
    ChatInputNativeCommandsDefault.setSelectedRange(ref.current, arg1, 0);
    callback1(arg0);
  }, items9);
  closure_44 = obj3.useRef(first2);
  const items10 = [first2];
  const effect7 = obj3.useEffect(() => {
    closure_44.current = first2;
  }, items10);
  obj3.useRef(null);
  const items11 = [callback3];
  const callback4 = obj3.useCallback(() => {
    ref3.current = null;
    return (arg0) => {
      if (null == ref3.current) {
        if ("" !== arg0) {
          let length = ref2.current;
          if (length == null) {
            length = ref.current.length;
          }
          const obj = { head: null, tail: null };
          current = ref.current;
          obj.head = current.slice(0, length);
          const current1 = ref.current;
          obj.tail = current1.slice(length);
          ref3.current = obj;
        }
      }
      ({ head, tail } = ref3.current);
      result = projectId(onSend[25]).conjureDictationPadding(head, tail);
      let combined = head;
      if ("" !== arg0) {
        const _HermesInternal = HermesInternal;
        combined = "" + head + tmp5 + arg0;
      }
      if ("" === arg0) {
        let sum = head + tail;
      } else {
        const _HermesInternal2 = HermesInternal;
        sum = "" + combined + result.suffix + tail;
      }
      callback3(sum, combined.length);
      const obj2 = projectId(onSend[25]);
    };
  }, items11);
  const tmp10Result5 = onCancelReply(obj3.useState(null), 2);
  let obj4 = { beginInsertion: callback4, projectId, visible: null };
  let tmp42 = !flag;
  if (!flag) {
    tmp42 = flag2;
  }
  obj4.visible = tmp42;
  const conjureDictation = intl(stringResult1[26]).useConjureDictation(obj4);
  current = tmp44;
  ref1 = obj3.useRef(null);
  obj3.useRef(false);
  const items12 = ["idle" !== conjureDictation.phase];
  const effect8 = obj3.useEffect(() => {
    current = ref5.current;
    if (current) {
      current = !current;
    }
    if (current) {
      current = useIsScreenReaderEnabled.getIsScreenReaderEnabled();
    }
    if (current) {
      const obj3 = { ref: ref1 };
      result = setAccessibilityFocus.setAccessibilityFocus(obj3);
    }
    ref5.current = current;
  }, items12);
  const intlResult2 = intl(stringResult1[26]);
  let tmp47 = !flag;
  if (!flag) {
    tmp47 = !tmp44;
  }
  const conjureComposerPrefill = intl(stringResult1[29]).useConjureComposerPrefill(projectId, tmp47, (arg0) => {
    result = conjureComposerPrefill2.conjureComposerPrefilledDraft(ref.current, arg0);
    callback3(result, result.length);
    if (canSend) {
      current = ref3.current;
      if (current != null) {
        current.cancel();
      }
      ref3.current = RunAfterInteractionsUtils.runAfterInteractions(callback2);
      const tmpResult = RunAfterInteractionsUtils;
    }
  });
  const items13 = [callback, str, callback1, "idle" !== conjureDictation.phase];
  const callback5 = obj3.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.height);
  }, []);
  const callback6 = obj3.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (ref2.current) {
      tmp.current = nativeEvent.text !== ref.current;
      ChatInputNativeCommandsDefault.updateTextBlocks(ref.current, [], nativeEvent.editId);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let tmp9 = closure_46;
    if (closure_46) {
      tmp9 = null != ref4.current;
    }
    if (!tmp9) {
      if (nativeEvent.text !== str) {
        callback(nativeEvent.text);
        callback1(nativeEvent.text, nativeEvent.editId);
      }
      let end = null;
      if (nativeEvent.start === nativeEvent.end) {
        end = nativeEvent.end;
      }
      closure_42(end);
    }
  }, items13);
  const intlResult3 = intl(stringResult1[29]);
  conjureStoredAttachments = intl(stringResult1[31]).useConjureStoredAttachments(projectId);
  const items14 = [str, first2, canSend, flag, null != onSendFiles, "idle" !== conjureDictation.phase];
  memo1 = obj3.useMemo(() => {
    result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_18) {
            result = null;
            if (!closure_46) {
              result = conjureMentions.findConjureMentionQuery(str, tmp);
            }
          }
        }
      }
    }
    return result;
  }, items14);
  let text;
  const intlResult4 = intl(stringResult1[31]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp54Result = running(stringResult1[33])(projectId, text);
  closure_51 = tmp54Result;
  const tmp54 = running(stringResult1[33]);
  let str2 = null;
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp53ResultResult = running(stringResult1[33])(projectId, str2, false);
  closure_52 = tmp53ResultResult;
  start = undefined;
  if (memo1 != null) {
    start = memo1.start;
  }
  if (start == null) {
    start = null;
  }
  const items15 = [start, projectId];
  const effect9 = obj3.useEffect(() => {
    if (null != start) {
      conjureStoredAttachments = conjureStoredAttachments2.fetchConjureStoredAttachments(projectId);
    }
  }, items15);
  const items16 = [memo1, tmp54Result, conjureStoredAttachments];
  const memo2 = obj3.useMemo(() => {
    if (null == memo1) {
      items = [];
    } else {
      items = conjureMentions.filterConjureMentionCandidates(closure_51, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items16);
  const items17 = [memo1, callback3, str, callback1, projectId];
  const callback7 = obj3.useCallback((kind) => {
    if (null != memo1) {
      current = closure_23.current;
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
      result = current.set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, memo1.start) + combined1;
      callback3(sum + str.slice(memo1.end), memo1.start + combined1.length);
      let hasItem = "file" === kind.kind;
      if (hasItem) {
        const CONJURE_VIEWABLE_IMAGE_TYPES = projectId(onSend[34]).CONJURE_VIEWABLE_IMAGE_TYPES;
        hasItem = CONJURE_VIEWABLE_IMAGE_TYPES.has(kind.file.content_type);
      }
      if (hasItem) {
        const attachmentUrl = projectId(onSend[35]).getAttachmentUrl(current, kind.file.id);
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
        const obj5 = projectId(onSend[35]);
      }
      const obj2 = projectId(onSend[19]);
    }
  }, items17);
  const tmp53Result = running(stringResult1[33]);
  const items18 = [onImport];
  const stateFromStores = intl(stringResult1[36]).useStateFromStores(items18, () => onImport.useReducedMotion);
  const bound = Math.min(120, Math.max(tmp63, num));
  const bound1 = Math.max(tmp63, bound);
  const tmp66 = closure_18();
  closure_54 = tmp66;
  const items19 = [projectId, null != onSendFiles, first1.length];
  callback8 = obj3.useCallback((arr) => {
    if (0 !== arr.length) {
      if (closure_18) {
        let length = first1.length;
      } else {
        length = projectId(onSend[24]).getConjureAttachmentDrafts(substr, "chat").length;
        let obj = projectId(onSend[24]);
      }
      const diff = projectId(onSend[34]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[12]).intl;
        let obj2 = { count: projectId(onSend[34]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        _undefined3(intl.formatToPlainString(running(onSend[13]).Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_18) {
        closure_34((arg0) => {
          items = [
            ...arg0,
            ...substr.map((file) => {
              const obj = { localId: null, file, errorText: null };
              closure_21 = tmp + 1;
              obj.localId = +closure_21;
              result = undefined;
              if (null != file.size) {
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  result = substr(dependencyMap[24]).conjureAttachmentTooLargeText(file.contentType);
                  const tmp3Result = substr(dependencyMap[24]);
                }
                obj2 = substr(dependencyMap[34]);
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
            return projectId(onSend[37]).uploadConjurePickedFile(substr, closure_0);
          };
          obj3 = obj5;
        });
        result = projectId(onSend[24]).addConjureAttachmentDrafts(substr, "chat", mapped);
        let obj3 = projectId(onSend[24]);
      }
    }
  }, items19);
  const items20 = [projectId, null != onSendFiles];
  callback9 = obj3.useCallback((arg0) => {
    closure_0 = arg0;
    if (closure_18) {
      closure_34((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
    } else {
      result = conjureAttachmentDrafts.removeConjureAttachmentDraft(projectId, "chat", arg0);
    }
  }, items20);
  const items21 = [memo];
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
    items21,
  );
  const items22 = [memo3];
  onOpen = obj3.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo3.findIndex((localId) => localId.localId === closure_0);
    if (findIndexResult >= 0) {
      result = openConjureNativeImages.openConjureNativeImageUris(
        memo3.map((previewUrl) => ({ uri: previewUrl.previewUrl, alt: previewUrl.name })),
        findIndexResult,
        { shareable: false, disableDownload: true },
      );
    }
  }, items22);
  const items23 = [callback8];
  callback10 = obj3.useCallback(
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
          return { value: "Icon", done: null };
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
              projectId = callback8;
              c1 = 1;
              dependencyMap = 1;
              const obj5 = {
                value: projectId(11396).pickConjurePhotos(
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
            return { value: "Icon", done: null };
          }
        } catch (tmp10) {
          dependencyMap = tmp;
          throw tmp10;
        }
      }
    }),
    items23,
  );
  const items24 = [callback8, tmp3];
  const callback11 = obj3.useCallback((nativeEvent) => {
    ({ url, type } = nativeEvent.nativeEvent);
    if (closure_19) {
      const obj = { uri: url, name: conjurePickedFiles.pickedName(url, null), contentType: null, size: null };
      if (type == null) {
        type = "application/octet-stream";
      }
      obj.contentType = type;
      items = [obj];
      callback8(items);
    }
  }, items24);
  const items25 = [callback8];
  callback12 = obj3.useCallback(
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
          return { value: "Icon", done: null };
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
              const obj5 = { value: tmp2(onSend[39]).handleDocumentSelection({ pickMultiple: true }), done: false };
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
              closure_129_55(
                closure_128_0.map((uri) => {
                  const obj = {
                    uri: uri.uri,
                    name: closure_1_0(closure_1_2[37]).pickedName(uri.uri, uri.name),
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
            return { value: "Icon", done: null };
          }
        } catch (tmp16) {
          c3 = tmp;
          throw tmp16;
        }
      }
    }),
    items25,
  );
  const items26 = [onSendToOtherProjects, callback];
  callback13 = obj3.useCallback(() => {
    current = ref.current;
    if (onSendToOtherProjects != null) {
      let obj = projectId(onSend[32]);
      tmp(obj.withConjureMentionNames(projectId(onSend[19]).encodeConjurePills(current, closure_23.current)), () => {
        current = ref2.current;
        if (!current) {
          current = ref.current !== current;
        }
        if (!current) {
          const _Map = Map;
          const map = new Map();
          closure_23.current = map;
          callback("");
          ChatInputNativeCommandsDefault.setText(ref.current, "");
        }
      });
      const obj2 = projectId(onSend[19]);
    }
  }, items26);
  const items27 = [callback10, callback12, onImport, onSendToOtherProjects, callback13];
  const memo4 = obj3.useMemo(() => {
    const obj = { label: null, IconComponent: null, action: null };
    const intl = util.intl;
    obj.label = intl.string(_modDef4499["51+9lc"]);
    obj.IconComponent = ImagesIcon.ImagesIcon;
    obj.action = callback10;
    items = [obj];
    const obj2 = { label: null, IconComponent: null, action: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(_modDef4499.hFS71Z);
    obj2.IconComponent = FileUpIcon.FileUpIcon;
    obj2.action = callback12;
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
      obj4.action = callback13;
      const items3 = [obj4];
      items1.push(items3);
    }
    return items1;
  }, items27);
  const intlResult5 = intl(stringResult1[36]);
  const tmp70 = replyingTo;
  let trimmed = str.trim();
  const everyResult = memo.every((status) => "ready" === status.status);
  let tmp79 = "" !== trimmed && !(null != initialPrompt && trimmed === initialPrompt.trim());
  if (!tmp79) {
    if (!tmp2) {
      tmp8 = memo.length > 0;
    }
    tmp79 = tmp8;
  }
  closure_62 = tmp79;
  let tmp80 = canSend;
  if (canSend) {
    tmp80 = tmp79;
  }
  if (tmp80) {
    tmp80 = everyResult;
  }
  c63 = tmp80;
  const items28 = [callback];
  callback14 = obj3.useCallback(() => {
    closure_23.current = new Map();
    callback("");
    const map = new Map();
    ChatInputNativeCommandsDefault.setText(ref.current, "");
    _undefined3(null);
  }, items28);
  const items29 = [flag4, callback14, callback2];
  const items30 = [callback2, callback, callback14, projectId, initialPrompt];
  const callback15 = obj3.useCallback(() => {
    if (!flag4) {
      callback14();
      callback2();
    }
  }, items29);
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
        closure_1_34([]);
        callback14();
      },
      restore(current, arr) {
        flag = arg2;
        if (arg2 === undefined) {
          flag = false;
        }
        let obj = projectId(onSend[19]);
        const trimmed = projectId(onSend[19]).encodeConjurePills(ref2.current, ref.current).trim();
        const tmp6 = null != initialPrompt && trimmed === initialPrompt.trim();
        let tmp7 = "" !== trimmed && !tmp6;
        if (tmp7) {
          tmp7 = trimmed !== current.trim();
        }
        if (flag) {
          if (tmp17) {
            projectId(onSend[21]).setComposerDraft(closure_1_0, "");
            const tmpResult = projectId(onSend[21]);
          }
          tmp17 = "" === trimmed || tmp6;
        }
        str = projectId(onSend[19]).encodeConjurePills(ref2.current, ref.current);
        ref.current = new Map();
        ref2.current = current;
        callback(current);
        const map = new Map();
        running(onSend[22]).setText(ref3.current, current);
        _undefined3(null);
        if (null != arr) {
          const mapped = arr.map((file) => {
            const obj = { localId: null, file, errorText: null };
            closure_21 = tmp + 1;
            obj.localId = +closure_21;
            result = undefined;
            if (null != file.size) {
              if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                result = closure_1_0(dependencyMap[24]).conjureAttachmentTooLargeText(file.contentType);
                const tmp3Result = closure_1_0(dependencyMap[24]);
              }
              obj2 = closure_1_0(dependencyMap[34]);
            }
            obj.errorText = result;
            return obj;
          });
          ref4.current = mapped;
          closure_1_34(mapped);
        }
        let obj2 = running(onSend[22]);
      },
      replaceText(arg0) {
        ref.current = new Map();
        callback(arg0);
        const map = new Map();
        running(onSend[22]).setText(ref3.current, arg0);
        callback2();
      },
    }),
    items30,
  );
  const items31 = [
    onSend,
    replyingTo,
    onCancelReply,
    confirmBeforeSend,
    onSendFiles,
    first1,
    projectId,
    tmp80,
    str,
    tmp53ResultResult,
    conjureAgentHiddenMode,
    callback14,
  ];
  callback16 = obj3.useCallback(() => {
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
          return { value: "Icon", done: null };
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
                callback14();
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
              closure_1_34([]);
              callback14();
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
    if (c63) {
      let obj = projectId(onSend[32]);
      const conjureTypedMentions = obj.resolveConjureTypedMentions(
        projectId(onSend[19]).encodeConjurePills(str, closure_23.current),
        closure_52,
      );
      result = conjureTypedMentions;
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
  }, items31);
  const tmp78 = null != initialPrompt && trimmed === initialPrompt.trim();
  const items32 = [onImportHeldFile];
  const items33 = [projectId];
  const items34 = [projectId];
  const stateFromStores1 = intl(stringResult1[36]).useStateFromStores(
    items32,
    () => null != ConjureModelSettingsStore.getModelSettings(projectId),
    items33,
  );
  const callback17 = obj3.useCallback(() => {
    const obj2 = {
      content: application_id(ConjureModelSettingsSheetDefault, { projectId }),
      key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items34);
  const intlResult6 = intl(stringResult1[36]);
  token = intl(stringResult1[14]).useToken(tmp53(stringResult1[9]).colors.ICON_OVERLAY_LIGHT);
  const items35 = [flag4, tmp79, running, tmp80];
  const memo5 = obj3.useMemo(() => {
    str = "sending";
    if (!flag4) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_62) {
        if (running) {
          str2 = "stop";
        }
        str3 = str2;
      }
      str = str3;
    }
    items = [{ key: str, sendable }];
    return items;
  }, items35);
  const items36 = [tmp66, token, onInterrupt, callback16];
  callback18 = obj3.useCallback((key) => {
    if ("sending" === key.key) {
      const obj2 = { style: null, accessibilityState: null, children: null };
      items = [,];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_54);
      obj2.style = items;
      obj2.accessibilityState = { busy: true };
      const obj3 = { size: "small", color: token };
      obj2.children = application_id(timestampProducer, obj3);
      let tmp14 = application_id(React5, obj2);
    } else if ("stop" === key.key) {
      const obj = {
        style: closure_54.trailingButton,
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
      } = closure_54);
      obj7.IconComponent = ArrowLargeUpIcon.ArrowLargeUpIcon;
      const intl2 = util.intl;
      obj7.accessibilityLabel = intl2.string(util.t.geKm7t);
      obj7.onPress = callback16;
      obj7.disabled = !key.sendable;
      tmp14 = application_id(ChatInputActionButtonDefault, obj7);
    }
    return tmp14;
  }, items36);
  const items37 = [callback18];
  const items38 = [onFocusChange];
  const callback19 = obj3.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback18(arg1) };
    return application_id(ChatInputActionButtonTransitionItemDefault, obj, arg0);
  }, items37);
  const items39 = [onFocusChange];
  const callback20 = obj3.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items38);
  let tmp93 = null != tmp33;
  const callback21 = obj3.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items39);
  if (!tmp93) {
    tmp93 = memo.length > 0;
  }
  if (!tmp93) {
    tmp93 = memo2.length > 0;
  }
  let obj6 = { style: null, onPress: callback2, disabled: null, accessible: false, children: null };
  const items40 = [tmp66.input, { height: bound1 }];
  obj6.style = items40;
  let tmp97 = tmp44;
  const intlResult7 = intl(stringResult1[14]);
  let obj5 = {
    items: memo4,
    align: "above",
    enabled: tmp3,
    children(arg0) {
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = {
        ref,
        style: closure_54.actionButton,
        IconComponent: PlusLargeIcon.PlusLargeIcon,
        onPress,
        disabled: !closure_19,
        accessibilityLabel: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
      };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(_modDef4499.hFS71Z);
      let tmp4;
      if (closure_19) {
        tmp4 = accessibilityActions;
      }
      obj.accessibilityActions = tmp4;
      let tmp5;
      if (closure_19) {
        tmp5 = onAccessibilityAction;
      }
      obj.onAccessibilityAction = tmp5;
      return application_id(ChatInputActionButtonDefault, obj);
    },
  };
  if ("idle" === conjureDictation.phase) {
    tmp97 = bound >= bound1;
  }
  obj6.disabled = tmp97;
  let obj7 = { style: { height: bound }, children: null };
  const obj8 = {
    ref,
    editable: null,
    shouldShowCursor: null,
    maxHeight: 120,
    verticalInset: null,
    placeholder: null,
    accessibilityLabel: null,
    onBeginFocus: null,
    onEndBlur: null,
    onChangeContentSize: null,
    onSelectionOrTextChange: null,
    onPasteImage: null,
  };
  let tmp100 = canSend;
  const tmp95 = onSendFiles(intl(stringResult1[50]).ContextMenu, {
    items: memo4,
    align: "above",
    enabled: tmp3,
    children(arg0) {
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = {
        ref,
        style: closure_54.actionButton,
        IconComponent: PlusLargeIcon.PlusLargeIcon,
        onPress,
        disabled: !closure_19,
        accessibilityLabel: null,
        accessibilityActions: null,
        onAccessibilityAction: null,
      };
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(_modDef4499.hFS71Z);
      let tmp4;
      if (closure_19) {
        tmp4 = accessibilityActions;
      }
      obj.accessibilityActions = tmp4;
      let tmp5;
      if (closure_19) {
        tmp5 = onAccessibilityAction;
      }
      obj.onAccessibilityAction = tmp5;
      return application_id(ChatInputActionButtonDefault, obj);
    },
  });
  if (canSend) {
    tmp100 = !tmp44;
  }
  obj8.editable = tmp100;
  obj8.shouldShowCursor = !flag4;
  obj8.verticalInset = onFocusChange;
  if (placeholder != null) {
    obj8.placeholder = placeholder;
    let intl3 = intl(stringResult1[12]).intl;
    obj8.accessibilityLabel = intl3.string(tmp53(stringResult1[13]).ldNl9x);
    obj8.onBeginFocus = callback20;
    obj8.onEndBlur = callback21;
    obj8.onChangeContentSize = callback5;
    obj8.onSelectionOrTextChange = callback6;
    obj8.onPasteImage = callback11;
    obj7.children = tmp94(tmp53Result5, obj8);
    obj6.children = tmp94(tmp98, obj7);
    let tmp94Result12 = null;
    if (conjureDictation.enabled) {
      tmp94Result12 = null;
      if (!tmp2) {
        const obj9 = {
          ref: ref1,
          style: tmp66.actionButton,
          IconComponent: intl(stringResult1[53]).MicrophoneIcon,
          onPress: conjureDictation.start,
          disabled: !tmp3,
          accessibilityLabel: null,
        };
        let intl4 = intl(stringResult1[12]).intl;
        obj9.accessibilityLabel = intl4.string(tmp53(stringResult1[13]).tnTX4N);
        tmp94Result12 = tmp94(tmp53(stringResult1[46]), obj9);
        const tmp53Result6 = tmp53(stringResult1[46]);
      }
    }
    let tmp94Result13 = null;
    if (undefined === stackedAccessory) {
      tmp94Result13 = null;
      if (stateFromStores1) {
        const obj10 = {
          style: tmp66.actionButton,
          IconComponent: intl(stringResult1[54]).FiltersHorizontalIcon,
          onPress: callback17,
          disabled: !canSend,
          accessibilityLabel: null,
        };
        const intl5 = intl(stringResult1[12]).intl;
        obj10.accessibilityLabel = intl5.string(tmp53(stringResult1[13])["3E7Yc0"]);
        tmp94Result13 = tmp94(tmp53(stringResult1[46]), obj10);
        const tmp53Result7 = tmp53(stringResult1[46]);
      }
    }
    const obj11 = { style: tmp66.trailingSlot, children: null };
    if (stateFromStores) {
      let callback18Result = callback18(memo5[0]);
    } else {
      const obj12 = { items: memo5, renderItem: callback19, getItemKey };
      callback18Result = tmp94(intl(stringResult1[55]).TransitionGroup, obj12);
    }
    obj11.children = callback18Result;
    const tmp94Result = tmp94(tmp96, obj6);
    const tmp94Result14 = tmp94(tmp98, obj11);
    let role;
    if (replyingTo != null) {
      role = replyingTo.role;
    }
    let userId;
    if ("user" === role) {
      userId = replyingTo.userId;
    }
    const messageAuthorUser = intl(stringResult1[56]).useMessageAuthorUser(userId);
    const intlResult8 = intl(stringResult1[56]);
    let name = intl(stringResult1[57]).useName(messageAuthorUser);
    let role1;
    if (replyingTo != null) {
      role1 = replyingTo.role;
    }
    if ("assistant" === role1) {
      const intl7 = intl(stringResult1[12]).intl;
      let stringResult = intl7.string(tmp53(stringResult1[13]).uk6jhJ);
    } else {
      stringResult = name;
      if (name == null) {
        const intl6 = intl(stringResult1[12]).intl;
        stringResult = intl6.string(intl(stringResult1[12]).t.KD6OJJ);
      }
    }
    c68 = stringResult;
    const items41 = [replyingTo];
    const memo6 = obj3.useMemo(() => {
      result = null;
      if (null != replyingTo) {
        result = ConjureDesignFeedback.parseConjureDesignRemark(tmp.content);
      }
      return result;
    }, items41);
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
      if (!flag4) {
        first3 = null;
        if (tmp2) {
          first3 = null;
          if (null != onImportHeldFile) {
            first3 = null;
            if (1 === first1.length) {
              first3 = null;
              if (intlResult10.isConjureArchiveFileName(first1[0].file.name)) {
                if (null == first1[0].file.size) {
                  first3 = first1[0];
                } else {
                  first3 = null;
                }
              }
              intlResult10 = intl(stringResult1[59]);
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
      const items42 = [localId];
      const effect10 = obj3.useEffect(() => {
        if (null != localId) {
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          const intl = util.intl;
          AccessibilityAnnouncer.announce(intl.string(_modDef4499["9+Mpie"]), "polite");
        }
      }, items42);
      const items43 = [onImportHeldFile, callback9, first3];
      closure_71 = obj3.useCallback(
        tmp70(function* () {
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
              return { value: "Icon", done: null };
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
                    closure_129_56(localId);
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
        items43,
      );
      const items44 = [tmp66.container];
      let containerFlushTop = tmp108;
      if (tmp108) {
        containerFlushTop = !tmp93;
      }
      if (containerFlushTop) {
        containerFlushTop = tmp66.containerFlushTop;
      }
      const obj13 = { style: null, children: null };
      items44[1] = containerFlushTop;
      obj13.style = items44;
      const obj14 = { projectId, suggestions: memo2, onSelect: callback7 };
      const items45 = [tmp94(tmp53(stringResult1[61]), obj14), , , , ,];
      let tmp94Result15 = null;
      if (null != tmp33) {
        const obj15 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp33 };
        tmp94Result15 = tmp94(intl(stringResult1[62]).Text, obj15);
      }
      items45[1] = tmp94Result15;
      items45[2] = memo.map((errorText) => {
        let tmp = null;
        if (null != errorText.errorText) {
          const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: null };
          const intl = projectId(onSend[12]).intl;
          ({ name: obj2.name, errorText: obj2.error } = errorText);
          obj.children = intl.formatToPlainString(running(onSend[13]).U2WbGx, { name: null, error: null });
          tmp = onSendFiles(projectId(onSend[62]).Text, obj, errorText.localId);
          const obj3 = { name: null, error: null };
        }
        return tmp;
      });
      let tmp94Result16 = null;
      if (memo.length > 0) {
        const obj16 = {
          visible: true,
          style: tmp66.draftCarousel,
          children: memo.map((draft) =>
            application_id(ConjureNativeDraftTile, { draft, onOpen, onRemove: callback9 }, draft.localId),
          ),
        };
        tmp94Result16 = tmp94(intl(stringResult1[15]).ImageCarouselRow, obj16);
      }
      items45[3] = tmp94Result16;
      let tmp126Result = null;
      if (null != first3) {
        const obj17 = { style: tmp66.archiveHint, children: null };
        const obj18 = {
          variant: "body-sm/medium",
          color: "text-default",
          style: tmp66.archiveHintText,
          children: null,
        };
        const intl8 = intl(stringResult1[12]).intl;
        obj18.children = intl8.string(tmp53(stringResult1[13])["9+Mpie"]);
        const items46 = [tmp94(intl(stringResult1[62]).Text, obj18)];
        const obj19 = { size: "sm", variant: "secondary", text: null, onPress: null };
        const intl9 = intl(stringResult1[12]).intl;
        obj19.text = intl9.string(tmp53(stringResult1[13])["p/k5i7"]);
        obj19.onPress = function onPress() {
          closure_71();
        };
        items46[1] = tmp94(intl(stringResult1[63]).Button, obj19);
        obj17.children = items46;
        tmp126Result = tmp126(tmp98, obj17);
      }
      items45[4] = tmp126Result;
      let boxShadow;
      if (tmp108) {
        boxShadow = tmp66.boxShadow;
      }
      const obj20 = { style: boxShadow, children: null };
      const items47 = [tmp66.box, ,];
      if (boxFocused) {
        boxFocused = tmp66.boxFocused;
      }
      items47[1] = boxFocused;
      let boxSending = flag4;
      if (flag4) {
        boxSending = tmp66.boxSending;
      }
      const obj21 = { style: null, children: null };
      items47[2] = boxSending;
      obj21.style = items47;
      let tmp94Result17 = null;
      if (queued.length > 0) {
        const obj22 = { projectId, queued };
        tmp94Result17 = tmp94(tmp53(stringResult1[64]), obj22);
      }
      const items48 = [tmp94Result17, , ,];
      let tmp126Result3 = null;
      if (null != replyingTo) {
        tmp126Result3 = null;
        if (null != onCancelReply) {
          const obj23 = { style: tmp66.replyBar, children: null };
          const obj24 = {
            style: tmp66.replyTarget,
            onPress: onJumpToReplying,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl10 = intl(stringResult1[12]).intl;
          const obj25 = { username: stringResult };
          obj24.accessibilityLabel = intl10.formatToPlainString(intl(stringResult1[12]).t.EpJL4E, obj25);
          const obj26 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: null };
          const intl11 = intl(stringResult1[12]).intl;
          const obj27 = {
            userHook(arg0, arg1) {
              str = "text-default";
              if ("assistant" === replyingTo.role) {
                str = "text-brand";
              }
              return application_id(Text_Text.Text, { variant: "body-sm/semibold", color: str, children }, arg1);
            },
          };
          obj26.children = intl11.format(intl(stringResult1[12]).t["8E4GxS"], obj27);
          const items49 = [tmp94(intl(stringResult1[62]).Text, obj26)];
          // // eliminated: always false
          items49[1] = null;
          obj24.children = items49;
          const items50 = [tmp126(tmp96, obj24)];
          const obj28 = {
            hitSlop: 8,
            onPress: onCancelReply,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl12 = intl(stringResult1[12]).intl;
          obj28.accessibilityLabel = intl12.string(intl(stringResult1[12]).t.jSnJGT);
          const obj29 = { size: "xs", color: tmp53(stringResult1[9]).colors.ICON_MUTED };
          obj28.children = tmp94(intl(stringResult1[65]).CircleXIcon, obj29);
          items50[1] = tmp94(tmp96, obj28);
          obj23.children = items50;
          tmp126Result3 = tmp126(tmp98, obj23);
        }
      }
      items48[1] = tmp126Result3;
      let tmp94Result18 = null;
      if (!tmp2) {
        const obj30 = { projectId, disabled: !canSend };
        tmp94Result18 = tmp94(tmp53(stringResult1[66]), obj30);
      }
      items48[2] = tmp94Result18;
      const obj31 = { style: tmp66.boxContents, children: null };
      const obj32 = { style: tmp66.inputRow, children: null };
      let tmp94Result19 = null;
      if (conjureAgentHiddenMode) {
        const obj33 = {
          style: tmp66.prefixPill,
          hitSlop: 4,
          onPress: callback17,
          accessibilityRole: "button",
          accessibilityLabel: null,
          testID: "conjure-collaborator-chat-pill",
          children: null,
        };
        const intl13 = intl(stringResult1[12]).intl;
        obj33.accessibilityLabel = intl13.string(tmp53(stringResult1[13])["Qcs+fU"]);
        const obj34 = {
          variant: "body-sm/semibold",
          color: "text-brand",
          children: intl(stringResult1[18]).CONJURE_AGENT_HIDDEN_PREFIX,
        };
        obj33.children = tmp94(intl(stringResult1[62]).Text, obj34);
        tmp94Result19 = tmp94(tmp96, obj33);
      }
      const items51 = [tmp94Result19, tmp94Result];
      let tmp94Result20 = null;
      if (flag3) {
        tmp94Result20 = null;
        if ("" !== str) {
          tmp94Result20 = null;
          if (!flag4) {
            const obj35 = {
              style: tmp66.clearPromptButton,
              hitSlop: 12,
              onPress: callback15,
              accessibilityRole: "button",
              accessibilityLabel: null,
              children: null,
            };
            const intl14 = intl(stringResult1[12]).intl;
            obj35.accessibilityLabel = intl14.string(tmp53(stringResult1[13]).Q75DyS);
            const obj36 = { size: "xs", color: tmp53(stringResult1[9]).colors.ICON_MUTED };
            obj35.children = tmp94(intl(stringResult1[65]).CircleXIcon, obj36);
            tmp94Result20 = tmp94(tmp96, obj35);
          }
        }
      }
      items51[2] = tmp94Result20;
      obj32.children = items51;
      const items52 = [initialPrompt(tmp98, obj32)];
      const obj37 = { style: tmp66.actionsRow, children: null };
      if (flag4) {
        const obj38 = { style: tmp66.sendingStatus, accessibilityLiveRegion: "polite", children: null };
        const items53 = [tmp94(intl(stringResult1[67]).AILoader, { size: 10, color: "text-subtle" })];
        if (stateFromStores) {
          const obj39 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          intl = intl(stringResult1[12]).intl;
          stringResult1 = intl.string(tmp53(stringResult1[13]).L9EDub);
          obj39.children = stringResult1;
          let tmp94Result21 = tmp94(intl(stringResult1[62]).Text, obj39);
        } else {
          const obj40 = { text: null, variant: "body-xs/medium", color: "text-subtle", duration: null };
          const intl15 = intl(stringResult1[12]).intl;
          obj40.text = intl15.string(tmp53(stringResult1[13]).L9EDub);
          obj40.duration = intl(stringResult1[69]).INDICATOR_PASS_MS;
          tmp94Result21 = tmp94(intl(stringResult1[68]).AIShimmer, obj40);
        }
        items53[1] = tmp94Result21;
        obj38.children = items53;
        tmp126(tmp98, obj38);
      } else {
        if (tmp44) {
          const obj41 = { dictation: conjureDictation };
          let tmp94Result22 = tmp94(tmp53(stringResult1[70]), obj41);
        } else {
          const obj42 = { children: null };
          const items54 = [tmp95, , ,];
          const obj43 = { style: tmp66.actionsAccessory, children: stackedAccessory };
          items54[1] = tmp94(tmp98, obj43);
          items54[2] = tmp94Result12;
          items54[3] = tmp94Result13;
          obj42.children = items54;
          tmp94Result22 = tmp126(flag4, obj42);
        }
        const items55 = [tmp94Result22];
        let tmp141 = null;
        if (!tmp44) {
          tmp141 = tmp94Result14;
        }
        items55[1] = tmp141;
        obj37.children = items55;
        items52[1] = tmp126(tmp98, obj37);
        obj31.children = items52;
        items48[3] = tmp126(tmp98, obj31);
        obj21.children = items48;
        obj20.children = tmp126(tmp98, obj21);
        items45[5] = tmp94(tmp98, obj20);
        obj13.children = items45;
        return tmp126(tmp98, obj13);
      }
    } else if ("" !== str5) {
      let str9 = intl(stringResult1[32]).withConjureMentionNames(str5);
      const intlResult11 = intl(stringResult1[32]);
    } else {
      str9 = replyingTo.previewFallback;
      if (str9 == null) {
        str9 = "";
      }
    }
    const intlResult9 = intl(stringResult1[57]);
  } else {
    let intl2 = intl(stringResult1[12]).intl;
    const tmp53Result8 = tmp53(stringResult1[13]);
    if (aiPaused) {
      let zZ9NgM = tmp53Result8.Z0hyNL;
    } else if (canSend) {
      if (conjureAgentHiddenMode) {
        let prop = tmp53Result8["0/ll2Z"];
      } else {
        prop = running ? tmp53Result8["0BJa/0"] : tmp53Result8.TEeU7z;
      }
    } else {
      zZ9NgM = tmp53Result8.zZ9NgM;
    }
    intl2.string(zZ9NgM);
  }
}
