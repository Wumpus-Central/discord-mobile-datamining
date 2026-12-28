// discord_app/modules/conjure/chat/native/ConjureNativeComposer.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import RunAfterInteractionsUtils from "../../../../utils/native/RunAfterInteractionsUtils.tsx";
import WarningIcon from "../../../../design/components/Icon/native/redesign/generated/WarningIcon.tsx";
import PlusLargeIcon from "../../../../design/components/Icon/native/redesign/generated/PlusLargeIcon.tsx";
import MusicIcon from "../../../../design/components/Icon/native/redesign/generated/MusicIcon.tsx";
import conjureStoredAttachments2 from "../conjureStoredAttachments.tsx";
import openConjureNativeImages from "openConjureNativeImages.tsx";
import conjureComposerPrefill2 from "../conjureComposerPrefill.tsx";
import ConjureModelSettingsSheet from "../../model_settings/native/ConjureModelSettingsSheet.tsx";
import ImageCarousel from "../../../../components_native/chat/ImageCarousel.tsx";
import ChatArrowRightIcon from "../../../../design/components/Icon/native/redesign/generated/ChatArrowRightIcon.tsx";
import ArrowLargeUpIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowLargeUpIcon.tsx";
import FileUpIcon from "../../../../design/components/Icon/native/redesign/generated/FileUpIcon.tsx";
import ChatInputParser from "../../../chat_input/native/ChatInputParser.tsx";
import ChatInputNativeCommandsDefault from "../../../chat_input/native/ChatInputNativeCommands.tsx";
import ChatInputActionButtonDefault from "../../../chat_input/native/action_buttons/ChatInputActionButton.tsx";
import ChatInputActionButtonTransitionItemDefault from "../../../chat_input/native/action_buttons/ChatInputActionButtonTransitionItem.tsx";
import ImagesIcon from "../../../../design/components/Icon/native/redesign/generated/ImagesIcon.tsx";
import StopIcon from "../../../../design/components/Icon/native/redesign/generated/StopIcon.tsx";
import FiltersHorizontalIcon from "../../../../design/components/Icon/native/redesign/generated/FiltersHorizontalIcon.tsx";
import ConjureDesignFeedback from "../../design_feedback/ConjureDesignFeedback.tsx";
import conjureMentions from "../conjureMentions.tsx";
import conjureAttachmentDrafts from "../conjureAttachmentDrafts.tsx";
import conjurePickedFiles from "conjurePickedFiles.tsx";
import conjureComposerPills from "conjureComposerPills.tsx";
import ConjureChatActionCreators from "../ConjureChatActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import ConjureModelSettingsStore from "../../model_settings/ConjureModelSettingsStore.tsx";
import ConjureComposerDraftStore from "../ConjureComposerDraftStore.tsx";

const require = globalThis.__r;
const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;

require = fn;
function trailingItemKey(key) {
  return key.key;
}
function ConjureNativeDraftTile(draft) {
  draft = draft.draft;
  const onOpen = draft.onOpen;
  const onRemove = draft.onRemove;
  const tmp = closure_16();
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
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const PX_8 = nativeDefault.space.PX_8;
let createStyles = fn(5398);
let obj2 = {
  pill: {
    backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
    color: nativeDefault.colors.MENTION_FOREGROUND,
    borderRadius: nativeDefault.radii.xs,
  },
};
let closure_15 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let obj5 = {
  container: null,
  containerFlushTop: null,
  box: null,
  boxFocused: null,
  replyBar: null,
  replyTarget: null,
  replyPreview: null,
  boxContentsStacked: null,
  actionsRow: null,
  actionsAccessory: null,
  boxContents: null,
  input: null,
  prefixPill: null,
  inputStacked: null,
  draftCarousel: null,
  draftOverlay: null,
  trailingButton: null,
  trailingSlot: null,
  sendButton: null,
  promptSendButton: null,
  sendButtonActive: null,
  sendIconActive: null,
  promptSendIcon: null,
  sendingButton: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
  color: nativeDefault.colors.MENTION_FOREGROUND,
  borderRadius: nativeDefault.radii.xs,
};
obj5.container = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING,
  paddingTop: nativeDefault.space.PX_4,
  paddingBottom: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_8,
};
obj5.containerFlushTop = { paddingTop: 0 };
let obj6 = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING,
  paddingTop: nativeDefault.space.PX_4,
  paddingBottom: nativeDefault.space.PX_8,
  gap: nativeDefault.space.PX_8,
};
obj5.box = {
  backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT,
  borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH,
  borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_DEFAULT,
  borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS,
  overflow: "hidden",
};
let obj7 = {
  backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT,
  borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH,
  borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_DEFAULT,
  borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS,
  overflow: "hidden",
};
obj5.boxFocused = {
  backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_ACTIVE,
  borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE,
};
let obj8 = {
  backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_ACTIVE,
  borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE,
};
obj5.replyBar = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj9 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_12,
  paddingVertical: nativeDefault.space.PX_8,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj5.replyTarget = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj5.replyPreview = { flex: 1 };
let obj10 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj5.boxContentsStacked = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.space.PX_4,
};
let obj11 = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.space.PX_4,
};
obj5.actionsRow = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP,
};
obj5.actionsAccessory = { flex: 1, flexDirection: "row" };
let obj12 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP,
};
obj5.boxContents = {
  flexDirection: "row",
  alignItems: "flex-end",
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP,
};
let obj13 = {
  flexDirection: "row",
  alignItems: "flex-end",
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP,
};
obj5.input = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
let obj14 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
obj5.prefixPill = {
  alignItems: "center",
  justifyContent: "center",
  minWidth: nativeDefault.space.PX_24,
  minHeight: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT,
};
let obj15 = {
  alignItems: "center",
  justifyContent: "center",
  minWidth: nativeDefault.space.PX_24,
  minHeight: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.xs,
  backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT,
};
obj5.inputStacked = { paddingHorizontal: nativeDefault.space.PX_4 };
obj5.draftCarousel = { marginTop: -fn(11914).IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 };
let obj17 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj17.alignItems = "center";
obj17.justifyContent = "center";
obj17.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX;
obj5.draftOverlay = obj17;
let size = {
  width: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH,
  height: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT,
};
obj5.trailingButton = size;
obj5.trailingSlot = { alignItems: "center", justifyContent: "center" };
let obj16 = { paddingHorizontal: nativeDefault.space.PX_4 };
obj5.sendButton = { borderRadius: nativeDefault.radii.round };
const size1 = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj5.promptSendButton = size1;
let obj18 = { borderRadius: nativeDefault.radii.round };
obj5.sendButtonActive = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
let obj19 = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
obj5.sendIconActive = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
const size2 = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT,
};
obj5.promptSendIcon = size2;
let obj20 = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
obj5.sendingButton = {
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND,
};
let closure_16 = createStyles.createStyles(obj5);
let c19 = 1;
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

export default function ConjureNativeComposer(projectId) {
  projectId = projectId.projectId;
  _require = projectId;
  ({ canSend, aiPaused } = projectId);
  if (aiPaused === undefined) {
    aiPaused = false;
  }
  let running = projectId.running;
  const onSend = projectId.onSend;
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
  const onSendToOtherProjects = projectId.onSendToOtherProjects;
  const onSendFiles = projectId.onSendFiles;
  ({ stackedAccessory, placeholder, sending } = projectId);
  if (sending === undefined) {
    sending = false;
  }
  const focusRequest = projectId.focusRequest;
  const onFocusChange = projectId.onFocusChange;
  canSend = undefined;
  closure_15 = undefined;
  let conjureAgentHiddenMode;
  getItemKey = undefined;
  let str;
  closure_19 = undefined;
  closure_20 = undefined;
  let callback;
  let pill;
  let callback1;
  closure_25 = undefined;
  c26 = undefined;
  let ref;
  let conjureAttachmentDraftList;
  let first1;
  closure_30 = undefined;
  let memo;
  c32 = undefined;
  c33 = undefined;
  let callback2;
  let first2;
  closure_37 = undefined;
  let conjureStoredAttachments;
  let memo1;
  closure_40 = undefined;
  closure_41 = undefined;
  let start;
  closure_43 = undefined;
  let callback6;
  let onRemove;
  let memo3;
  let onOpen;
  let callback7;
  let callback9;
  let callback10;
  closure_51 = undefined;
  c52 = undefined;
  let callback11;
  let callback12;
  let stateFromStores1;
  let callback13;
  let token4;
  let callback14;
  c59 = undefined;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  closure_15 = tmp2;
  const tmp4 = onSend;
  let tmp5 = !tmp2;
  conjureAgentHiddenMode = tmp5;
  if (null == onSendFiles) {
    conjureAgentHiddenMode = obj.useConjureAgentHiddenMode(projectId);
  }
  getItemKey = tmp7;
  let num = 1;
  const first = onCancelReply(
    confirmBeforeSend.useState(() =>
      conjureComposerPills.decodeConjurePills(ConjureComposerDraftStore.getDraft(closure_0)),
    ),
    1,
  )[0];
  const tmp10 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp10[0];
  closure_19 = tmp10[1];
  obj = require("conjureAgentHiddenMessages");
  const conjureLinkPrefetch = require("conjureLinkEmbeds").useConjureLinkPrefetch(str);
  closure_20 = confirmBeforeSend.useRef(first.pills);
  confirmBeforeSend.useRef(str);
  items = [str];
  const effect = confirmBeforeSend.useEffect(() => {
    closure_21.current = str;
  }, items);
  let items1 = [projectId];
  callback = confirmBeforeSend.useCallback((current) => {
    const obj = ConjureChatActionCreators;
    obj.setComposerDraft(closure_0, conjureComposerPills.encodeConjurePills(current, closure_20.current));
    closure_19(current);
  }, items1);
  const tmp14 = closure_15();
  pill = tmp14;
  let items2 = [tmp14];
  callback1 = confirmBeforeSend.useCallback((arr, arg1) => {
    let isIOSResult = null == arg1;
    if (isIOSResult) {
      isIOSResult = PlatformUtils.isIOS();
    }
    if (!isIOSResult) {
      const obj2 = ChatInputNativeCommandsDefault;
      const obj3 = conjureComposerPills;
      obj2.updateTextBlocks(
        ref.current,
        obj3.conjurePillNodes(arr, closure_20.current, ChatInputParser.convertToNativeStyle(pill.pill)),
        arg1,
      );
    }
  }, items2);
  const tmp16 = "" !== str.trim();
  closure_25 = tmp16;
  const items3 = [tmp16, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_25);
    }
    return tmpResult;
  }, items3);
  let tmp3Result = require("conjureLinkEmbeds");
  [num2, tmp19] = onCancelReply(confirmBeforeSend.useState(null), 2);
  c26 = tmp19;
  ref = confirmBeforeSend.useRef(null);
  const tmp21 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp21[0] !== projectId) {
    tmp21[1](projectId);
    tmp19(null);
  }
  const items4 = [projectId];
  const effect2 = obj2.useEffect(() => {
    const decodeConjurePillsResult = conjureComposerPills.decodeConjurePills(
      ConjureComposerDraftStore.getDraft(closure_0),
    );
    closure_20.current = decodeConjurePillsResult.pills;
    closure_19(decodeConjurePillsResult.text);
    ChatInputNativeCommandsDefault.setText(ref.current, decodeConjurePillsResult.text);
    callback1(decodeConjurePillsResult.text);
  }, items4);
  const items5 = [flag];
  const effect3 = obj2.useEffect(() => {
    if (flag) {
      ChatInputNativeCommandsDefault.blur(ref.current);
    }
  }, items5);
  const tmp18 = onCancelReply(confirmBeforeSend.useState(null), 2);
  conjureAttachmentDraftList = require("conjureAttachmentDrafts").useConjureAttachmentDraftList(projectId, "chat");
  const tmp8Result = onCancelReply(confirmBeforeSend.useState([]), 2);
  first1 = tmp8Result[0];
  closure_30 = tmp8Result[1];
  const items6 = [null != onSendFiles, first1, conjureAttachmentDraftList];
  memo = obj2.useMemo(() => {
    if (closure_15) {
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
  }, items6);
  const tmp3Result14 = require("conjureAttachmentDrafts");
  [boxFocused, c32] = onCancelReply(confirmBeforeSend.useState(false), 2);
  const tmp8Result4 = onCancelReply(confirmBeforeSend.useState(false), 2);
  [tmp30, c33] = onCancelReply(confirmBeforeSend.useState(null), 2);
  callback2 = obj2.useCallback(() => {
    ChatInputNativeCommandsDefault.focus(ref.current);
    ChatInputNativeCommandsDefault.openSystemKeyboard(ref.current);
  }, []);
  const items7 = [focusRequest, callback2];
  const effect4 = obj2.useEffect(() => {
    if (null != focusRequest) {
      callback2();
    }
  }, items7);
  confirmBeforeSend.useRef(null);
  const effect5 = obj2.useEffect(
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
  const tmp8Result5 = onCancelReply(confirmBeforeSend.useState(null), 2);
  const conjureComposerPrefill = require("conjureComposerPrefill").useConjureComposerPrefill(
    projectId,
    !flag,
    (arg0) => {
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
    },
  );
  const callback3 = obj2.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.height);
  }, []);
  const tmp8Result6 = onCancelReply(confirmBeforeSend.useState(null), 2);
  first2 = tmp8Result6[0];
  closure_37 = tmp8Result6[1];
  const items8 = [callback, str, callback1];
  const callback4 = obj2.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    closure_37(end);
  }, items8);
  const tmp3Result15 = require("conjureComposerPrefill");
  conjureStoredAttachments = require("conjureStoredAttachments").useConjureStoredAttachments(projectId);
  const items9 = [str, first2, canSend, flag, null != onSendFiles];
  memo1 = obj2.useMemo(() => {
    let result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_15) {
            result = conjureMentions.findConjureMentionQuery(str, tmp);
          }
        }
      }
    }
    return result;
  }, items9);
  let text;
  const tmp3Result16 = require("conjureStoredAttachments");
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  let tmp42Result = running(tmp4[28])(projectId, text);
  closure_40 = tmp42Result;
  const tmp42 = running(tmp4[28]);
  let str2 = null;
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp41ResultResult = running(tmp4[28])(projectId, str2, false);
  closure_41 = tmp41ResultResult;
  start = undefined;
  if (memo1 != null) {
    start = memo1.start;
  }
  if (start == null) {
    start = null;
  }
  const items10 = [start, projectId];
  const effect6 = obj2.useEffect(() => {
    if (null != start) {
      conjureStoredAttachments = conjureStoredAttachments2.fetchConjureStoredAttachments(closure_0);
    }
  }, items10);
  const items11 = [memo1, tmp42Result, conjureStoredAttachments];
  const memo2 = obj2.useMemo(() => {
    if (null == memo1) {
      items = [];
    } else {
      items = conjureMentions.filterConjureMentionCandidates(closure_40, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items11);
  const items12 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj2.useCallback((kind) => {
    if (null != memo1) {
      const current = closure_20.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        let combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        let name = projectId(onSend[17]).conjureUserPillLabel(kind.user.id);
        const obj = projectId(onSend[17]);
      } else {
        name = kind.file.name;
      }
      const conjurePillTextResult = projectId(onSend[17]).conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: null };
      let conjureFilePillIconResult = null;
      if ("user" !== kind.kind) {
        conjureFilePillIconResult = projectId(onSend[17]).conjureFilePillIcon();
        const obj4 = projectId(onSend[17]);
      }
      obj3.icon = conjureFilePillIconResult;
      const result = current.set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, memo1.start) + combined1;
      const sum1 = sum + str.slice(memo1.end);
      const sum2 = memo1.start + combined1.length;
      callback(sum1);
      closure_37(sum2);
      const obj2 = projectId(onSend[17]);
      running(onSend[21]).setText(ref.current, sum1);
      const obj5 = running(onSend[21]);
      running(onSend[21]).setSelectedRange(ref.current, sum2, 0);
      callback1(sum1);
      let hasItem = "file" === kind.kind;
      if (hasItem) {
        const CONJURE_VIEWABLE_IMAGE_TYPES = projectId(onSend[29]).CONJURE_VIEWABLE_IMAGE_TYPES;
        hasItem = CONJURE_VIEWABLE_IMAGE_TYPES.has(kind.file.content_type);
      }
      if (hasItem) {
        const attachmentUrl = projectId(onSend[30]).getAttachmentUrl(current, kind.file.id);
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
        const obj7 = projectId(onSend[30]);
      }
      const obj6 = running(onSend[21]);
    }
  }, items12);
  const tmp41Result = running(tmp4[28]);
  const token = require("useToken").useToken(tmp41(tmp4[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_SIZE);
  const tmp3Result17 = require("useToken");
  const token1 = require("useToken").useToken(tmp41(tmp4[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT);
  const tmp3Result18 = require("useToken");
  const token2 = require("useToken").useToken(tmp41(tmp4[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH);
  const tmp3Result19 = require("useToken");
  const token3 = require("useToken").useToken(tmp41(tmp4[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_MARGIN);
  const tmp3Result20 = require("useToken");
  const items13 = [onSendToOtherProjects];
  const stateFromStores = require("initialize").useStateFromStores(
    items13,
    () => onSendToOtherProjects.useReducedMotion,
  );
  const bound = Math.max(0, (token1 - token) / 2);
  const bound1 = Math.min(canSend, Math.max(0, (token - 20) / 2));
  const bound2 = Math.min(120, Math.max(token, num2));
  if (undefined !== stackedAccessory) {
    num = 2;
  }
  const bound3 = Math.max(Math.min(120, 20 * num + 2 * bound1), bound2);
  const tmp59 = conjureAgentHiddenMode();
  closure_43 = tmp59;
  const items14 = [projectId, null != onSendFiles, first1.length];
  callback6 = obj2.useCallback((arr) => {
    if (0 !== arr.length) {
      if (closure_15) {
        let length = first1.length;
      } else {
        length = projectId(onSend[23]).getConjureAttachmentDrafts(substr, "chat").length;
        let obj = projectId(onSend[23]);
      }
      const diff = projectId(onSend[29]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[11]).intl;
        let obj2 = { count: projectId(onSend[29]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        _undefined3(intl.formatToPlainString(running(onSend[12]).Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_15) {
        closure_30((arg0) => {
          items = [
            ...arg0,
            ...substr.map((file) => {
              const obj = { localId: null, file, errorText: null };
              closure_19 = tmp + 1;
              obj.localId = +closure_19;
              let result;
              if (null != file.size) {
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  result = substr(dependencyMap[23]).conjureAttachmentTooLargeText(file.contentType);
                  const tmp3Result = substr(dependencyMap[23]);
                }
                obj2 = substr(dependencyMap[29]);
              }
              obj.errorText = result;
              return obj;
            }),
          ];
          return items;
        });
      } else {
        const mapped = arr.map((name) => {
          const obj = { name: name.name, contentType: name.contentType, previewUrl: name.uri };
          if (null != name.size) {
            if (!obj2.isConjureAttachmentWithinLimit(name.size, name.contentType)) {
              let obj3 = { draft: null };
              const obj4 = {};
              const merged = Object.assign(obj);
              obj4.status = "error";
              obj4.errorText = substr(onSend[23]).conjureAttachmentTooLargeText(name.contentType);
              obj3.draft = obj4;
              const tmpResult = substr(onSend[23]);
            }
            return obj3;
          }
          const obj5 = { draft: null, upload: null };
          const obj6 = {};
          const merged1 = Object.assign(obj);
          obj6.status = "uploading";
          obj5.draft = obj6;
          obj5.upload = function upload() {
            return name(onSend[32]).uploadConjurePickedFile(substr, name);
          };
          obj3 = obj5;
        });
        let result = projectId(onSend[23]).addConjureAttachmentDrafts(substr, "chat", mapped);
        let obj3 = projectId(onSend[23]);
      }
    }
  }, items14);
  const items15 = [projectId, null != onSendFiles];
  onRemove = obj2.useCallback((id) => {
    closure_0 = id;
    if (closure_15) {
      closure_30((arr) => arr.filter((localId) => localId.localId !== id));
    } else {
      const result = conjureAttachmentDrafts.removeConjureAttachmentDraft(closure_0, "chat", id);
    }
  }, items15);
  const items16 = [memo];
  memo3 = obj2.useMemo(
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
    items16,
  );
  const items17 = [memo3];
  onOpen = obj2.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo3.findIndex((localId) => localId.localId === closure_0);
    if (findIndexResult >= 0) {
      const result = openConjureNativeImages.openConjureNativeImageUris(
        memo3.map((previewUrl) => ({ uri: previewUrl.previewUrl, alt: previewUrl.name })),
        findIndexResult,
        { shareable: false, disableDownload: true },
      );
    }
  }, items17);
  const items18 = [callback6];
  callback7 = obj2.useCallback(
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
                value: projectId(19798).pickConjurePhotos(
                  "mixed",
                  projectId(11146).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE,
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
    items18,
  );
  const items19 = [callback6, canSend];
  const callback8 = obj2.useCallback((nativeEvent) => {
    ({ url, type } = nativeEvent.nativeEvent);
    if (canSend) {
      const obj = { uri: url, name: conjurePickedFiles.pickedName(url, null), contentType: null, size: null };
      if (type == null) {
        type = "application/octet-stream";
      }
      obj.contentType = type;
      items = [obj];
      callback6(items);
    }
  }, items19);
  _require = replyingTo((types) => {
    c3 = 0;
    c4 = 0;
    return (function* (arg0) {
      if (c4 === 2) {
        c4 = 3;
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
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_2 = tmp5;
              closure_1 = tmp2;
              closure_129_0 = undefined;
              const obj5 = { pickMultiple: true, types };
              c3 = 1;
              c4 = 1;
              const obj6 = { value: types(onSend[34]).handleDocumentSelection(obj5), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_129_0 = value;
            if (null != closure_129_0) {
              callback6(
                closure_129_0.map((uri) => {
                  const obj = {
                    uri: uri.uri,
                    name: types(closure_1_2[32]).pickedName(uri.uri, uri.name),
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
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp17) {
          c4 = tmp;
          throw tmp17;
        }
      }
    })();
  });
  const items20 = [callback6];
  callback9 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items20);
  const items21 = [onSendToOtherProjects, callback];
  callback10 = obj2.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      let obj = projectId(onSend[27]);
      tmp(obj.withConjureMentionNames(projectId(onSend[17]).encodeConjurePills(current, closure_20.current)), () => {
        if (ref.current === current) {
          const _Map = Map;
          const map = new Map();
          closure_20.current = map;
          callback("");
          ChatInputNativeCommandsDefault.setText(ref.current, "");
        }
      });
      const obj2 = projectId(onSend[17]);
    }
  }, items21);
  const items22 = [callback7, callback9, onSendToOtherProjects, callback10];
  const memo4 = obj2.useMemo(() => {
    const obj = { label: null, IconComponent: null, action: null };
    const intl = util.intl;
    obj.label = intl.string(_modDef4499["51+9lc"]);
    obj.IconComponent = ImagesIcon.ImagesIcon;
    obj.action = callback7;
    items = [obj, ,];
    const obj2 = { label: null, IconComponent: null, action: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(_modDef4499["10ljr2"]);
    obj2.IconComponent = MusicIcon.MusicIcon;
    obj2.action = function action() {
      items = [closure_0(onSend[37]).types.audio];
      return callback9(items);
    };
    items[1] = obj2;
    const obj3 = { label: null, IconComponent: null, action: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(_modDef4499.aotDee);
    obj3.IconComponent = FileUpIcon.FileUpIcon;
    obj3.action = function action() {
      return callback9();
    };
    items[2] = obj3;
    if (null != onSendToOtherProjects) {
      const obj4 = { label: null, IconComponent: null, action: null };
      const intl4 = util.intl;
      obj4.label = intl4.string(_modDef4499["5HmLrK"]);
      obj4.IconComponent = ChatArrowRightIcon.ChatArrowRightIcon;
      obj4.action = callback10;
      const items1 = [obj4];
      let items2 = items1;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items2, 3);
    return items;
  }, items22);
  const tmp3Result21 = require("initialize");
  let tmp68 = "" !== str.trim();
  if (!tmp68) {
    if (!tmp2) {
      tmp5 = memo.length > 0;
    }
    tmp68 = tmp5;
  }
  closure_51 = tmp68;
  let tmp69 = canSend;
  if (canSend) {
    tmp69 = tmp68;
  }
  if (tmp69) {
    tmp69 = everyResult;
  }
  c52 = tmp69;
  const items23 = [callback];
  callback11 = obj2.useCallback(() => {
    closure_20.current = new Map();
    callback("");
    const map = new Map();
    ChatInputNativeCommandsDefault.setText(ref.current, "");
    _undefined3(null);
    _undefined(null);
  }, items23);
  const items24 = [callback2, callback];
  const imperativeHandle = obj2.useImperativeHandle(
    projectId.ref,
    () => ({
      focus: callback2,
      blur() {
        return running(onSend[21]).blur(ref.current);
      },
      replaceText(arg0) {
        closure_1_20.current = new Map();
        callback(arg0);
        const map = new Map();
        running(onSend[21]).setText(ref.current, arg0);
        callback2();
      },
    }),
    items24,
  );
  const items25 = [
    onSend,
    replyingTo,
    onCancelReply,
    confirmBeforeSend,
    onSendFiles,
    first1,
    projectId,
    tmp69,
    str,
    tmp41ResultResult,
    conjureAgentHiddenMode,
    callback11,
  ];
  callback12 = obj2.useCallback(() => {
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
                result = conjureTypedMentions(commitSend[23]).takeConjureAttachmentRefs(closure_0, "chat");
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
                callback11();
                c2 = 3;
                const obj3 = conjureTypedMentions(commitSend[23]);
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
              closure_1_30([]);
              callback11();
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
    if (c52) {
      let obj = projectId(onSend[27]);
      const conjureTypedMentions = obj.resolveConjureTypedMentions(
        projectId(onSend[17]).encodeConjurePills(str, closure_20.current),
        closure_41,
      );
      let result = conjureTypedMentions;
      if (null == onSendFiles) {
        result = conjureTypedMentions;
        if (conjureAgentHiddenMode) {
          result = projectId(onSend[16]).withConjureAgentHiddenPrefix(conjureTypedMentions);
          const tmpResult = projectId(onSend[16]);
        }
      }
      running = result;
      if (null != confirmBeforeSend) {
        if (!tmpResult2.isConjureAgentHiddenMessage(result)) {
          tmp11(() => {
            commitSend();
          });
        }
        tmpResult2 = projectId(onSend[16]);
      }
      commitSend();
      let obj2 = projectId(onSend[17]);
    }
  }, items25);
  everyResult = memo.every((status) => "ready" === status.status);
  const items26 = [onSendFiles];
  const items27 = [projectId];
  stateFromStores1 = require("initialize").useStateFromStores(
    items26,
    () => null != ConjureModelSettingsStore.getModelSettings(closure_0),
    items27,
  );
  const items28 = [projectId];
  callback13 = obj2.useCallback(() => {
    const obj2 = {
      content: application_id(ConjureModelSettingsSheetDefault, { projectId }),
      key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items28);
  const tmp3Result22 = require("initialize");
  token4 = require("useToken").useToken(tmp41(tmp4[9]).colors.ICON_MUTED);
  const items29 = [sending, tmp68, running, stateFromStores1, tmp69];
  const memo5 = obj2.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_51) {
        let str4 = "stop";
        if (!running) {
          if (stateFromStores1) {
            str2 = "models";
          }
          str4 = str2;
        }
        str3 = str4;
      }
      str = str3;
    }
    items = [{ key: str, sendable }];
    return items;
  }, items29);
  const items30 = [tmp59, undefined !== stackedAccessory, token4, canSend, onInterrupt, callback13, callback12];
  callback14 = obj2.useCallback((key) => {
    if ("sending" === key.key) {
      items = [, ,];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_43);
      let promptSendButton2 = closure_17;
      if (closure_17) {
        promptSendButton2 = closure_43.promptSendButton;
      }
      const obj2 = { style: null, accessibilityState: null, children: null };
      items[2] = promptSendButton2;
      obj2.style = items;
      obj2.accessibilityState = { busy: true };
      if (closure_17) {
        let tintColor = token4;
      } else {
        tintColor = closure_43.sendIconActive.tintColor;
      }
      const obj3 = { size: "small", color: tintColor };
      obj2.children = application_id(timestampProducer, obj3);
      application_id(React5, obj2);
    } else {
      if ("stop" === key.key) {
        const obj4 = {
          style: closure_43.trailingButton,
          IconComponent: StopIcon.StopIcon,
          onPress: onInterrupt,
          disabled: null == onInterrupt,
          accessibilityLabel: null,
        };
        const intl3 = util.intl;
        obj4.accessibilityLabel = intl3.string(_modDef4499.wiguT0);
        let tmp42Result = application_id(ChatInputActionButtonDefault, obj4);
      } else if ("models" === key.key) {
        const obj5 = {
          style: closure_43.trailingButton,
          IconComponent: FiltersHorizontalIcon.FiltersHorizontalIcon,
          onPress: callback13,
          disabled: !canSend,
          accessibilityLabel: null,
        };
        const intl2 = util.intl;
        obj5.accessibilityLabel = intl2.string(_modDef4499["3E7Yc0"]);
        tmp42Result = application_id(ChatInputActionButtonDefault, obj5);
      } else {
        const items1 = [, ,];
        ({ trailingButton: arr2[0], sendButton: arr2[1] } = closure_43);
        let promptSendButton = closure_17;
        if (closure_17) {
          promptSendButton = closure_43.promptSendButton;
        }
        const obj = {
          active: true,
          style: null,
          activeStyle: null,
          activeIconStyle: null,
          IconComponent: null,
          accessibilityLabel: null,
          onPress: null,
          disabled: null,
        };
        items1[2] = promptSendButton;
        obj.style = items1;
        obj.activeStyle = closure_43.sendButtonActive;
        obj.activeIconStyle = closure_17 ? closure_43.promptSendIcon : closure_43.sendIconActive;
        obj.IconComponent = ArrowLargeUpIcon.ArrowLargeUpIcon;
        const intl = util.intl;
        obj.accessibilityLabel = intl.string(util.t.geKm7t);
        obj.onPress = callback12;
        obj.disabled = !key.sendable;
        tmp42Result = application_id(ChatInputActionButtonDefault, obj);
      }
      return tmp42Result;
    }
  }, items30);
  const items31 = [callback14];
  const items32 = [onFocusChange];
  const callback15 = obj2.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback14(arg1) };
    return application_id(ChatInputActionButtonTransitionItemDefault, obj, arg0);
  }, items31);
  const items33 = [onFocusChange];
  const callback16 = obj2.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items32);
  let tmp81 = null != tmp30;
  const callback17 = obj2.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items33);
  if (!tmp81) {
    tmp81 = memo.length > 0;
  }
  if (!tmp81) {
    tmp81 = memo2.length > 0;
  }
  let num3 = 0;
  if (undefined === stackedAccessory) {
    num3 = bound;
  }
  let obj3 = {
    style: { paddingBottom: num3 },
    children: focusRequest(require("ContextMenu").ContextMenu, {
      items: memo4,
      align: "above",
      children(arg0) {
        ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
        const obj = {
          ref,
          IconComponent: PlusLargeIcon.PlusLargeIcon,
          onPress,
          disabled: !canSend,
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
    }),
  };
  const tmp82Result = focusRequest(flag, obj3);
  const items34 = [undefined !== stackedAccessory ? tmp59.inputStacked : tmp59.input];
  let num4 = 0;
  if (undefined === stackedAccessory) {
    num4 = bound;
  }
  let obj5 = { style: items34, onPress: callback2, disabled: bound2 >= bound3, accessible: false, children: null };
  items34[1] = { marginBottom: num4, height: bound3 };
  let obj6 = { style: { height: bound2 }, children: null };
  let obj7 = {
    ref,
    editable: canSend,
    shouldShowCursor: true,
    maxHeight: 120,
    verticalInset: bound1,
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
    let intl2 = tmp3(tmp4[11]).intl;
    obj7.accessibilityLabel = intl2.string(tmp41(tmp4[12]).ldNl9x);
    obj7.onBeginFocus = callback16;
    obj7.onEndBlur = callback17;
    obj7.onChangeContentSize = callback3;
    obj7.onSelectionOrTextChange = callback4;
    obj7.onPasteImage = callback8;
    obj6.children = tmp82(tmp86, obj7);
    obj5.children = tmp82(tmp83, obj6);
    const tmp82Result8 = tmp82(tmp85, obj5);
    const obj8 = { style: null, children: null };
    const items35 = [tmp59.trailingSlot];
    let size = { width: token2 + 2 * token3, height: token1 };
    items35[1] = size;
    obj8.style = items35;
    if (stateFromStores) {
      let callback14Result = callback14(memo5[0]);
    } else {
      const obj9 = { items: memo5, renderItem: callback15, getItemKey };
      callback14Result = tmp82(tmp3(tmp4[50]).TransitionGroup, obj9);
    }
    obj8.children = callback14Result;
    const tmp82Result9 = tmp82(tmp83, obj8);
    let role;
    if (replyingTo != null) {
      role = replyingTo.role;
    }
    let userId;
    if ("user" === role) {
      userId = replyingTo.userId;
    }
    const messageAuthorUser = tmp3(tmp4[51]).useMessageAuthorUser(userId);
    const tmp3Result24 = tmp3(tmp4[51]);
    let name = tmp3(tmp4[52]).useName(messageAuthorUser);
    let role1;
    if (replyingTo != null) {
      role1 = replyingTo.role;
    }
    if ("assistant" === role1) {
      let intl4 = tmp3(tmp4[11]).intl;
      let stringResult = intl4.string(tmp41(tmp4[12]).uk6jhJ);
    } else {
      stringResult = name;
      if (name == null) {
        let intl3 = tmp3(tmp4[11]).intl;
        stringResult = intl3.string(tmp3(tmp4[11]).t.KD6OJJ);
      }
    }
    c59 = stringResult;
    const items36 = [replyingTo];
    const memo6 = obj2.useMemo(() => {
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
      const items37 = [tmp59.container];
      let containerFlushTop = tmp7;
      if (tmp7) {
        containerFlushTop = !tmp81;
      }
      if (containerFlushTop) {
        containerFlushTop = tmp59.containerFlushTop;
      }
      const obj10 = { style: null, children: null };
      items37[1] = containerFlushTop;
      obj10.style = items37;
      const obj11 = { projectId, suggestions: memo2, onSelect: callback5 };
      const items38 = [tmp82(tmp41(tmp4[54]), obj11), , , ,];
      let tmp82Result10 = null;
      if (null != tmp30) {
        const obj12 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp30 };
        tmp82Result10 = tmp82(tmp3(tmp4[55]).Text, obj12);
      }
      items38[1] = tmp82Result10;
      items38[2] = memo.map((errorText) => {
        let tmp = null;
        if (null != errorText.errorText) {
          const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: null };
          const intl = projectId(onSend[11]).intl;
          ({ name: obj2.name, errorText: obj2.error } = errorText);
          obj.children = intl.formatToPlainString(running(onSend[12]).U2WbGx, { name: null, error: null });
          tmp = focusRequest(projectId(onSend[55]).Text, obj, errorText.localId);
          const obj3 = { name: null, error: null };
        }
        return tmp;
      });
      let tmp82Result11 = null;
      if (memo.length > 0) {
        const obj13 = {
          visible: true,
          style: tmp59.draftCarousel,
          children: memo.map((draft) =>
            application_id(ConjureNativeDraftTile, { draft, onOpen, onRemove }, draft.localId),
          ),
        };
        tmp82Result11 = tmp82(tmp3(tmp4[14]).ImageCarouselRow, obj13);
      }
      items38[3] = tmp82Result11;
      const items39 = [tmp59.box];
      if (boxFocused) {
        boxFocused = tmp59.boxFocused;
      }
      const obj14 = { style: null, children: null };
      items39[1] = boxFocused;
      obj14.style = items39;
      let tmp82Result12 = null;
      if (queued.length > 0) {
        const obj15 = { projectId, queued };
        tmp82Result12 = tmp82(tmp41(tmp4[56]), obj15);
      }
      const items40 = [tmp82Result12, , ,];
      let tmp104Result = null;
      if (null != replyingTo) {
        tmp104Result = null;
        if (null != onCancelReply) {
          const obj16 = { style: tmp59.replyBar, children: null };
          const obj17 = {
            style: tmp59.replyTarget,
            onPress: onJumpToReplying,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl5 = tmp3(tmp4[11]).intl;
          const obj18 = { username: stringResult };
          obj17.accessibilityLabel = intl5.formatToPlainString(tmp3(tmp4[11]).t.EpJL4E, obj18);
          const obj19 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: null };
          const intl6 = tmp3(tmp4[11]).intl;
          const obj20 = {
            userHook(arg0, arg1) {
              str = "text-default";
              if ("assistant" === replyingTo.role) {
                str = "text-brand";
              }
              return application_id(Text_Text.Text, { variant: "body-sm/semibold", color: str, children }, arg1);
            },
          };
          obj19.children = intl6.format(tmp3(tmp4[11]).t["8E4GxS"], obj20);
          const items41 = [tmp82(tmp3(tmp4[55]).Text, obj19)];
          // // eliminated: always false
          items41[1] = null;
          obj17.children = items41;
          const items42 = [tmp104(tmp85, obj17)];
          const obj21 = {
            hitSlop: 8,
            onPress: onCancelReply,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl7 = tmp3(tmp4[11]).intl;
          obj21.accessibilityLabel = intl7.string(tmp3(tmp4[11]).t.jSnJGT);
          const obj22 = { size: "xs", color: tmp41(tmp4[9]).colors.ICON_MUTED };
          obj21.children = tmp82(tmp3(tmp4[57]).CircleXIcon, obj22);
          items42[1] = tmp82(tmp85, obj21);
          obj16.children = items42;
          tmp104Result = tmp104(tmp83, obj16);
        }
      }
      items40[1] = tmp104Result;
      let tmp82Result13 = null;
      if (!tmp2) {
        const obj23 = { projectId, disabled: !canSend };
        tmp82Result13 = tmp82(tmp41(tmp4[58]), obj23);
      }
      items40[2] = tmp82Result13;
      const obj24 = { style: null, children: null };
      if (tmp7) {
        obj24.style = tmp59.boxContentsStacked;
        const items43 = [tmp82Result8];
        const obj25 = { style: tmp59.actionsRow, children: null };
        const items44 = [tmp82Result, ,];
        const obj26 = { style: tmp59.actionsAccessory, children: stackedAccessory };
        items44[1] = tmp82(tmp83, obj26);
        items44[2] = tmp82Result9;
        obj25.children = items44;
        items43[1] = tmp104(tmp83, obj25);
        obj24.children = items43;
        let tmp112 = obj24;
      } else {
        obj24.style = tmp59.boxContents;
        const items45 = [tmp82Result, , ,];
        let tmp82Result14 = null;
        if (conjureAgentHiddenMode) {
          const obj27 = {
            style: null,
            hitSlop: 4,
            onPress: null,
            accessibilityRole: "button",
            accessibilityLabel: null,
            testID: "conjure-collaborator-chat-pill",
            children: null,
          };
          const items46 = [tmp59.prefixPill];
          const obj28 = { marginBottom: bound + (token - 24) / 2 };
          items46[1] = obj28;
          obj27.style = items46;
          obj27.onPress = callback13;
          const intl8 = tmp3(tmp4[11]).intl;
          obj27.accessibilityLabel = intl8.string(tmp41(tmp4[12])["Qcs+fU"]);
          const obj29 = {
            variant: "body-sm/semibold",
            color: "text-brand",
            children: tmp3(tmp4[16]).CONJURE_AGENT_HIDDEN_PREFIX,
          };
          obj27.children = tmp82(tmp3(tmp4[55]).Text, obj29);
          tmp82Result14 = tmp82(tmp85, obj27);
        }
        items45[1] = tmp82Result14;
        items45[2] = tmp82Result8;
        items45[3] = tmp82Result9;
        obj24.children = items45;
        tmp112 = obj24;
      }
      items40[3] = onFocusChange(tmp83, tmp112);
      obj14.children = items40;
      items38[4] = onFocusChange(tmp83, obj14);
      obj10.children = items38;
      return onFocusChange(tmp83, obj10);
    } else if ("" !== str5) {
      let str9 = tmp3(tmp4[27]).withConjureMentionNames(str5);
      const tmp3Result26 = tmp3(tmp4[27]);
    } else {
      str9 = replyingTo.previewFallback;
      if (str9 == null) {
        str9 = "";
      }
    }
    const tmp3Result25 = tmp3(tmp4[52]);
  } else {
    let intl = tmp3(tmp4[11]).intl;
    const tmp41Result2 = tmp41(tmp4[12]);
    if (aiPaused) {
      let zZ9NgM = tmp41Result2.Z0hyNL;
    } else if (canSend) {
      if (conjureAgentHiddenMode) {
        let prop = tmp41Result2["0/ll2Z"];
      } else {
        prop = running ? tmp41Result2["0BJa/0"] : tmp41Result2.TEeU7z;
      }
    } else {
      zZ9NgM = tmp41Result2.zZ9NgM;
    }
    intl.string(zZ9NgM);
  }
}
