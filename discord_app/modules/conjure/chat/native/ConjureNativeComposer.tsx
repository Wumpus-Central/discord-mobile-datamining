// discord_app/modules/conjure/chat/native/ConjureNativeComposer.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import RunAfterInteractionsUtils from "../../../../utils/native/RunAfterInteractionsUtils.tsx";
import WarningIcon from "../../../../design/components/Icon/native/redesign/generated/WarningIcon.tsx";
import PlusLargeIcon from "../../../../design/components/Icon/native/redesign/generated/PlusLargeIcon.tsx";
import MusicIcon from "../../../../design/components/Icon/native/redesign/generated/MusicIcon.tsx";
import ImageCarousel from "../../../../components_native/chat/ImageCarousel.tsx";
import ChatArrowRightIcon from "../../../../design/components/Icon/native/redesign/generated/ChatArrowRightIcon.tsx";
import ArrowLargeUpIcon from "../../../../design/components/Icon/native/redesign/generated/ArrowLargeUpIcon.tsx";
import FileUpIcon from "../../../../design/components/Icon/native/redesign/generated/FileUpIcon.tsx";
import ChatInputParser from "../../../chat_input/native/ChatInputParser.tsx";
import ChatInputNativeCommandsDefault from "../../../chat_input/native/ChatInputNativeCommands.tsx";
import ChatInputActionButtonDefault from "../../../chat_input/native/action_buttons/ChatInputActionButton.tsx";
import ChatInputActionButtonTransitionItemDefault from "../../../chat_input/native/action_buttons/ChatInputActionButtonTransitionItem.tsx";
import ImagesIcon from "../../../../design/components/Icon/native/redesign/generated/ImagesIcon.tsx";
import FiltersHorizontalIcon from "../../../../design/components/Icon/native/redesign/generated/FiltersHorizontalIcon.tsx";
import conjureStoredAttachments2 from "../conjureStoredAttachments.tsx";
import conjureComposerPrefill2 from "../conjureComposerPrefill.tsx";
import ConjureModelSettingsSheet from "../../model_settings/native/ConjureModelSettingsSheet.tsx";
import conjureMentions from "../conjureMentions.tsx";
import StopIcon from "../../../../design/components/Icon/native/redesign/generated/StopIcon.tsx";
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
  const onRemove = draft.onRemove;
  const tmp = closure_16();
  items = [onRemove, draft.localId];
  const token = useToken.useToken(nativeDefault.colors.TEXT_OVERLAY_LIGHT);
  const callback = noop.useCallback(() => onRemove(draft.localId), items);
  const obj3 = {
    itemKey: String(draft.localId),
    uri: null,
    fileName: null,
    isImage: null,
    isVideo: null,
    accessibilityLabel: null,
    removeAccessibilityLabel: null,
    onRemove: null,
    children: null,
  };
  let str = draft.previewUrl;
  if (str == null) {
    str = "";
  }
  obj3.uri = str;
  ({ name: obj2.fileName, contentType } = draft);
  obj3.isImage = contentType.startsWith("image/");
  const contentType2 = draft.contentType;
  obj3.isVideo = contentType2.startsWith("video/");
  if ("uploading" === draft.status) {
    const intl3 = util.intl;
    const obj5 = { name: draft.name };
    let formatToPlainStringResult = intl3.formatToPlainString(_modDef4451.MWTYwv, obj5);
  } else if (null != draft.errorText) {
    const intl2 = util.intl;
    ({ name: obj4.name, errorText: obj4.error } = draft);
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4451.U2WbGx, { name: null, error: null });
    const obj6 = { name: null, error: null };
  } else {
    const intl = util.intl;
    const obj7 = { name: draft.name };
    formatToPlainStringResult = intl.formatToPlainString(util.t.MJHFt9, obj7);
  }
  obj3.accessibilityLabel = formatToPlainStringResult;
  const intl4 = util.intl;
  obj3.removeAccessibilityLabel = intl4.formatToPlainString(util.t.FxKgb3, { name: draft.name });
  obj3.onRemove = callback;
  if ("uploading" === draft.status) {
    const obj9 = { style: tmp.draftOverlay, children: null };
    const obj10 = { size: "small", color: token };
    obj9.children = application_id(timestampProducer, obj10);
    let tmp7Result = application_id(React5, obj9);
  } else {
    tmp7Result = null;
    if ("error" === draft.status) {
      const obj19 = { style: tmp.draftOverlay, children: null };
      const obj20 = { size: "sm", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
      obj19.children = application_id(WarningIcon.WarningIcon, obj20);
      tmp7Result = application_id(React5, obj19);
    }
  }
  obj3.children = tmp7Result;
  return application_id(ImageCarousel.ImageCarouselTile, obj3);
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, Pressable: metroImportDefault, View: closure_8, StyleSheet } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const PX_8 = nativeDefault.space.PX_8;
let createStyles = fn(5310);
let obj2 = {
  pill: {
    backgroundColor: nativeDefault.colors.MENTION_BACKGROUND,
    color: nativeDefault.colors.MENTION_FOREGROUND,
    borderRadius: nativeDefault.radii.xs,
  },
};
let closure_15 = createStyles.createStyles(obj2);
createStyles = fn(5310);
let obj5 = {
  container: null,
  containerFlushTop: null,
  box: null,
  boxFocused: null,
  boxContentsStacked: null,
  actionsRow: null,
  actionsAccessory: null,
  boxContents: null,
  input: null,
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
obj5.boxContentsStacked = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.space.PX_4,
};
let obj9 = {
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
let obj10 = {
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
let obj11 = {
  flexDirection: "row",
  alignItems: "flex-end",
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL,
  paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL,
  gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP,
};
obj5.input = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
let obj12 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
obj5.inputStacked = { paddingHorizontal: nativeDefault.space.PX_4 };
obj5.draftCarousel = { marginTop: -fn(11566).IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 };
let obj14 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj14.alignItems = "center";
obj14.justifyContent = "center";
obj14.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX;
obj5.draftOverlay = obj14;
let size = {
  width: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH,
  height: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT,
};
obj5.trailingButton = size;
obj5.trailingSlot = { alignItems: "center", justifyContent: "center" };
let obj13 = { paddingHorizontal: nativeDefault.space.PX_4 };
obj5.sendButton = { borderRadius: nativeDefault.radii.round };
const size1 = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj5.promptSendButton = size1;
let obj15 = { borderRadius: nativeDefault.radii.round };
obj5.sendButtonActive = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
let obj16 = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
obj5.sendIconActive = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
const size2 = {
  width: nativeDefault.space.PX_20,
  height: nativeDefault.space.PX_20,
  tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT,
};
obj5.promptSendIcon = size2;
let obj17 = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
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
  closure_13 = undefined;
  closure_14 = undefined;
  let str;
  closure_16 = undefined;
  getItemKey = undefined;
  let callback;
  let pill;
  let callback1;
  closure_22 = undefined;
  c23 = undefined;
  let ref;
  let conjureAttachmentDraftList;
  let first1;
  closure_27 = undefined;
  c28 = undefined;
  c29 = undefined;
  let callback2;
  let first2;
  closure_33 = undefined;
  let conjureStoredAttachments;
  let memo1;
  closure_36 = undefined;
  closure_37 = undefined;
  let start;
  closure_39 = undefined;
  let callback6;
  let onRemove;
  let callback7;
  let callback9;
  let callback10;
  closure_45 = undefined;
  c46 = undefined;
  let callback11;
  let callback12;
  let stateFromStores1;
  let callback13;
  let token4;
  let callback14;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  closure_13 = tmp;
  closure_14 = tmp2;
  let num = 1;
  const first = onInterrupt(
    onDraftHasTextChange.useState(() =>
      conjureComposerPills.decodeConjurePills(ConjureComposerDraftStore.getDraft(closure_0)),
    ),
    1,
  )[0];
  const tmp5 = onInterrupt(onDraftHasTextChange.useState(first.text), 2);
  str = tmp5[0];
  closure_16 = tmp5[1];
  const conjureLinkPrefetch = require("conjureLinkEmbeds").useConjureLinkPrefetch(str);
  getItemKey = onDraftHasTextChange.useRef(first.pills);
  onDraftHasTextChange.useRef(str);
  items = [str];
  const effect = onDraftHasTextChange.useEffect(() => {
    closure_18.current = str;
  }, items);
  let items1 = [projectId];
  callback = onDraftHasTextChange.useCallback((current) => {
    const obj = ConjureChatActionCreators;
    obj.setComposerDraft(closure_0, conjureComposerPills.encodeConjurePills(current, closure_17.current));
    closure_16(current);
  }, items1);
  const tmp11 = str();
  pill = tmp11;
  let items2 = [tmp11];
  callback1 = onDraftHasTextChange.useCallback((arr, arg1) => {
    let isIOSResult = null == arg1;
    if (isIOSResult) {
      isIOSResult = PlatformUtils.isIOS();
    }
    if (!isIOSResult) {
      const obj2 = ChatInputNativeCommandsDefault;
      const obj3 = conjureComposerPills;
      obj2.updateTextBlocks(
        ref.current,
        obj3.conjurePillNodes(arr, closure_17.current, ChatInputParser.convertToNativeStyle(pill.pill)),
        arg1,
      );
    }
  }, items2);
  let tmp13 = "" !== str.trim();
  closure_22 = tmp13;
  const items3 = [tmp13, onDraftHasTextChange];
  const effect1 = onDraftHasTextChange.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_22);
    }
    return tmpResult;
  }, items3);
  let obj2 = require("conjureLinkEmbeds");
  [num2, tmp16] = onInterrupt(onDraftHasTextChange.useState(null), 2);
  c23 = tmp16;
  ref = onDraftHasTextChange.useRef(null);
  const tmp18 = onInterrupt(onDraftHasTextChange.useState(projectId), 2);
  if (tmp18[0] !== projectId) {
    tmp18[1](projectId);
    tmp16(null);
  }
  const items4 = [projectId];
  const effect2 = obj.useEffect(() => {
    const decodeConjurePillsResult = conjureComposerPills.decodeConjurePills(
      ConjureComposerDraftStore.getDraft(closure_0),
    );
    closure_17.current = decodeConjurePillsResult.pills;
    closure_16(decodeConjurePillsResult.text);
    ChatInputNativeCommandsDefault.setText(ref.current, decodeConjurePillsResult.text);
    callback1(decodeConjurePillsResult.text);
  }, items4);
  const items5 = [flag];
  const effect3 = obj.useEffect(() => {
    if (flag) {
      ChatInputNativeCommandsDefault.blur(ref.current);
    }
  }, items5);
  const tmp15 = onInterrupt(onDraftHasTextChange.useState(null), 2);
  conjureAttachmentDraftList = require("conjureAttachmentDrafts").useConjureAttachmentDraftList(projectId, "chat");
  let tmp3Result = onInterrupt(onDraftHasTextChange.useState([]), 2);
  first1 = tmp3Result[0];
  closure_27 = tmp3Result[1];
  const items6 = [null != onSendFiles, first1, conjureAttachmentDraftList];
  const memo = obj.useMemo(() => {
    if (closure_13) {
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
  const tmp6Result = require("conjureAttachmentDrafts");
  [boxFocused, c28] = onInterrupt(onDraftHasTextChange.useState(false), 2);
  const tmp3Result4 = onInterrupt(onDraftHasTextChange.useState(false), 2);
  [tmp27, c29] = onInterrupt(onDraftHasTextChange.useState(null), 2);
  callback2 = obj.useCallback(() => {
    ChatInputNativeCommandsDefault.focus(ref.current);
    ChatInputNativeCommandsDefault.openSystemKeyboard(ref.current);
  }, []);
  const items7 = [focusRequest, callback2];
  const effect4 = obj.useEffect(() => {
    if (null != focusRequest) {
      callback2();
    }
  }, items7);
  onDraftHasTextChange.useRef(null);
  const effect5 = obj.useEffect(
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
  const tmp3Result5 = onInterrupt(onDraftHasTextChange.useState(null), 2);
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
  const callback3 = obj.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.height);
  }, []);
  const tmp3Result6 = onInterrupt(onDraftHasTextChange.useState(null), 2);
  first2 = tmp3Result6[0];
  closure_33 = tmp3Result6[1];
  const items8 = [callback, str, callback1];
  const callback4 = obj.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    closure_33(end);
  }, items8);
  const tmp6Result10 = require("conjureComposerPrefill");
  conjureStoredAttachments = require("conjureStoredAttachments").useConjureStoredAttachments(projectId);
  const items9 = [str, first2, canSend, flag, null != onSendFiles];
  memo1 = obj.useMemo(() => {
    let result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_13) {
            result = conjureMentions.findConjureMentionQuery(str, tmp);
          }
        }
      }
    }
    return result;
  }, items9);
  let text;
  const tmp6Result11 = require("conjureStoredAttachments");
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp39Result = running(onSend[27])(projectId, text);
  closure_36 = tmp39Result;
  const tmp39 = running(onSend[27]);
  let str2 = null;
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp38ResultResult = running(onSend[27])(projectId, str2, false);
  closure_37 = tmp38ResultResult;
  start = undefined;
  if (memo1 != null) {
    start = memo1.start;
  }
  if (start == null) {
    start = null;
  }
  const items10 = [start, projectId];
  const effect6 = obj.useEffect(() => {
    if (null != start) {
      conjureStoredAttachments = conjureStoredAttachments2.fetchConjureStoredAttachments(closure_0);
    }
  }, items10);
  const items11 = [memo1, tmp39Result, conjureStoredAttachments];
  const memo2 = obj.useMemo(() => {
    if (null == memo1) {
      items = [];
    } else {
      items = conjureMentions.filterConjureMentionCandidates(closure_36, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items11);
  const items12 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj.useCallback((kind) => {
    if (null != memo1) {
      const current = closure_17.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        let combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        let name = projectId(onSend[16]).conjureUserPillLabel(kind.user.id);
        const obj = projectId(onSend[16]);
      } else {
        name = kind.file.name;
      }
      const conjurePillTextResult = projectId(onSend[16]).conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: null };
      let conjureFilePillIconResult = null;
      if ("user" !== kind.kind) {
        conjureFilePillIconResult = projectId(onSend[16]).conjureFilePillIcon();
        const obj4 = projectId(onSend[16]);
      }
      obj3.icon = conjureFilePillIconResult;
      const result = current.set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, memo1.start) + combined1;
      const sum1 = sum + str.slice(memo1.end);
      const sum2 = memo1.start + combined1.length;
      callback(sum1);
      closure_33(sum2);
      const obj2 = projectId(onSend[16]);
      running(onSend[20]).setText(ref.current, sum1);
      const obj5 = running(onSend[20]);
      running(onSend[20]).setSelectedRange(ref.current, sum2, 0);
      callback1(sum1);
      let hasItem = "file" === kind.kind;
      if (hasItem) {
        const CONJURE_VIEWABLE_IMAGE_TYPES = projectId(onSend[28]).CONJURE_VIEWABLE_IMAGE_TYPES;
        hasItem = CONJURE_VIEWABLE_IMAGE_TYPES.has(kind.file.content_type);
      }
      if (hasItem) {
        const attachmentUrl = projectId(onSend[29]).getAttachmentUrl(current, kind.file.id);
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
        const obj7 = projectId(onSend[29]);
      }
      const obj6 = running(onSend[20]);
    }
  }, items12);
  const tmp38Result = running(onSend[27]);
  const token = require("useToken").useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_SIZE);
  const tmp6Result12 = require("useToken");
  const token1 = require("useToken").useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT);
  const tmp6Result13 = require("useToken");
  const token2 = require("useToken").useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH);
  const tmp6Result14 = require("useToken");
  const token3 = require("useToken").useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_MARGIN);
  const tmp6Result15 = require("useToken");
  const items13 = [sending];
  const stateFromStores = require("initialize").useStateFromStores(items13, () => sending.useReducedMotion);
  const bound = Math.max(0, (token1 - token) / 2);
  const bound1 = Math.min(closure_14, Math.max(0, (token - 20) / 2));
  const bound2 = Math.min(120, Math.max(token, num2));
  if (undefined !== stackedAccessory) {
    num = 2;
  }
  const bound3 = Math.max(Math.min(120, 20 * num + 2 * bound1), bound2);
  const tmp56 = closure_16();
  closure_39 = tmp56;
  const items14 = [projectId, null != onSendFiles, first1.length];
  callback6 = obj.useCallback((arr) => {
    if (0 !== arr.length) {
      if (closure_13) {
        let length = first1.length;
      } else {
        length = projectId(onSend[22]).getConjureAttachmentDrafts(substr, "chat").length;
        let obj = projectId(onSend[22]);
      }
      const diff = projectId(onSend[28]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[11]).intl;
        let obj2 = { count: projectId(onSend[28]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        _undefined3(intl.formatToPlainString(running(onSend[12]).Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_13) {
        closure_27((arg0) => {
          items = [
            ...arg0,
            ...substr.map((file) => {
              const obj = { localId: null, file, errorText: null };
              closure_19 = tmp + 1;
              obj.localId = +closure_19;
              let result;
              if (null != file.size) {
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  result = substr(dependencyMap[22]).conjureAttachmentTooLargeText(file.contentType);
                  const tmp3Result = substr(dependencyMap[22]);
                }
                obj2 = substr(dependencyMap[28]);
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
              obj4.errorText = substr(onSend[22]).conjureAttachmentTooLargeText(name.contentType);
              obj3.draft = obj4;
              const tmpResult = substr(onSend[22]);
            }
            return obj3;
          }
          const obj5 = { draft: null, upload: null };
          const obj6 = {};
          const merged1 = Object.assign(obj);
          obj6.status = "uploading";
          obj5.draft = obj6;
          obj5.upload = function upload() {
            return name(onSend[31]).uploadConjurePickedFile(substr, name);
          };
          obj3 = obj5;
        });
        let result = projectId(onSend[22]).addConjureAttachmentDrafts(substr, "chat", mapped);
        let obj3 = projectId(onSend[22]);
      }
    }
  }, items14);
  const items15 = [projectId, null != onSendFiles];
  onRemove = obj.useCallback((id) => {
    closure_0 = id;
    if (closure_13) {
      closure_27((arr) => arr.filter((localId) => localId.localId !== id));
    } else {
      const result = conjureAttachmentDrafts.removeConjureAttachmentDraft(closure_0, "chat", id);
    }
  }, items15);
  const items16 = [callback6];
  callback7 = obj.useCallback(
    confirmBeforeSend(function* () {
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
          return { value: "IconComponent", done: "IconComponent" };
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
                value: projectId(19582).pickConjurePhotos(
                  "mixed",
                  projectId(19244).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE,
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
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp10) {
          dependencyMap = tmp;
          throw tmp10;
        }
      }
    }),
    items16,
  );
  const items17 = [callback6, canSend];
  const callback8 = obj.useCallback((nativeEvent) => {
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
  }, items17);
  _require = confirmBeforeSend((types) => {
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
          return { value: "IconComponent", done: "IconComponent" };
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
              const obj6 = { value: types(onSend[32]).handleDocumentSelection(obj5), done: false };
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
                    name: types(closure_1_2[31]).pickedName(uri.uri, uri.name),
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
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          c4 = tmp;
          throw tmp17;
        }
      }
    })();
  });
  const items18 = [callback6];
  callback9 = obj.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items18);
  const items19 = [onSendToOtherProjects, callback];
  callback10 = obj.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      let obj = projectId(onSend[26]);
      tmp(obj.withConjureMentionNames(projectId(onSend[16]).encodeConjurePills(current, closure_17.current)), () => {
        if (ref.current === current) {
          const _Map = Map;
          const map = new Map();
          closure_17.current = map;
          callback("");
          ChatInputNativeCommandsDefault.setText(ref.current, "");
        }
      });
      const obj2 = projectId(onSend[16]);
    }
  }, items19);
  const items20 = [callback7, callback9, onSendToOtherProjects, callback10];
  const memo3 = obj.useMemo(() => {
    const obj = { label: null, IconComponent: null, action: null };
    const intl = util.intl;
    obj.label = intl.string(_modDef4451["51+9lc"]);
    obj.IconComponent = ImagesIcon.ImagesIcon;
    obj.action = callback7;
    items = [obj, ,];
    const obj2 = { label: null, IconComponent: null, action: null };
    const intl2 = util.intl;
    obj2.label = intl2.string(_modDef4451["10ljr2"]);
    obj2.IconComponent = MusicIcon.MusicIcon;
    obj2.action = function action() {
      items = [closure_0(onSend[35]).types.audio];
      return callback9(items);
    };
    items[1] = obj2;
    const obj3 = { label: null, IconComponent: null, action: null };
    const intl3 = util.intl;
    obj3.label = intl3.string(_modDef4451.aotDee);
    obj3.IconComponent = FileUpIcon.FileUpIcon;
    obj3.action = function action() {
      return callback9();
    };
    items[2] = obj3;
    if (null != onSendToOtherProjects) {
      const obj4 = { label: null, IconComponent: null, action: null };
      const intl4 = util.intl;
      obj4.label = intl4.string(_modDef4451["5HmLrK"]);
      obj4.IconComponent = ChatArrowRightIcon.ChatArrowRightIcon;
      obj4.action = callback10;
      const items1 = [obj4];
      let items2 = items1;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items2, 3);
    return items;
  }, items20);
  const tmp6Result16 = require("initialize");
  let tmp64 = "" !== str.trim();
  if (!tmp64) {
    let tmp65 = !tmp;
    if (!tmp) {
      tmp65 = memo.length > 0;
    }
    tmp64 = tmp65;
  }
  closure_45 = tmp64;
  let tmp66 = canSend;
  if (canSend) {
    tmp66 = tmp64;
  }
  if (tmp66) {
    tmp66 = everyResult;
  }
  c46 = tmp66;
  const items21 = [callback];
  callback11 = obj.useCallback(() => {
    closure_17.current = new Map();
    callback("");
    const map = new Map();
    ChatInputNativeCommandsDefault.setText(ref.current, "");
    _undefined3(null);
    _undefined(null);
  }, items21);
  const items22 = [callback2, callback];
  const imperativeHandle = obj.useImperativeHandle(
    projectId.ref,
    () => ({
      focus: callback2,
      blur() {
        return running(onSend[20]).blur(ref.current);
      },
      replaceText(arg0) {
        closure_1_17.current = new Map();
        callback(arg0);
        const map = new Map();
        running(onSend[20]).setText(ref.current, arg0);
        callback2();
      },
    }),
    items22,
  );
  const items23 = [
    onSend,
    confirmBeforeSend,
    onSendFiles,
    first1,
    projectId,
    tmp66,
    str,
    tmp38ResultResult,
    callback11,
  ];
  callback12 = obj.useCallback(() => {
    function commitSend() {
      const self = this;
      const apply = closure_1.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    closure_1 = async function _commitSend() {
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
          return { value: "IconComponent", done: "IconComponent" };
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
              const obj6 = commitSend(19384);
              const conjureTypedMentions = obj6.resolveConjureTypedMentions(
                commitSend(19620).encodeConjurePills(str, ref.current),
                closure_1_37,
              );
              if (null == onSendFiles) {
                const result = commitSend(19422).takeConjureAttachmentRefs(closure_0, "chat");
                if (c2 != null) {
                  let tmp13;
                  if (result.length > 0) {
                    tmp13 = result;
                  }
                  tmp12(conjureTypedMentions, tmp13);
                }
                callback11();
                c2 = 3;
                const tmp22Result = commitSend(19422);
              } else {
                c1 = 1;
                c2 = 1;
                const obj4 = {
                  value: tmp28(
                    conjureTypedMentions,
                    first1.map((file) => file.file),
                  ),
                  done: false,
                };
                return obj4;
              }
              const obj7 = commitSend(19620);
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 !== 2) {
            if (value) {
              closure_1_27([]);
              callback11();
            }
          }
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp17) {
          c2 = tmp;
          throw tmp17;
        }
      }
    };
    if (c46) {
      if (null == confirmBeforeSend) {
        commitSend();
      } else {
        tmp(() => {
          commitSend();
        });
      }
    }
  }, items23);
  everyResult = memo.every((status) => "ready" === status.status);
  const items24 = [focusRequest];
  const items25 = [projectId];
  stateFromStores1 = require("initialize").useStateFromStores(
    items24,
    () => null != ConjureModelSettingsStore.getModelSettings(closure_0),
    items25,
  );
  const items26 = [projectId];
  callback13 = obj.useCallback(() => {
    const obj2 = {
      content: application_id(ConjureModelSettingsSheetDefault, { projectId }),
      key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items26);
  const tmp6Result17 = require("initialize");
  token4 = require("useToken").useToken(tmp38(tmp7[9]).colors.ICON_MUTED);
  const items27 = [sending, tmp64, running, stateFromStores1, tmp66];
  const memo4 = obj.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_45) {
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
  }, items27);
  const items28 = [tmp56, undefined !== stackedAccessory, token4, canSend, onInterrupt, callback13, callback12];
  callback14 = obj.useCallback((key) => {
    if ("sending" === key.key) {
      items = [, ,];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_39);
      let promptSendButton2 = closure_14;
      if (closure_14) {
        promptSendButton2 = closure_39.promptSendButton;
      }
      const obj2 = { style: null, accessibilityState: null, children: null };
      items[2] = promptSendButton2;
      obj2.style = items;
      obj2.accessibilityState = { busy: true };
      if (closure_14) {
        let tintColor = token4;
      } else {
        tintColor = closure_39.sendIconActive.tintColor;
      }
      const obj3 = { size: "small", color: tintColor };
      obj2.children = application_id(timestampProducer, obj3);
      application_id(React5, obj2);
    } else {
      if ("stop" === key.key) {
        const obj4 = {
          style: closure_39.trailingButton,
          IconComponent: StopIcon.StopIcon,
          onPress: onInterrupt,
          disabled: null == onInterrupt,
          accessibilityLabel: null,
        };
        const intl3 = util.intl;
        obj4.accessibilityLabel = intl3.string(_modDef4451.wiguT0);
        let tmp42Result = application_id(ChatInputActionButtonDefault, obj4);
      } else if ("models" === key.key) {
        const obj5 = {
          style: closure_39.trailingButton,
          IconComponent: FiltersHorizontalIcon.FiltersHorizontalIcon,
          onPress: callback13,
          disabled: !canSend,
          accessibilityLabel: null,
        };
        const intl2 = util.intl;
        obj5.accessibilityLabel = intl2.string(_modDef4451["3E7Yc0"]);
        tmp42Result = application_id(ChatInputActionButtonDefault, obj5);
      } else {
        const items1 = [, ,];
        ({ trailingButton: arr2[0], sendButton: arr2[1] } = closure_39);
        let promptSendButton = closure_14;
        if (closure_14) {
          promptSendButton = closure_39.promptSendButton;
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
        obj.activeStyle = closure_39.sendButtonActive;
        obj.activeIconStyle = closure_14 ? closure_39.promptSendIcon : closure_39.sendIconActive;
        obj.IconComponent = ArrowLargeUpIcon.ArrowLargeUpIcon;
        const intl = util.intl;
        obj.accessibilityLabel = intl.string(util.t.geKm7t);
        obj.onPress = callback12;
        obj.disabled = !key.sendable;
        tmp42Result = application_id(ChatInputActionButtonDefault, obj);
      }
      return tmp42Result;
    }
  }, items28);
  const items29 = [callback14];
  const items30 = [onFocusChange];
  const callback15 = obj.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback14(arg1) };
    return application_id(ChatInputActionButtonTransitionItemDefault, obj, arg0);
  }, items29);
  const items31 = [onFocusChange];
  const callback16 = obj.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items30);
  let tmp78 = null != tmp27;
  const callback17 = obj.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items31);
  if (!tmp78) {
    tmp78 = memo.length > 0;
  }
  if (!tmp78) {
    tmp78 = memo2.length > 0;
  }
  let num3 = 0;
  if (undefined === stackedAccessory) {
    num3 = bound;
  }
  let obj3 = {
    style: { paddingBottom: num3 },
    children: canSend(require("ContextMenu").ContextMenu, {
      items: memo3,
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
        obj.accessibilityLabel = intl.string(_modDef4451.hFS71Z);
        obj.accessibilityActions = accessibilityActions;
        obj.onAccessibilityAction = onAccessibilityAction;
        return application_id(ChatInputActionButtonDefault, obj);
      },
    }),
  };
  const tmp79Result = canSend(onSendFiles, obj3);
  const items32 = [undefined !== stackedAccessory ? tmp56.inputStacked : tmp56.input];
  let num4 = 0;
  if (undefined === stackedAccessory) {
    num4 = bound;
  }
  let obj5 = { style: items32, onPress: callback2, disabled: bound2 >= bound3, accessible: false, children: null };
  items32[1] = { marginBottom: num4, height: bound3 };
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
    let intl2 = tmp6(tmp7[11]).intl;
    obj7.accessibilityLabel = intl2.string(tmp38(tmp7[12]).ldNl9x);
    obj7.onBeginFocus = callback16;
    obj7.onEndBlur = callback17;
    obj7.onChangeContentSize = callback3;
    obj7.onSelectionOrTextChange = callback4;
    obj7.onPasteImage = callback8;
    obj6.children = tmp79(tmp83, obj7);
    obj5.children = tmp79(tmp80, obj6);
    const tmp79Result5 = tmp79(onSendToOtherProjects, obj5);
    const obj8 = { style: null, children: null };
    const items33 = [tmp56.trailingSlot];
    let size = { width: token2 + 2 * token3, height: token1 };
    items33[1] = size;
    obj8.style = items33;
    if (stateFromStores) {
      let callback14Result = callback14(memo4[0]);
    } else {
      const obj9 = { items: memo4, renderItem: callback15, getItemKey };
      callback14Result = tmp79(tmp6(tmp7[48]).TransitionGroup, obj9);
    }
    obj8.children = callback14Result;
    const tmp79Result6 = tmp79(tmp80, obj8);
    const items34 = [tmp56.container];
    let containerFlushTop = tmp2;
    if (tmp2) {
      containerFlushTop = !tmp78;
    }
    if (containerFlushTop) {
      containerFlushTop = tmp56.containerFlushTop;
    }
    const obj10 = { style: null, children: null };
    items34[1] = containerFlushTop;
    obj10.style = items34;
    const obj11 = { projectId, suggestions: memo2, onSelect: callback5 };
    const items35 = [tmp79(tmp38(tmp7[49]), obj11), , , ,];
    let tmp79Result7 = null;
    if (null != tmp27) {
      const obj12 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp27 };
      tmp79Result7 = tmp79(tmp6(tmp7[50]).Text, obj12);
    }
    items35[1] = tmp79Result7;
    items35[2] = memo.map((errorText) => {
      let tmp = null;
      if (null != errorText.errorText) {
        const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: null };
        const intl = projectId(onSend[11]).intl;
        ({ name: obj2.name, errorText: obj2.error } = errorText);
        obj.children = intl.formatToPlainString(running(onSend[12]).U2WbGx, { name: null, error: null });
        tmp = canSend(projectId(onSend[50]).Text, obj, errorText.localId);
        const obj3 = { name: null, error: null };
      }
      return tmp;
    });
    let tmp79Result8 = null;
    if (memo.length > 0) {
      const obj13 = {
        visible: true,
        style: tmp56.draftCarousel,
        children: memo.map((draft) => application_id(ConjureNativeDraftTile, { draft, onRemove }, draft.localId)),
      };
      tmp79Result8 = tmp79(tmp6(tmp7[14]).ImageCarouselRow, obj13);
    }
    items35[3] = tmp79Result8;
    const items36 = [tmp56.box];
    if (boxFocused) {
      boxFocused = tmp56.boxFocused;
    }
    const obj14 = { style: null, children: null };
    items36[1] = boxFocused;
    obj14.style = items36;
    const obj15 = { style: null, children: null };
    if (tmp2) {
      obj15.style = tmp56.boxContentsStacked;
      const items37 = [tmp79Result5];
      const obj16 = { style: tmp56.actionsRow, children: null };
      const items38 = [tmp79Result, ,];
      const obj17 = { style: tmp56.actionsAccessory, children: stackedAccessory };
      items38[1] = tmp79(tmp80, obj17);
      items38[2] = tmp79Result6;
      obj16.children = items38;
      items37[1] = tmp91(tmp80, obj16);
      obj15.children = items37;
      let tmp94 = obj15;
    } else {
      obj15.style = tmp56.boxContents;
      const items39 = [tmp79Result, tmp79Result5, tmp79Result6];
      obj15.children = items39;
      tmp94 = obj15;
    }
    obj14.children = closure_13(tmp80, tmp94);
    items35[4] = tmp79(tmp80, obj14);
    obj10.children = items35;
    return closure_13(tmp80, obj10);
  } else {
    let intl = tmp6(tmp7[11]).intl;
    const tmp38Result2 = tmp38(tmp7[12]);
    if (aiPaused) {
      let zZ9NgM = tmp38Result2.Z0hyNL;
    } else if (!canSend) {
      zZ9NgM = tmp38Result2.zZ9NgM;
    }
    intl.string(zZ9NgM);
  }
}
