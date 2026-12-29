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
import ConjureChatActionCreators from "../ConjureChatActionCreators.tsx";
import conjurePickedFiles from "conjurePickedFiles.tsx";
import conjureAttachmentDrafts from "../conjureAttachmentDrafts.tsx";
import ConjureDesignFeedback from "../../design_feedback/ConjureDesignFeedback.tsx";
import conjureMentions from "../conjureMentions.tsx";
import conjureComposerPills from "conjureComposerPills.tsx";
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
  const tmp = closure_17();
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
const PX_8 = nativeDefault.space.PX_8;
let createStyles = fn(5398);
let obj2 = {
  pill: {
    backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
    color: nativeDefault.colors.MENTION_FOREGROUND,
    borderRadius: nativeDefault.radii.xs,
  },
};
let closure_16 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let obj5 = {
  container: null,
  containerFlushTop: null,
  box: null,
  boxFocused: null,
  boxSending: null,
  sendingStatus: null,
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
  roundActionButton: null,
  trailingButton: null,
  trailingSlot: null,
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
  borderRadius: nativeDefault.radii.xl,
  overflow: "hidden",
};
let obj7 = {
  backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT,
  borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH,
  borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_DEFAULT,
  borderRadius: nativeDefault.radii.xl,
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
obj5.boxSending = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
let obj9 = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj5.sendingStatus = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_8,
};
let obj10 = {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingStart: nativeDefault.space.PX_8,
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
let obj11 = {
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
let obj12 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj5.boxContentsStacked = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.space.PX_4,
};
let obj13 = {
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
let obj14 = {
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
let obj15 = {
  flexDirection: "row",
  alignItems: "flex-end",
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP,
};
obj5.input = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
let obj16 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
obj5.prefixPill = {
  alignItems: "center",
  justifyContent: "center",
  minWidth: nativeDefault.space.PX_24,
  minHeight: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT,
};
let obj17 = {
  alignItems: "center",
  justifyContent: "center",
  minWidth: nativeDefault.space.PX_24,
  minHeight: nativeDefault.space.PX_24,
  paddingHorizontal: nativeDefault.space.PX_6,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT,
};
obj5.inputStacked = { paddingHorizontal: nativeDefault.space.PX_4 };
obj5.draftCarousel = { marginTop: -fn(11913).IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 };
let obj19 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj19.alignItems = "center";
obj19.justifyContent = "center";
obj19.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX;
obj5.draftOverlay = obj19;
let obj18 = { paddingHorizontal: nativeDefault.space.PX_4 };
obj5.roundActionButton = { borderRadius: nativeDefault.radii.round };
let size = {
  width: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH,
  height: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT,
  borderRadius: nativeDefault.radii.round,
};
obj5.trailingButton = size;
obj5.trailingSlot = { alignItems: "center", justifyContent: "center" };
const size1 = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj5.promptSendButton = size1;
let obj20 = { borderRadius: nativeDefault.radii.round };
obj5.sendButtonActive = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
let obj21 = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
obj5.sendIconActive = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
const size2 = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT,
};
obj5.promptSendIcon = size2;
let obj22 = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
obj5.sendingButton = {
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND,
};
let closure_17 = createStyles.createStyles(obj5);
let c20 = 1;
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
  closure_16 = undefined;
  let conjureAgentHiddenMode;
  getItemKey = undefined;
  let str;
  closure_20 = undefined;
  closure_21 = undefined;
  let callback;
  let pill;
  let callback1;
  closure_26 = undefined;
  c27 = undefined;
  let ref;
  let conjureAttachmentDraftList;
  let first1;
  closure_31 = undefined;
  closure_32 = undefined;
  let memo;
  c34 = undefined;
  c35 = undefined;
  let callback2;
  let first2;
  closure_39 = undefined;
  let conjureStoredAttachments;
  let memo1;
  closure_42 = undefined;
  closure_43 = undefined;
  let start;
  closure_45 = undefined;
  let callback6;
  let onRemove;
  let memo3;
  let onOpen;
  let callback7;
  let callback9;
  let callback10;
  closure_53 = undefined;
  c54 = undefined;
  let callback11;
  let callback12;
  let stateFromStores1;
  let callback13;
  let token4;
  let callback14;
  c61 = undefined;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  closure_15 = tmp2;
  let tmp3 = canSend;
  if (canSend) {
    let tmp4 = tmp2;
    if (!tmp2) {
      tmp4 = !require("conjurePendingNativeCreate").isPendingNativeCreateId(projectId);
      let obj = require("conjurePendingNativeCreate");
    }
    tmp3 = tmp4;
  }
  closure_16 = tmp3;
  let intl = _require;
  let stringResult1 = onSend;
  let tmp8 = !tmp2;
  conjureAgentHiddenMode = tmp8;
  if (null == onSendFiles) {
    conjureAgentHiddenMode = obj2.useConjureAgentHiddenMode(projectId);
  }
  getItemKey = tmp10;
  let num = 1;
  const first = onCancelReply(
    confirmBeforeSend.useState(() =>
      conjureComposerPills.decodeConjurePills(ConjureComposerDraftStore.getDraft(closure_0)),
    ),
    1,
  )[0];
  const tmp13 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp13[0];
  closure_20 = tmp13[1];
  obj2 = require("conjureAgentHiddenMessages");
  const conjureLinkPrefetch = intl(stringResult1[19]).useConjureLinkPrefetch(str);
  closure_21 = confirmBeforeSend.useRef(first.pills);
  confirmBeforeSend.useRef(str);
  items = [str];
  const effect = confirmBeforeSend.useEffect(() => {
    closure_22.current = str;
  }, items);
  let items1 = [projectId];
  callback = confirmBeforeSend.useCallback((current) => {
    const obj = ConjureChatActionCreators;
    obj.setComposerDraft(closure_0, conjureComposerPills.encodeConjurePills(current, closure_21.current));
    closure_20(current);
  }, items1);
  const tmp17 = closure_16();
  pill = tmp17;
  let items2 = [tmp17];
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
        obj3.conjurePillNodes(arr, closure_21.current, ChatInputParser.convertToNativeStyle(pill.pill)),
        arg1,
      );
    }
  }, items2);
  let tmp19 = "" !== str.trim();
  closure_26 = tmp19;
  const items3 = [tmp19, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_26);
    }
    return tmpResult;
  }, items3);
  const intlResult = intl(stringResult1[19]);
  [num2, tmp22] = onCancelReply(confirmBeforeSend.useState(null), 2);
  c27 = tmp22;
  ref = confirmBeforeSend.useRef(null);
  const tmp24 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp24[0] !== projectId) {
    tmp24[1](projectId);
    tmp22(null);
  }
  const items4 = [projectId];
  const effect2 = obj3.useEffect(() => {
    const decodeConjurePillsResult = conjureComposerPills.decodeConjurePills(
      ConjureComposerDraftStore.getDraft(closure_0),
    );
    closure_21.current = decodeConjurePillsResult.pills;
    closure_20(decodeConjurePillsResult.text);
    ChatInputNativeCommandsDefault.setText(ref.current, decodeConjurePillsResult.text);
    callback1(decodeConjurePillsResult.text);
  }, items4);
  const items5 = [flag];
  const effect3 = obj3.useEffect(() => {
    if (flag) {
      ChatInputNativeCommandsDefault.blur(ref.current);
    }
  }, items5);
  const tmp21 = onCancelReply(confirmBeforeSend.useState(null), 2);
  conjureAttachmentDraftList = intl(stringResult1[24]).useConjureAttachmentDraftList(projectId, "chat");
  const tmp11Result = onCancelReply(confirmBeforeSend.useState([]), 2);
  first1 = tmp11Result[0];
  closure_31 = tmp11Result[1];
  closure_32 = obj3.useRef(first1);
  const items6 = [first1];
  const effect4 = obj3.useEffect(() => {
    closure_32.current = first1;
  }, items6);
  const items7 = [null != onSendFiles, first1, conjureAttachmentDraftList];
  memo = obj3.useMemo(() => {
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
  }, items7);
  const intlResult1 = intl(stringResult1[24]);
  [boxFocused, c34] = onCancelReply(confirmBeforeSend.useState(false), 2);
  const tmp11Result4 = onCancelReply(confirmBeforeSend.useState(false), 2);
  [tmp34, c35] = onCancelReply(confirmBeforeSend.useState(null), 2);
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
  const tmp11Result5 = onCancelReply(confirmBeforeSend.useState(null), 2);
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
  const tmp11Result6 = onCancelReply(confirmBeforeSend.useState(null), 2);
  first2 = tmp11Result6[0];
  closure_39 = tmp11Result6[1];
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
    closure_39(end);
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
          if (!closure_15) {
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
  const tmp46Result = running(stringResult1[29])(projectId, text);
  closure_42 = tmp46Result;
  const tmp46 = running(stringResult1[29]);
  let str2 = null;
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp45ResultResult = running(stringResult1[29])(projectId, str2, false);
  closure_43 = tmp45ResultResult;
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
      conjureStoredAttachments = conjureStoredAttachments2.fetchConjureStoredAttachments(closure_0);
    }
  }, items11);
  const items12 = [memo1, tmp46Result, conjureStoredAttachments];
  const memo2 = obj3.useMemo(() => {
    if (null == memo1) {
      items = [];
    } else {
      items = conjureMentions.filterConjureMentionCandidates(closure_42, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items12);
  const items13 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj3.useCallback((kind) => {
    if (null != memo1) {
      const current = closure_21.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        let combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        let name = projectId(onSend[18]).conjureUserPillLabel(kind.user.id);
        const obj = projectId(onSend[18]);
      } else {
        name = kind.file.name;
      }
      const conjurePillTextResult = projectId(onSend[18]).conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: null };
      let conjureFilePillIconResult = null;
      if ("user" !== kind.kind) {
        conjureFilePillIconResult = projectId(onSend[18]).conjureFilePillIcon();
        const obj4 = projectId(onSend[18]);
      }
      obj3.icon = conjureFilePillIconResult;
      const result = current.set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, memo1.start) + combined1;
      const sum1 = sum + str.slice(memo1.end);
      const sum2 = memo1.start + combined1.length;
      callback(sum1);
      closure_39(sum2);
      const obj2 = projectId(onSend[18]);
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
  const tmp45Result = running(stringResult1[29]);
  const token = intl(stringResult1[13]).useToken(tmp45(stringResult1[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_SIZE);
  const intlResult4 = intl(stringResult1[13]);
  const token1 = intl(stringResult1[13]).useToken(tmp45(stringResult1[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT);
  const intlResult5 = intl(stringResult1[13]);
  const token2 = intl(stringResult1[13]).useToken(tmp45(stringResult1[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH);
  const intlResult6 = intl(stringResult1[13]);
  const token3 = intl(stringResult1[13]).useToken(
    tmp45(stringResult1[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_MARGIN,
  );
  const intlResult7 = intl(stringResult1[13]);
  const items14 = [onSendToOtherProjects];
  const stateFromStores = intl(stringResult1[32]).useStateFromStores(
    items14,
    () => onSendToOtherProjects.useReducedMotion,
  );
  const bound = Math.max(0, (token1 - token) / 2);
  const bound1 = Math.min(closure_15, Math.max(0, (token - 20) / 2));
  const bound2 = Math.min(120, Math.max(token, num2));
  if (undefined !== stackedAccessory) {
    num = 2;
  }
  const bound3 = Math.max(Math.min(120, 20 * num + 2 * bound1), bound2);
  const tmp63 = conjureAgentHiddenMode();
  closure_45 = tmp63;
  const items15 = [projectId, null != onSendFiles, first1.length];
  callback6 = obj3.useCallback((arr) => {
    if (0 !== arr.length) {
      if (closure_15) {
        let length = first1.length;
      } else {
        length = projectId(onSend[24]).getConjureAttachmentDrafts(substr, "chat").length;
        let obj = projectId(onSend[24]);
      }
      const diff = projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[11]).intl;
        let obj2 = { count: projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        _undefined3(intl.formatToPlainString(running(onSend[12]).Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_15) {
        closure_31((arg0) => {
          items = [
            ...arg0,
            ...substr.map((file) => {
              const obj = { localId: null, file, errorText: null };
              closure_20 = tmp + 1;
              obj.localId = +closure_20;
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
            return name(onSend[33]).uploadConjurePickedFile(substr, name);
          };
          obj3 = obj5;
        });
        let result = projectId(onSend[24]).addConjureAttachmentDrafts(substr, "chat", mapped);
        let obj3 = projectId(onSend[24]);
      }
    }
  }, items15);
  const items16 = [projectId, null != onSendFiles];
  onRemove = obj3.useCallback((id) => {
    closure_0 = id;
    if (closure_15) {
      closure_31((arr) => arr.filter((localId) => localId.localId !== id));
    } else {
      const result = conjureAttachmentDrafts.removeConjureAttachmentDraft(closure_0, "chat", id);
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
  callback7 = obj3.useCallback(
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
                value: projectId(19542).pickConjurePhotos(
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
    items19,
  );
  const items20 = [callback6, tmp3];
  const callback8 = obj3.useCallback((nativeEvent) => {
    ({ url, type } = nativeEvent.nativeEvent);
    if (closure_16) {
      const obj = { uri: url, name: conjurePickedFiles.pickedName(url, null), contentType: null, size: null };
      if (type == null) {
        type = "application/octet-stream";
      }
      obj.contentType = type;
      items = [obj];
      callback6(items);
    }
  }, items20);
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
              const obj6 = { value: types(onSend[35]).handleDocumentSelection(obj5), done: false };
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
                    name: types(closure_1_2[33]).pickedName(uri.uri, uri.name),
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
  const items21 = [callback6];
  callback9 = obj3.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items21);
  const items22 = [onSendToOtherProjects, callback];
  callback10 = obj3.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      let obj = projectId(onSend[28]);
      tmp(obj.withConjureMentionNames(projectId(onSend[18]).encodeConjurePills(current, closure_21.current)), () => {
        if (ref.current === current) {
          const _Map = Map;
          const map = new Map();
          closure_21.current = map;
          callback("");
          ChatInputNativeCommandsDefault.setText(ref.current, "");
        }
      });
      const obj2 = projectId(onSend[18]);
    }
  }, items22);
  const items23 = [callback7, callback9, onSendToOtherProjects, callback10];
  const memo4 = obj3.useMemo(() => {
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
      items = [closure_0(onSend[38]).types.audio];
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
  }, items23);
  const intlResult8 = intl(stringResult1[32]);
  let tmp72 = "" !== str.trim();
  if (!tmp72) {
    if (!tmp2) {
      tmp8 = memo.length > 0;
    }
    tmp72 = tmp8;
  }
  closure_53 = tmp72;
  let tmp73 = canSend;
  if (canSend) {
    tmp73 = tmp72;
  }
  if (tmp73) {
    tmp73 = everyResult;
  }
  c54 = tmp73;
  const items24 = [callback];
  callback11 = obj3.useCallback(() => {
    closure_21.current = new Map();
    callback("");
    const map = new Map();
    ChatInputNativeCommandsDefault.setText(ref.current, "");
    _undefined3(null);
  }, items24);
  const items25 = [callback2, callback, callback11, projectId];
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
        closure_1_31([]);
        callback11();
      },
      restore(current, arr) {
        flag = arg2;
        if (arg2 === undefined) {
          flag = false;
        }
        let obj = closure_0(onSend[18]);
        const trimmed = closure_0(onSend[18]).encodeConjurePills(ref2.current, ref.current).trim();
        str = closure_0(onSend[18]).encodeConjurePills(ref2.current, ref.current);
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
              closure_20 = tmp + 1;
              obj.localId = +closure_20;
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
            closure_1_31(mapped);
          }
          let obj2 = running(onSend[22]);
        } else if ("" === trimmed) {
          closure_0(onSend[20]).setComposerDraft(projectId, "");
          const tmpResult = closure_0(onSend[20]);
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
    tmp73,
    str,
    tmp45ResultResult,
    conjureAgentHiddenMode,
    callback11,
  ];
  callback12 = obj3.useCallback(() => {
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
                callback11();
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
              closure_1_31([]);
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
    if (c54) {
      let obj = projectId(onSend[28]);
      const conjureTypedMentions = obj.resolveConjureTypedMentions(
        projectId(onSend[18]).encodeConjurePills(str, closure_21.current),
        closure_43,
      );
      let result = conjureTypedMentions;
      if (null == onSendFiles) {
        result = conjureTypedMentions;
        if (conjureAgentHiddenMode) {
          result = projectId(onSend[17]).withConjureAgentHiddenPrefix(conjureTypedMentions);
          const tmpResult = projectId(onSend[17]);
        }
      }
      running = result;
      if (null != confirmBeforeSend) {
        if (!tmpResult2.isConjureAgentHiddenMessage(result)) {
          tmp11(() => {
            commitSend();
          });
        }
        tmpResult2 = projectId(onSend[17]);
      }
      commitSend();
      let obj2 = projectId(onSend[18]);
    }
  }, items26);
  everyResult = memo.every((status) => "ready" === status.status);
  const items27 = [onSendFiles];
  const items28 = [projectId];
  stateFromStores1 = intl(stringResult1[32]).useStateFromStores(
    items27,
    () => null != ConjureModelSettingsStore.getModelSettings(closure_0),
    items28,
  );
  const items29 = [projectId];
  callback13 = obj3.useCallback(() => {
    const obj2 = {
      content: application_id(ConjureModelSettingsSheetDefault, { projectId }),
      key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items29);
  const intlResult9 = intl(stringResult1[32]);
  token4 = intl(stringResult1[13]).useToken(tmp45(stringResult1[9]).colors.ICON_OVERLAY_LIGHT);
  const items30 = [sending, tmp72, running, stateFromStores1, tmp73];
  const memo5 = obj3.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_53) {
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
  }, items30);
  const items31 = [tmp63, undefined !== stackedAccessory, token4, canSend, onInterrupt, callback13, callback12];
  callback14 = obj3.useCallback((key) => {
    if ("sending" === key.key) {
      items = [closure_45.trailingButton, ,];
      let promptSendButton2 = closure_18;
      if (closure_18) {
        promptSendButton2 = closure_45.promptSendButton;
      }
      const obj2 = { style: null, accessibilityState: null, children: null };
      items[1] = promptSendButton2;
      items[2] = closure_45.sendingButton;
      obj2.style = items;
      obj2.accessibilityState = { busy: true };
      if (closure_18) {
        let tintColor = token4;
      } else {
        tintColor = closure_45.sendIconActive.tintColor;
      }
      const obj3 = { size: "small", color: tintColor };
      obj2.children = application_id(timestampProducer, obj3);
      application_id(React5, obj2);
    } else {
      if ("stop" === key.key) {
        const obj4 = {
          style: closure_45.trailingButton,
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
          style: closure_45.trailingButton,
          IconComponent: FiltersHorizontalIcon.FiltersHorizontalIcon,
          onPress: callback13,
          disabled: !canSend,
          accessibilityLabel: null,
        };
        const intl2 = util.intl;
        obj5.accessibilityLabel = intl2.string(_modDef4499["3E7Yc0"]);
        tmp42Result = application_id(ChatInputActionButtonDefault, obj5);
      } else {
        const items1 = [closure_45.trailingButton];
        let promptSendButton = closure_18;
        if (closure_18) {
          promptSendButton = closure_45.promptSendButton;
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
        items1[1] = promptSendButton;
        obj.style = items1;
        obj.activeStyle = closure_45.sendButtonActive;
        obj.activeIconStyle = closure_18 ? closure_45.promptSendIcon : closure_45.sendIconActive;
        obj.IconComponent = ArrowLargeUpIcon.ArrowLargeUpIcon;
        const intl = util.intl;
        obj.accessibilityLabel = intl.string(util.t.geKm7t);
        obj.onPress = callback12;
        obj.disabled = !key.sendable;
        tmp42Result = application_id(ChatInputActionButtonDefault, obj);
      }
      return tmp42Result;
    }
  }, items31);
  const items32 = [callback14];
  const items33 = [onFocusChange];
  const callback15 = obj3.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback14(arg1) };
    return application_id(ChatInputActionButtonTransitionItemDefault, obj, arg0);
  }, items32);
  const items34 = [onFocusChange];
  const callback16 = obj3.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items33);
  let tmp85 = null != tmp34;
  const callback17 = obj3.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items34);
  if (!tmp85) {
    tmp85 = memo.length > 0;
  }
  if (!tmp85) {
    tmp85 = memo2.length > 0;
  }
  let num3 = 0;
  if (undefined === stackedAccessory) {
    num3 = bound;
  }
  let obj4 = {
    style: { paddingBottom: num3 },
    children: focusRequest(intl(stringResult1[48]).ContextMenu, {
      items: memo4,
      align: "above",
      children(arg0) {
        ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
        const obj = {
          ref,
          style: closure_45.roundActionButton,
          IconComponent: PlusLargeIcon.PlusLargeIcon,
          onPress,
          disabled: !closure_16,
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
  const tmp86Result = focusRequest(flag, obj4);
  const items35 = [undefined !== stackedAccessory ? tmp63.inputStacked : tmp63.input];
  let num4 = 0;
  if (undefined === stackedAccessory) {
    num4 = bound;
  }
  let obj6 = { style: items35, onPress: callback2, disabled: bound2 >= bound3, accessible: false, children: null };
  items35[1] = { marginBottom: num4, height: bound3 };
  let obj7 = { style: { height: bound2 }, children: null };
  const obj8 = {
    ref,
    editable: canSend,
    shouldShowCursor: !sending,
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
    obj8.placeholder = placeholder;
    let intl3 = intl(stringResult1[11]).intl;
    obj8.accessibilityLabel = intl3.string(tmp45(stringResult1[12]).ldNl9x);
    obj8.onBeginFocus = callback16;
    obj8.onEndBlur = callback17;
    obj8.onChangeContentSize = callback3;
    obj8.onSelectionOrTextChange = callback4;
    obj8.onPasteImage = callback8;
    obj7.children = tmp86(tmp90, obj8);
    obj6.children = tmp86(tmp87, obj7);
    const tmp86Result9 = tmp86(tmp89, obj6);
    const obj9 = { style: null, children: null };
    const items36 = [tmp63.trailingSlot];
    let size = { width: token2 + 2 * token3, height: token1 };
    items36[1] = size;
    obj9.style = items36;
    if (stateFromStores) {
      let callback14Result = callback14(memo5[0]);
    } else {
      const obj10 = { items: memo5, renderItem: callback15, getItemKey };
      callback14Result = tmp86(intl(stringResult1[51]).TransitionGroup, obj10);
    }
    obj9.children = callback14Result;
    const tmp86Result10 = tmp86(tmp87, obj9);
    let role;
    if (replyingTo != null) {
      role = replyingTo.role;
    }
    let userId;
    if ("user" === role) {
      userId = replyingTo.userId;
    }
    const messageAuthorUser = intl(stringResult1[52]).useMessageAuthorUser(userId);
    const intlResult11 = intl(stringResult1[52]);
    let name = intl(stringResult1[53]).useName(messageAuthorUser);
    let role1;
    if (replyingTo != null) {
      role1 = replyingTo.role;
    }
    if ("assistant" === role1) {
      const intl5 = intl(stringResult1[11]).intl;
      let stringResult = intl5.string(tmp45(stringResult1[12]).uk6jhJ);
    } else {
      stringResult = name;
      if (name == null) {
        let intl4 = intl(stringResult1[11]).intl;
        stringResult = intl4.string(intl(stringResult1[11]).t.KD6OJJ);
      }
    }
    c61 = stringResult;
    const items37 = [replyingTo];
    const memo6 = obj3.useMemo(() => {
      let result = null;
      if (null != replyingTo) {
        result = ConjureDesignFeedback.parseConjureDesignRemark(tmp.content);
      }
      return result;
    }, items37);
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
      const items38 = [tmp63.container];
      let containerFlushTop = tmp10;
      if (tmp10) {
        containerFlushTop = !tmp85;
      }
      if (containerFlushTop) {
        containerFlushTop = tmp63.containerFlushTop;
      }
      const obj11 = { style: null, children: null };
      items38[1] = containerFlushTop;
      obj11.style = items38;
      const obj12 = { projectId, suggestions: memo2, onSelect: callback5 };
      const items39 = [tmp86(tmp45(stringResult1[55]), obj12), , , ,];
      let tmp86Result11 = null;
      if (null != tmp34) {
        const obj13 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp34 };
        tmp86Result11 = tmp86(intl(stringResult1[56]).Text, obj13);
      }
      items39[1] = tmp86Result11;
      items39[2] = memo.map((errorText) => {
        let tmp = null;
        if (null != errorText.errorText) {
          const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: null };
          const intl = projectId(onSend[11]).intl;
          ({ name: obj2.name, errorText: obj2.error } = errorText);
          obj.children = intl.formatToPlainString(running(onSend[12]).U2WbGx, { name: null, error: null });
          tmp = focusRequest(projectId(onSend[56]).Text, obj, errorText.localId);
          const obj3 = { name: null, error: null };
        }
        return tmp;
      });
      let tmp86Result12 = null;
      if (memo.length > 0) {
        const obj14 = {
          visible: true,
          style: tmp63.draftCarousel,
          children: memo.map((draft) =>
            application_id(ConjureNativeDraftTile, { draft, onOpen, onRemove }, draft.localId),
          ),
        };
        tmp86Result12 = tmp86(intl(stringResult1[14]).ImageCarouselRow, obj14);
      }
      items39[3] = tmp86Result12;
      const items40 = [tmp63.box, ,];
      if (boxFocused) {
        boxFocused = tmp63.boxFocused;
      }
      items40[1] = boxFocused;
      let boxSending = sending;
      if (sending) {
        boxSending = tmp63.boxSending;
      }
      const obj15 = { style: null, children: null };
      items40[2] = boxSending;
      obj15.style = items40;
      let tmp86Result13 = null;
      if (queued.length > 0) {
        const obj16 = { projectId, queued };
        tmp86Result13 = tmp86(tmp45(stringResult1[57]), obj16);
      }
      const items41 = [tmp86Result13, , ,];
      let tmp108Result = null;
      if (null != replyingTo) {
        tmp108Result = null;
        if (null != onCancelReply) {
          const obj17 = { style: tmp63.replyBar, children: null };
          const obj18 = {
            style: tmp63.replyTarget,
            onPress: onJumpToReplying,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl6 = intl(stringResult1[11]).intl;
          const obj19 = { username: stringResult };
          obj18.accessibilityLabel = intl6.formatToPlainString(intl(stringResult1[11]).t.EpJL4E, obj19);
          const obj20 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: null };
          const intl7 = intl(stringResult1[11]).intl;
          const obj21 = {
            userHook(arg0, arg1) {
              str = "text-default";
              if ("assistant" === replyingTo.role) {
                str = "text-brand";
              }
              return application_id(Text_Text.Text, { variant: "body-sm/semibold", color: str, children }, arg1);
            },
          };
          obj20.children = intl7.format(intl(stringResult1[11]).t["8E4GxS"], obj21);
          const items42 = [tmp86(intl(stringResult1[56]).Text, obj20)];
          // // eliminated: always false
          items42[1] = null;
          obj18.children = items42;
          const items43 = [tmp108(tmp89, obj18)];
          const obj22 = {
            hitSlop: 8,
            onPress: onCancelReply,
            accessibilityRole: "button",
            accessibilityLabel: null,
            children: null,
          };
          const intl8 = intl(stringResult1[11]).intl;
          obj22.accessibilityLabel = intl8.string(intl(stringResult1[11]).t.jSnJGT);
          const obj23 = { size: "xs", color: tmp45(stringResult1[9]).colors.ICON_MUTED };
          obj22.children = tmp86(intl(stringResult1[58]).CircleXIcon, obj23);
          items43[1] = tmp86(tmp89, obj22);
          obj17.children = items43;
          tmp108Result = tmp108(tmp87, obj17);
        }
      }
      items41[1] = tmp108Result;
      let tmp86Result14 = null;
      if (!tmp2) {
        const obj24 = { projectId, disabled: !canSend };
        tmp86Result14 = tmp86(tmp45(stringResult1[59]), obj24);
      }
      items41[2] = tmp86Result14;
      const obj25 = { style: null, children: null };
      if (tmp10) {
        obj25.style = tmp63.boxContentsStacked;
        const items44 = [tmp86Result9];
        const obj26 = { style: tmp63.actionsRow, children: null };
        if (!sending) {
          const obj27 = { children: null };
          const items45 = [tmp86Result];
          const obj28 = { style: tmp63.actionsAccessory, children: stackedAccessory };
          items45[1] = tmp86(tmp87, obj28);
          obj27.children = items45;
          const items46 = [tmp108(canSend, obj27), tmp86Result10];
          obj26.children = items46;
          items44[1] = tmp108(tmp87, obj26);
          obj25.children = items44;
        }
        const obj29 = { style: tmp63.sendingStatus, accessibilityLiveRegion: "polite", children: null };
        const items47 = [tmp86(intl(stringResult1[60]).AILoader, { size: 10, color: "text-subtle" })];
        if (stateFromStores) {
          const obj30 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          intl = intl(stringResult1[11]).intl;
          stringResult1 = intl.string(tmp45(stringResult1[12]).L9EDub);
          obj30.children = stringResult1;
          let tmp86Result15 = tmp86(intl(stringResult1[56]).Text, obj30);
        } else {
          const obj31 = { text: null, variant: "body-xs/medium", color: "text-subtle", duration: null };
          const intl10 = intl(stringResult1[11]).intl;
          obj31.text = intl10.string(tmp45(stringResult1[12]).L9EDub);
          obj31.duration = intl(stringResult1[62]).INDICATOR_PASS_MS;
          tmp86Result15 = tmp86(intl(stringResult1[61]).AIShimmer, obj31);
        }
        items47[1] = tmp86Result15;
        obj29.children = items47;
        tmp108(tmp87, obj29);
      } else {
        obj25.style = tmp63.boxContents;
        const items48 = [tmp86Result, , ,];
        let tmp86Result16 = null;
        if (conjureAgentHiddenMode) {
          const obj32 = {
            style: null,
            hitSlop: 4,
            onPress: null,
            accessibilityRole: "button",
            accessibilityLabel: null,
            testID: "conjure-collaborator-chat-pill",
            children: null,
          };
          const items49 = [tmp63.prefixPill];
          const obj33 = { marginBottom: bound + (token - 24) / 2 };
          items49[1] = obj33;
          obj32.style = items49;
          obj32.onPress = callback13;
          const intl9 = intl(stringResult1[11]).intl;
          obj32.accessibilityLabel = intl9.string(tmp45(stringResult1[12])["Qcs+fU"]);
          const obj34 = {
            variant: "body-sm/semibold",
            color: "text-brand",
            children: intl(stringResult1[17]).CONJURE_AGENT_HIDDEN_PREFIX,
          };
          obj32.children = tmp86(intl(stringResult1[56]).Text, obj34);
          tmp86Result16 = tmp86(tmp89, obj32);
        }
        items48[1] = tmp86Result16;
        items48[2] = tmp86Result9;
        items48[3] = tmp86Result10;
        obj25.children = items48;
        items41[3] = tmp108(tmp87, obj25);
        obj15.children = items41;
        items39[4] = tmp108(tmp87, obj15);
        obj11.children = items39;
        return tmp108(tmp87, obj11);
      }
    } else if ("" !== str5) {
      let str9 = intl(stringResult1[28]).withConjureMentionNames(str5);
      const intlResult13 = intl(stringResult1[28]);
    } else {
      str9 = replyingTo.previewFallback;
      if (str9 == null) {
        str9 = "";
      }
    }
    const intlResult12 = intl(stringResult1[53]);
  } else {
    let intl2 = intl(stringResult1[11]).intl;
    const tmp45Result2 = tmp45(stringResult1[12]);
    if (aiPaused) {
      let zZ9NgM = tmp45Result2.Z0hyNL;
    } else if (canSend) {
      if (conjureAgentHiddenMode) {
        let prop = tmp45Result2["0/ll2Z"];
      } else {
        prop = running ? tmp45Result2["0BJa/0"] : tmp45Result2.TEeU7z;
      }
    } else {
      zZ9NgM = tmp45Result2.zZ9NgM;
    }
    intl2.string(zZ9NgM);
  }
}
