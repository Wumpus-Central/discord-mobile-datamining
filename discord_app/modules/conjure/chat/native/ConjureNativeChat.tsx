// discord_app/modules/conjure/chat/native/ConjureNativeChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import LinearGradientDefault from "../../../../../_runtime/05953_LinearGradient.js";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import _modDef7091 from "../../../../../_runtime/metro/07091__.js";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import conjureChatTurns from "../conjureChatTurns.tsx";
import ConjureTimelineTree from "../../agent_activity/ConjureTimelineTree.tsx";
import conjurePendingNativeCreate from "../../create/native/conjurePendingNativeCreate.tsx";
import conjureAttachmentDrafts from "../conjureAttachmentDrafts.tsx";
import conjurePublishCard from "../../publish/conjurePublishCard.tsx";
import ConjureClarification from "../../clarification/ConjureClarification.tsx";
import ConjureTodoState from "../../agent_activity/ConjureTodoState.tsx";
import ConjureSecretRequestState from "../../secrets/ConjureSecretRequestState.tsx";
import conjureCardOverrides from "../conjureCardOverrides.tsx";
import conjurePendingPlan from "../../plan/conjurePendingPlan.tsx";
import ConjureChatGrouping from "../ConjureChatGrouping.tsx";
import ConjureAppBuildRequest from "../../app_build_request/ConjureAppBuildRequest.tsx";
import conjureTranscriptScroll from "../conjureTranscriptScroll.tsx";
import ConjureTodoAgents from "../../agent_activity/ConjureTodoAgents.tsx";
import ConjureRepliedMessage from "../ConjureRepliedMessage.tsx";
import confirmManagedCopyEditDefault from "../../managed_copy/native/confirmManagedCopyEdit.tsx";
import ConjureMessageRowDefault from "ConjureMessageRow.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";
import ThemeStore from "../../../user_settings/ThemeStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjureManagedCopyStore from "../../managed_copy/ConjureManagedCopyStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";
import ConjureSettingsStore from "../../settings/ConjureSettingsStore.tsx";
import ConjureChatStore from "../ConjureChatStore.tsx";

const require = globalThis.__r;

require = fn;
function TranscriptFade(children) {
  children = children.children;
  const tmp = closure_25();
  let tmp3 = children;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: null, children: null };
    const obj3 = { style: tmp.transcript, children: null };
    const obj4 = { style: tmp.maskSolid };
    items = [collapsedCategories(hasOwnProperty, obj4), ,];
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = collapsedCategories(LinearGradientDefault, obj5);
    const obj6 = { style: null };
    const obj7 = { height: null };
    const _Math = Math;
    obj7.height = Math.max(0, children.clearance - 52);
    obj6.style = obj7;
    items[2] = collapsedCategories(hasOwnProperty, obj6);
    obj3.children = items;
    obj2.maskElement = closure_1_19(hasOwnProperty, obj3);
    obj2.children = children;
    tmp3 = collapsedCategories(_modDef7091, obj2);
  }
  return tmp3;
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, StyleSheet } = get_ActivityIndicator);
let ConjureConnectionStore = fn(8052);
({
  interruptTurn: closure_9,
  isOptimisticMessageId: closure_10,
  loadOlderHistory: closure_11,
  sendUserMessage: closure_12,
} = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const jsxProd = fn(21);
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = jsxProd);
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = [BLACK, ,];
let obj = _modDef671(BLACK);
items[1] = _modDef671(BLACK).alpha(0.2).css();
items[2] = "transparent";
const locations = [0, 0.4, 1];
const start = { x: 0, y: 0 };
const end = { x: 0, y: 1 };
const createStyles = fn(5398);
let obj2 = {
  container: { flex: 1 },
  workNoticeBar: null,
  workNoticeIcon: null,
  workNoticeText: null,
  transcript: null,
  maskSolid: null,
  maskFade: null,
  transcriptArea: null,
  transcriptContent: null,
  transcriptHidden: null,
  loadingOverlay: null,
  bottomStack: null,
  notices: null,
  notice: null,
  placeholder: null,
};
const alphaResult = _modDef671(BLACK).alpha(0.2);
obj2.workNoticeBar = {
  flexDirection: "row",
  alignItems: "flex-start",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingLeft: nativeDefault.space.PX_12,
  paddingRight: nativeDefault.space.PX_4,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO,
};
let obj4 = {
  flexDirection: "row",
  alignItems: "flex-start",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_8,
  paddingLeft: nativeDefault.space.PX_12,
  paddingRight: nativeDefault.space.PX_4,
  backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO,
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO,
};
obj2.workNoticeIcon = { height: nativeDefault.space.PX_20, justifyContent: "center" };
obj2.workNoticeText = { flex: 1 };
obj2.transcript = { flex: 1 };
obj2.maskSolid = { flex: 1, backgroundColor: BLACK };
obj2.maskFade = { height: 52 };
obj2.transcriptArea = { flex: 1, position: "relative" };
let obj5 = { height: nativeDefault.space.PX_20, justifyContent: "center" };
obj2.transcriptContent = { paddingTop: nativeDefault.space.PX_8 };
obj2.transcriptHidden = { opacity: 0 };
let obj7 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj7.alignItems = "center";
obj7.justifyContent = "center";
obj2.loadingOverlay = obj7;
obj2.bottomStack = { position: "absolute", left: 0, right: 0, bottom: 0 };
let obj6 = { paddingTop: nativeDefault.space.PX_8 };
obj2.notices = { paddingTop: nativeDefault.space.PX_8 };
let obj8 = { paddingTop: nativeDefault.space.PX_8 };
obj2.notice = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING,
  paddingBottom: nativeDefault.space.PX_8,
};
let obj9 = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING,
  paddingBottom: nativeDefault.space.PX_8,
};
obj2.placeholder = {
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_8,
  paddingHorizontal: nativeDefault.space.PX_16,
  paddingVertical: nativeDefault.space.PX_24,
};
let closure_25 = createStyles.createStyles(obj2);
let closure_26 = {
  code: "(function ConjureNativeChatTsx1(){let[transcriptOpacity]=this.__closure;return{opacity:transcriptOpacity.get()};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeChat.tsx");

export default function ConjureNativeChat(projectId) {
  projectId = projectId.projectId;
  _require = projectId;
  let num = projectId.transcriptTopInset;
  if (num === undefined) {
    num = 0;
  }
  ({ onRestoreVersion: dependencyMap, hidden } = projectId);
  if (hidden === undefined) {
    hidden = false;
  }
  let stateFromStores2;
  let stateFromStores3;
  let memo;
  let stateFromStores4;
  c8 = undefined;
  let stateFromStores10;
  let render_id;
  let memo1;
  let stateFromStores12;
  let memo2;
  c15 = undefined;
  c16 = undefined;
  let onToggleChecklist;
  closure_18 = undefined;
  c19 = undefined;
  c20 = undefined;
  let onTogglePlan;
  closure_22 = undefined;
  closure_23 = undefined;
  closure_24 = undefined;
  let first;
  let onDismissClarification;
  let first1;
  let onDismissAppBuildRequest;
  let sent;
  let id;
  let canSend;
  let memo3;
  closure_36 = undefined;
  c37 = undefined;
  let target;
  closure_39 = undefined;
  closure_40 = undefined;
  let joined;
  let id1;
  let memo5;
  let memo6;
  c45 = undefined;
  c46 = undefined;
  let first2;
  closure_48 = undefined;
  let bound;
  let ref;
  closure_51 = undefined;
  let stateFromStores11;
  c60 = undefined;
  let first3;
  closure_62 = undefined;
  let memo8;
  let callback5;
  let stateFromStores13;
  let sharedValue;
  closure_69 = undefined;
  let callback6;
  let callback7;
  closure_74 = undefined;
  let callback8;
  let callback9;
  closure_78 = undefined;
  c79 = undefined;
  let callback11;
  closure_83 = undefined;
  c84 = undefined;
  let callback14;
  closure_89 = undefined;
  let callback18;
  closure_93 = undefined;
  ({ composerRef, onComposerFocusChange } = projectId);
  let tmp = first();
  let tmp2 = _require;
  items = [c8];
  const stateFromStores = require("initialize").useStateFromStores(items, () => "active" === _undefined.getState(), []);
  const tmp6 = num(19700)(projectId);
  let tmp7 = num(19701)(projectId);
  const tmp8 = num(19702)(projectId);
  const tmp9 = num(19703)(projectId);
  let obj = require("initialize");
  const conjureRemixStartedAt = require("useConjureRemixNotice").useConjureRemixStartedAt(projectId);
  let obj2 = require("useConjureRemixNotice");
  const items1 = [stateFromStores4];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    const internal = num(575).internal;
    return internal.resolveSemanticColor(stateFromStores4.theme, num(575).colors.BACKGROUND_BASE_LOW);
  });
  let obj3 = require("initialize");
  let tmp12 = stateFromStores;
  if (stateFromStores) {
    tmp12 = !hidden;
  }
  const ackConjureProjectWhileViewing = require("conjureUnread").useAckConjureProjectWhileViewing(projectId, tmp12);
  const obj4 = require("conjureUnread");
  const items2 = [onToggleChecklist];
  const items3 = [projectId];
  stateFromStores2 = tmp2(504).useStateFromStores(items2, () => ConjureChatStore.getMessages(c0), items3);
  const tmp2Result = tmp2(504);
  const items4 = [c15];
  const items5 = [projectId];
  stateFromStores3 = tmp2(504).useStateFromStores(items4, () => ConjurePublishStatusStore.getPublishStatus(c0), items5);
  const obj8 = stateFromStores2;
  const items6 = [stateFromStores2, stateFromStores3];
  memo = stateFromStores2.useMemo(
    () => conjurePublishCard.withLivePublishCard(stateFromStores2, stateFromStores3),
    items6,
  );
  const tmp2Result33 = tmp2(504);
  const conjureQueuedMessages = tmp2(15161).useConjureQueuedMessages(projectId);
  const tmp2Result34 = tmp2(15161);
  const items7 = [onToggleChecklist];
  const items8 = [projectId];
  stateFromStores4 = tmp2(504).useStateFromStores(items7, () => ConjureChatStore.isThinking(c0), items8);
  const tmp2Result35 = tmp2(504);
  const items9 = [onToggleChecklist];
  const items10 = [projectId];
  const stateFromStores5 = tmp2(504).useStateFromStores(items9, () => ConjureChatStore.isCompacting(c0), items10);
  const tmp2Result36 = tmp2(504);
  const items11 = [onToggleChecklist];
  const items12 = [projectId];
  const stateFromStores6 = tmp2(504).useStateFromStores(items11, () => ConjureChatStore.getModelRetry(c0), items12);
  const tmp2Result37 = tmp2(504);
  let tmp20 = num(15183)(stateFromStores6);
  const items13 = [onToggleChecklist];
  const items14 = [projectId];
  const stateFromStores7 = tmp2(504).useStateFromStores(items13, () => ConjureChatStore.isSaving(c0), items14);
  const tmp2Result38 = tmp2(504);
  const items15 = [onToggleChecklist];
  const items16 = [projectId];
  const stateFromStores8 = tmp2(504).useStateFromStores(
    items15,
    () => ConjureChatStore.getThinkingActivity(c0),
    items16,
  );
  const tmp2Result39 = tmp2(504);
  const items17 = [onToggleChecklist];
  const items18 = [projectId];
  const stateFromStores9 = tmp2(504).useStateFromStores(items17, () => ConjureChatStore.getProjectUsage(c0), items18);
  const tmp2Result40 = tmp2(504);
  [tmp26, tmp27] = hidden(stateFromStores2.useState(null), 2);
  c8 = tmp27;
  let tmp28 = null == tmp26;
  if (!tmp28) {
    let tmp29 = stateFromStores4;
    if (stateFromStores4) {
      tmp29 = tmp26 === projectId;
    }
    tmp28 = tmp29;
  }
  if (!tmp28) {
    tmp27(null);
  }
  const items19 = [projectId];
  let tmp32 = stateFromStores4;
  const callback = obj8.useCallback(
    () =>
      _undefined((arg0) => {
        let tmp = null;
        if (arg0 !== projectId) {
          tmp = projectId;
        }
        return tmp;
      }),
    items19,
  );
  if (stateFromStores4) {
    tmp32 = tmp26 === projectId;
  }
  let tmp25 = hidden(stateFromStores2.useState(null), 2);
  let result = tmp2(15140).isPendingNativeCreateId(projectId);
  const tmp2Result41 = tmp2(15140);
  const items20 = [stateFromStores12];
  const items21 = [projectId];
  let str = "connecting";
  if (!result) {
    str = tmp2Result42.useStateFromStores(items20, () => ConjureConnectionStore.getConnState(c0), items21);
  }
  tmp2Result42 = tmp2(504);
  const items22 = [onToggleChecklist];
  const items23 = [projectId];
  stateFromStores10 = tmp2(504).useStateFromStores(items22, () => ConjureChatStore.hasLoadedHistory(c0), items23);
  const tmp2Result43 = tmp2(504);
  const items24 = [onToggleChecklist];
  const items25 = [projectId];
  stateFromStores11 = tmp2(504).useStateFromStores(items24, () => ConjureChatStore.isHistoryUnavailable(c0), items25);
  const tmp2Result44 = tmp2(504);
  const chatEmptyStateResult = tmp2(19705).chatEmptyState({
    historyLoaded: stateFromStores10,
    historyUnavailable: stateFromStores11,
    connState: str,
  });
  render_id = null;
  if (memo.length > 0) {
    render_id = memo[memo.length - 1].render_id;
  }
  const items26 = [memo];
  memo1 = obj8.useMemo(() => {
    const liveClarificationResult = ConjureClarification.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items26);
  const items27 = [memo];
  obj8.useMemo(() => ConjureTodoState.supersededChecklists(memo), items27);
  const tmp2Result45 = tmp2(19705);
  const items28 = [c16];
  const items29 = [projectId];
  stateFromStores12 = tmp2(504).useStateFromStores(
    items28,
    () => {
      const settings = ConjureSettingsStore.getSettings(c0);
      let secrets;
      if (settings != null) {
        secrets = settings.secrets;
      }
      return secrets;
    },
    items29,
  );
  const items30 = [memo, stateFromStores12];
  memo2 = obj8.useMemo(() => ConjureSecretRequestState.secretRequestStatuses(memo, stateFromStores12), items30);
  const tmp2Result46 = tmp2(504);
  const conjureSetupAskBar = tmp2(19710).useConjureSetupAskBar(projectId, memo);
  const tmp2Result47 = tmp2(19710);
  [c15, c16] = hidden(
    obj8.useState(() => new Map()),
    2,
  );
  onToggleChecklist = obj8.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined2((get) => c0(19714).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items31 = [memo];
  closure_18 = obj8.useMemo(() => conjurePendingPlan.planVersions(memo), items31);
  const tmp24Result = hidden(
    obj8.useState(() => new Map()),
    2,
  );
  [c19, c20] = hidden(
    obj8.useState(() => new Map()),
    2,
  );
  onTogglePlan = obj8.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined3((get) => c0(19714).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items32 = [memo];
  closure_22 = obj8.useMemo(
    () =>
      ConjureChatGrouping.groupChatRows(
        memo.map((key) => {
          const obj = { key: key.render_id, actor: null, authorId: null, boundary: null, separate: null };
          let str = "assistant";
          if ("user" === key.role) {
            str = "user";
          }
          obj.actor = str;
          let user_id;
          if ("user" === key.role) {
            user_id = key.user_id;
          }
          obj.authorId = user_id;
          render_id = undefined;
          if ("user" !== key.role) {
            render_id = key.render_id;
          }
          obj.boundary = render_id;
          let tmp3 = null != key.in_reply_to;
          if (!tmp3) {
            let tmp4 = "assistant" === key.role;
            if (tmp4) {
              let tmp5 = null != key.proposal || null != key.clarification;
              if (!tmp5) {
                tmp5 = "side_reply" === key.kind;
              }
              tmp4 = tmp5;
            }
            tmp3 = tmp4;
          }
          obj.separate = tmp3;
          return obj;
        }),
      ),
    items32,
  );
  const items33 = [projectId];
  closure_23 = obj8.useCallback((implementation_prompt) => {
    conjureAttachmentDrafts.sendConjureCardReply(c0, implementation_prompt.implementation_prompt);
  }, items33);
  const tmp24Result15 = hidden(
    obj8.useState(() => new Map()),
    2,
  );
  [tmp45, tmp46] = hidden(num(19717)(projectId), 2);
  const tmp47 = num(19718)(projectId);
  const tmp24Result16 = hidden(num(19717)(projectId), 2);
  const visibleConjurePublishEval = tmp2(11089).useVisibleConjurePublishEval(
    projectId,
    !hidden,
    stateFromStores4,
    tmp45,
  );
  const items34 = [projectId];
  const items35 = [projectId];
  const callback1 = obj8.useCallback(() => {
    const intl = util.intl;
    application_id(c0, intl.string(_modDef4499["t5CN3+"]));
  }, items34);
  closure_24 = obj8.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    conjureAttachmentDrafts.sendConjureCardReply(c0, implementation_prompt, { clarificationAnswers, attachments });
  }, items35);
  const tmp24Result17 = hidden(obj8.useState(null), 2);
  first = tmp24Result17[0];
  onDismissClarification = tmp24Result17[1];
  const tmp24Result18 = hidden(obj8.useState(null), 2);
  first1 = tmp24Result18[0];
  onDismissAppBuildRequest = tmp24Result18[1];
  const tmp54 = num(19719)(projectId);
  let tmp55 = null != tmp47;
  if (tmp55) {
    tmp55 = null == memo1 || memo1 === first;
    const tmp56 = null == memo1 || memo1 === first;
  }
  if (tmp55) {
    tmp55 = null == tmp54.request;
  }
  sent = tmp54.sent;
  const request = tmp54.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items36 = [id, sent];
  let tmp60 = tmp59;
  const callback2 = obj8.useCallback((arr) => {
    if (null != id) {
      sent(tmp);
    }
    const obj2 = { text: null, variant: "success" };
    const obj = ToastActionCreatorsDefault;
    obj2.text = ConjureAppBuildRequest.appBuildRequestSentToast(arr);
    obj.open("CONJURE_APP_BUILD_REQUEST_SENT", obj2);
  }, items36);
  if ("open" !== str) {
    tmp60 = "connecting" === str;
  }
  canSend = tmp60;
  const items37 = [memo];
  memo3 = obj8.useMemo(() => conjurePendingPlan.pendingPlanRenderId(memo), items37);
  ref = obj8.useRef(true);
  const effect = obj8.useEffect(() => {
    closure_33.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  obj8.useRef(null);
  const items38 = [projectId];
  const effect1 = obj8.useEffect(() => {
    closure_34.current = null;
  }, items38);
  const items39 = [tmp60, memo3];
  const effect2 = obj8.useEffect(() => {
    let tmp = closure_31;
    if (closure_31) {
      tmp = null != memo3;
    }
    if (!tmp) {
      closure_34.current = null;
    }
  }, items39);
  obj8.useRef({ canSend: tmp60, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items40 = [tmp60, memo3, render_id, projectId];
  const layoutEffect = obj8.useLayoutEffect(() => {
    closure_35.current = { canSend, pendingPlanId: memo3, lastMessageKey: render_id, projectId };
  }, items40);
  const items41 = [projectId];
  closure_36 = obj8.useCallback(() => {
    const current = ref3.current;
    let tmp = ref.current && current.canSend;
    if (tmp) {
      tmp = current.projectId === c0;
    }
    if (tmp) {
      tmp = null != current.pendingPlanId;
    }
    if (tmp) {
      const current2 = ref2.current;
      let key;
      if (current2 != null) {
        key = current2.key;
      }
      if (!tmp7) {
        const obj = { key: null, lastMessageKey: null };
        ({ pendingPlanId: obj.key, lastMessageKey: obj.lastMessageKey } = current);
        ref2.current = obj;
        const intl = util.intl;
        conjureAttachmentDrafts.sendConjureCardReply(c0, intl.string(_modDef4499.EMgIuY));
      }
      tmp7 = key === current.pendingPlanId && ref2.current.lastMessageKey === current.lastMessageKey;
    }
  }, items41);
  const tmp2Result48 = tmp2(11089);
  [tmp67, c37] = hidden(obj8.useState(null), 2);
  let projectId1;
  if (tmp67 != null) {
    projectId1 = tmp67.projectId;
  }
  target = null;
  if (projectId1 === projectId) {
    target = tmp67.target;
  }
  const tmp24Result20 = hidden(obj8.useState(null), 2);
  closure_39 = tmp24Result20[1];
  const items42 = [projectId];
  closure_40 = obj8.useCallback((target) => {
    _undefined4({ projectId, target });
    closure_39((arg0) => {
      num = arg0;
      if (arg0 == null) {
        num = 0;
      }
      return num + 1;
    });
  }, items42);
  const callback3 = obj8.useCallback(() => _undefined4(null), []);
  const tmp24Result19 = hidden(obj8.useState(null), 2);
  joined = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  }).join(",");
  id1 = undefined;
  if (target != null) {
    id1 = target.id;
  }
  if (id1 == null) {
    id1 = null;
  }
  const items43 = [tmp60, memo3, joined, first1, memo1, id1];
  const items44 = [memo];
  const memo4 = obj8.useMemo(
    () => ({
      canSend,
      pendingPlanId: memo3,
      secretStatusesKey: joined,
      dismissedAppBuildRequestId: first1,
      liveClarificationId: memo1,
      replyingToId: id1,
    }),
    items43,
  );
  memo5 = obj8.useMemo(() => {
    let diff = memo.length - 1;
    if (0 <= diff) {
      while (true) {
        let tmp3 = memo[diff];
        if ("assistant" === tmp3.role) {
          let obj = conjureChatTurns;
          if (!obj.turnSettled(tmp3)) {
            break;
          }
        }
        diff = diff - 1;
      }
      return diff;
    }
    return null;
  }, items44);
  const items45 = [memo, memo5];
  memo6 = obj8.useMemo(() => {
    let tmp2;
    if (null != memo5) {
      tmp2 = memo[tmp];
    }
    let timelineTree = null;
    if (null != tmp2) {
      timelineTree = ConjureTimelineTree.buildTimelineTree(tmp2.steps, { turnActive: true });
    }
    return timelineTree;
  }, items45);
  let tmp77 = null != memo6;
  if (tmp77) {
    tmp77 = memo6.steps.length > 0 || memo6.tasks.length > 0;
    const tmp78 = memo6.steps.length > 0 || memo6.tasks.length > 0;
  }
  const items46 = [memo6];
  let memo7 = obj8.useMemo(() => {
    let currentStepResult;
    if (null != memo6) {
      currentStepResult = ConjureTimelineTree.currentStep(tmp.steps);
    }
    let describeNodeResult = null;
    if (null != currentStepResult) {
      describeNodeResult = ConjureTimelineTree.describeNode(currentStepResult);
    }
    return describeNodeResult;
  }, items46);
  const arr = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  [obj25, c45] = hidden(obj8.useState(null), 2);
  const tmp24Result21 = hidden(obj8.useState(null), 2);
  [tmp82, c46] = hidden(obj8.useState(64), 2);
  const tmp24Result23 = hidden(obj8.useState(false), 2);
  first2 = tmp24Result23[0];
  closure_48 = tmp24Result23[1];
  const callback4 = obj8.useCallback((nativeEvent) => {
    closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    _undefined6((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_48(true);
  }, []);
  const tmp24Result22 = hidden(obj8.useState(64), 2);
  bound = tmp82;
  if (!tmp2Result49.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp82, 52);
  }
  ref = obj8.useRef(null);
  closure_51 = obj8.useRef(null);
  obj8.useRef(null);
  obj8.useRef(true);
  obj8.useRef(0);
  obj8.useRef(0);
  let tmp88 = stateFromStores10;
  if (!stateFromStores10) {
    tmp88 = stateFromStores11;
  }
  stateFromStores11 = tmp88;
  const items47 = [stateFromStores2];
  memo8 = obj8.useMemo(() => stateFromStores2.some((id) => render_id(id.id)), items47);
  let tmp90 = tmp88;
  if (!tmp88) {
    tmp90 = memo8;
  }
  memo8 = tmp90;
  let tmp91 = !tmp88;
  if (!tmp88) {
    tmp91 = memo8;
  }
  memo8 = tmp91;
  tmp2Result49 = tmp2(1383);
  [tmp93, tmp94] = hidden(
    obj8.useState(() => {
      let tmp = null;
      if (memo8) {
        tmp = c0;
      }
      return tmp;
    }),
    2,
  );
  c60 = tmp94;
  const tmp24Result25 = hidden(obj8.useState(null), 2);
  first3 = tmp24Result25[0];
  closure_62 = tmp24Result25[1];
  const tmp24Result26 = hidden(obj8.useState(projectId), 2);
  if (tmp24Result26[0] !== projectId) {
    tmp24Result26[1](projectId);
    let result1 = null != tmp93;
    if (result1) {
      result1 = tmp2(15140).isResolvedPendingNativeCreate(tmp93, projectId);
      const tmp2Result50 = tmp2(15140);
    }
    if (result1) {
      tmp94(projectId);
    }
  }
  let tmp101 = tmp91;
  if (tmp91) {
    tmp101 = tmp93 !== projectId;
  }
  if (tmp101) {
    tmp94(projectId);
  }
  let tmp103 = tmp93 === projectId;
  if (!tmp103) {
    tmp103 = "unavailable" === chatEmptyStateResult && !tmp88;
    const tmp104 = "unavailable" === chatEmptyStateResult && !tmp88;
  }
  if (!tmp103) {
    tmp103 = tmp91;
  }
  memo8 = tmp103;
  obj8.useRef(false);
  const items48 = [tmp103];
  const layoutEffect1 = obj8.useLayoutEffect(() => {
    closure_64.current = memo8;
  }, items48);
  const items49 = [projectId];
  callback5 = obj8.useCallback(() => {
    closure_64.current = true;
    _undefined7(c0);
    closure_62(null);
  }, items49);
  const tmp24Result24 = hidden(
    obj8.useState(() => {
      let tmp = null;
      if (memo8) {
        tmp = c0;
      }
      return tmp;
    }),
    2,
  );
  const items50 = [memo];
  stateFromStores13 = tmp2(504).useStateFromStores(items50, () => memo.useReducedMotion);
  obj8.useRef(hidden);
  const items51 = [hidden];
  const layoutEffect2 = obj8.useLayoutEffect(() => {
    closure_67.current = hidden;
  }, items51);
  const tmp2Result51 = tmp2(504);
  let num4 = 0;
  if (tmp103) {
    num4 = 1;
  }
  sharedValue = tmp2(1662).useSharedValue(num4);
  const items52 = [stateFromStores13, sharedValue, tmp103];
  const layoutEffect3 = obj8.useLayoutEffect(() => {
    num = 0;
    if (memo8) {
      let num3 = 1;
      if (!stateFromStores13) {
        num3 = 1;
        if (!ref9.current) {
          num3 = timing_timing.withTiming(1, { duration: 160 });
        }
      }
      num = num3;
    }
    const result = sharedValue.set(num);
  }, items52);
  const tmp2Result52 = tmp2(1662);
  const items53 = [onDismissClarification, sharedValue];
  _require = undefined;
  [tmp111, tmp112] = items53;
  class ConjureNativeChatTsx1 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items54 = [tmp112];
  ConjureNativeChatTsx1.__closure = items54;
  ConjureNativeChatTsx1.__workletHash = 4539405975697;
  ConjureNativeChatTsx1.__initData = tmp111;
  const animatedStyle = tmp2(1662).useAnimatedStyle(ConjureNativeChatTsx1);
  closure_69 = obj8.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  obj8.useRef(false);
  const items55 = [projectId];
  const layoutEffect4 = obj8.useLayoutEffect(() => {
    closure_51.current = null;
    closure_70.current = false;
    closure_69.current.contentHeight = 0;
    closure_69.current.measuredRowCount = null;
  }, items55);
  obj8.useRef({ rowCount: 0, historySettled: false, hasOptimisticRows: false });
  callback6 = obj8.useCallback((arg0) => {
    let tmp = arg0;
    const current = closure_69.current;
    ({ viewportHeight, contentHeight } = current);
    if (arg0 == null) {
      let tmp2 = null;
      if (viewportHeight > 0) {
        tmp2 = null;
        if (contentHeight > 0) {
          const current2 = ref.current;
          let num2;
          if (current2 != null) {
            num2 = current2.getAbsoluteLastScrollOffset();
          }
          if (num2 == null) {
            num2 = 0;
          }
          const obj = { offsetY: num2, viewportHeight, contentHeight };
          tmp2 = obj;
        }
      }
      tmp = tmp2;
    }
    const obj3 = {};
    const merged = Object.assign(ref11.current);
    obj3.measuredRowCount = current.measuredRowCount;
    obj3.metrics = tmp;
    return conjureTranscriptScroll.decideConjureTranscriptReveal(obj3);
  }, []);
  const items56 = [callback6, callback5];
  callback7 = obj8.useCallback(() => {
    if (!ref8.current) {
      const tmp2 = callback6();
      if ("reveal" !== tmp2) {
        let current = "scroll-then-confirm" === tmp2;
        if (current) {
          current = ref5.current;
        }
        if (current) {
          const _requestAnimationFrame = requestAnimationFrame;
          let animationFrame = requestAnimationFrame(() => {
            let current = ref.current;
            if (current != null) {
              current.scrollToEnd({ animated: false });
            }
            const animationFrame = requestAnimationFrame(() => {
              let current = ref.current;
              if (!current) {
                current = "reveal" !== closure_1_72();
              }
              if (!current) {
                closure_1_65();
              }
            });
          });
        }
      } else {
        callback5();
      }
    }
  }, items56);
  let tmp117 = !tmp103;
  if (!tmp103) {
    tmp117 = !hidden;
  }
  closure_74 = tmp117;
  const items57 = [tmp90, projectId, first3, tmp117];
  const effect3 = obj8.useEffect(() => {
    if (closure_74) {
      if (first3 !== timeout) {
        num = 0;
        if (memo8) {
          num = 150;
        }
        timeout = setTimeout(() => closure_1_62(closure_0), num);
        return () => clearTimeout(closure_0);
      }
    }
  }, items57);
  const items58 = [memo.length, tmp88, memo8, callback7];
  const layoutEffect5 = obj8.useLayoutEffect(() => {
    closure_71.current = { rowCount: memo.length, historySettled: stateFromStores11, hasOptimisticRows: memo8 };
    closure_0 = requestAnimationFrame(callback7);
    return () => cancelAnimationFrame(closure_0);
  }, items58);
  callback8 = obj8.useCallback(() => {
    const animationFrame = requestAnimationFrame(() => {
      if (ref2.current) {
        const current = ref.current;
        if (current != null) {
          current.scrollToEnd({ animated: false });
        }
      }
    });
  }, []);
  callback9 = obj8.useCallback(() => {
    const timestamp = Date.now();
    closure_54.current = timestamp + 500;
    closure_55.current = timestamp + 2000;
  }, []);
  const items59 = [projectId, callback9];
  const effect4 = obj8.useEffect(() => {
    closure_53.current = true;
    callback9();
  }, items59);
  const items60 = [stateFromStores10, callback9];
  const effect5 = obj8.useEffect(() => {
    if (stateFromStores10) {
      callback9();
    }
  }, items60);
  obj8.useRef(null);
  const items61 = [callback7];
  const callback10 = obj8.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref12.current = height;
    if (obj.keepsBottomOnShrink(ref12.current, height, closure_51.current)) {
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        const current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: false });
        }
        return scrollToEndResult;
      });
    }
    closure_69.current.viewportHeight = height;
    callback7();
  }, items61);
  closure_78 = obj8.useRef(null);
  const tmp2Result53 = tmp2(1662);
  [tmp126, tmp127] = hidden(obj8.useState(null), 2);
  c79 = tmp127;
  if (tmp128) {
    tmp127(null);
  }
  obj8.useRef(null);
  obj8.useRef(false);
  callback11 = obj8.useCallback((current) => {
    closure_80.current = current;
    closure_81.current = false;
    _undefined8(current);
  }, []);
  let projectId2;
  if (tmp126 != null) {
    projectId2 = tmp126.projectId;
  }
  let tmp132 = projectId2 === projectId;
  if (tmp132) {
    const atResult = stateFromStores2.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp132 = tmp126.planId === render_id1;
  }
  closure_83 = tmp132;
  const items62 = [projectId, stateFromStores2, memo, callback11];
  const effect6 = obj8.useEffect(() => {
    const takeArrivedPlanResult = projectId(19715).takeArrivedPlan(closure_78, projectId, stateFromStores2);
    projectId = takeArrivedPlanResult;
    let current = closure_51.current;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        if (findIndexResult >= 0) {
          closure_53.current = false;
          closure_52.current = null;
          const obj2 = { projectId: tmp3, planId: takeArrivedPlanResult };
          callback11(obj2);
          const _requestAnimationFrame = requestAnimationFrame;
          const animationFrame = requestAnimationFrame(() => {
            const current = ref.current;
            let scrollToIndexResult;
            if (current != null) {
              const obj = { index: findIndexResult, animated: false, viewPosition: 0 };
              scrollToIndexResult = current.scrollToIndex(obj);
            }
            return scrollToIndexResult;
          });
        }
      } else {
        tmp(19723);
      }
    }
    let obj = projectId(19715);
    tmp = projectId;
    tmp3 = projectId;
  }, items62);
  const items63 = [first2, tmp90, callback5, tmp103];
  const effect7 = obj8.useEffect(() => {
    if (first2) {
      if (memo8) {
        if (!memo8) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => {
            if (ref2.current) {
              const current = ref.current;
              if (current != null) {
                current.scrollToEnd({ animated: false });
              }
            }
            callback5();
          }, 350);
          return () => clearTimeout(closure_0);
        }
      }
    }
  }, items63);
  const items64 = [projectId];
  const callback12 = obj8.useCallback(() => {
    closure_2_11(c0);
  }, items64);
  const callback13 = obj8.useCallback(() => {
    closure_53.current = false;
    closure_81.current = true;
    if (obj.getKeyboardIsOpen()) {
      ChatInputUtils.dismissKeyboard();
      const tmpResult = ChatInputUtils;
    }
    obj = useKeyboardIsOpen;
  }, []);
  tmp128 = null != tmp126 && tmp126.projectId !== projectId;
  const tmp24Result27 = hidden(obj8.useState(null), 2);
  [tmp140, c84] = hidden(obj8.useState(false), 2);
  obj8.useRef(null);
  obj8.useRef(0);
  callback14 = obj8.useCallback(() => {
    const current = ref15.current;
    const current2 = closure_51.current;
    if (null != current) {
      const current3 = ref.current;
      let layout;
      if (current3 != null) {
        layout = current3.getLayout(current);
      }
    }
    let tmp5 = null != current2;
    if (tmp5) {
      tmp5 = null != tmp;
    }
    if (tmp5) {
      tmp5 = tmp.y >= current2.offsetY + current2.viewportHeight - ref16.current;
    }
    _undefined(tmp5);
  }, []);
  const items65 = [callback6, callback5, callback8, callback11, callback14];
  const items66 = [callback7, callback8, callback9, callback14];
  const callback15 = obj8.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_51.current = {
      offsetY: nativeEvent.contentOffset.y,
      viewportHeight: nativeEvent.layoutMeasurement.height,
      contentHeight: nativeEvent.contentSize.height,
    };
    if (!ref8.current) {
      const tmp3 = callback6(closure_51.current);
      if ("reveal" === tmp3) {
        callback5();
      } else {
        let current = "scroll-then-confirm" === tmp3;
        if (current) {
          current = ref5.current;
        }
        if (current) {
          callback8();
        }
      }
    }
    let current2 = null != ref13.current;
    if (current2) {
      current2 = ref14.current;
    }
    if (current2) {
      current2 = conjureTranscriptScroll.isNearBottom(closure_51.current);
    }
    if (current2) {
      callback11(null);
    }
    callback14();
  }, items65);
  const callback16 = obj8.useCallback((arg0, contentHeight) => {
    closure_69.current.contentHeight = contentHeight;
    closure_69.current.measuredRowCount = ref11.current.rowCount;
    callback7();
    if (!ref10.current) {
      tmp2.current = true;
      callback9();
    }
    const timestamp = Date.now();
    let current = ref5.current;
    if (current) {
      current = timestamp < ref6.current;
    }
    if (current) {
      const _Math = Math;
      ref6.current = Math.min(timestamp + 500, ref7.current);
      callback8();
    }
    const current2 = closure_51.current;
    if (null != current2) {
      const isNearBottomResult = conjureTranscriptScroll.isNearBottom(current2);
      const obj2 = {};
      const merged = Object.assign(current2);
      obj2.contentHeight = contentHeight;
      if (isNearBottomResult) {
        const _Math2 = Math;
        obj2.offsetY = Math.max(0, contentHeight - current2.viewportHeight);
        let tmp12 = obj2;
      } else {
        tmp12 = obj2;
      }
      tmp11.current = tmp12;
      const current3 = ref4.current;
      if (null != current3) {
        ref4.current = null;
        if (!tmp13) {
          const current4 = ref.current;
          if (current4 != null) {
            current4.scrollToEnd({ animated: true });
          }
        }
        tmp13 = "always" !== current3 && isNearBottomResult;
      }
      callback14();
    }
  }, items66);
  const items67 = [callback14];
  const memo9 = obj8.useMemo(() => ({ itemVisiblePercentThreshold: projectId(19724).MIN_VISIBLE_PERCENT }), []);
  const callback17 = obj8.useCallback((arg0) => {
    set = new Set();
    const iter = arg0.viewableItems[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult.key) {
        let addResult = set.add(tmp2.key);
      }
      continue;
    }
    _undefined5(set);
    callback14();
  }, items67);
  if (stateFromStores7) {
    const intl3 = tmp2(1114).intl;
    memo7 = intl3.string(tmp5(4499).mKK6wB);
  } else if (null != stateFromStores6) {
    memo7 = tmp2(15178).thinkingLabelText(tmp5(4499).rOmyii, stateFromStores6, tmp20);
    const tmp2Result54 = tmp2(15178);
  } else if (stateFromStores5) {
    const intl2 = tmp2(1114).intl;
    memo7 = intl2.string(tmp5(4499).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1114).intl;
    memo7 = intl.string(tmp5(4499).L9EDub);
  }
  const items68 = [memo, memo5];
  let tmp147;
  const memo10 = obj8.useMemo(() => {
    if (null == memo5) {
      return null;
    } else if (null == memo[tmp]) {
      return null;
    } else {
      let latestTodosResult = ConjureTimelineTree.latestTodos(tmp3.steps);
      if (null == latestTodosResult) {
        let todos = null;
        if (null != tmp3.todos) {
          todos = null;
          if (tmp3.todos.length > 0) {
            todos = tmp3.todos;
          }
        }
        latestTodosResult = todos;
      }
      return latestTodosResult;
    }
  }, items68);
  if (null != memo5) {
    tmp147 = memo[memo5];
  }
  let checklistLiveResult = null == tmp147;
  if (!checklistLiveResult) {
    checklistLiveResult = tmp2(19708).checklistLive(tmp147);
    const tmp2Result55 = tmp2(19708);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp147) {
    conjureTurnStartedAtResult = tmp2(15118).conjureTurnStartedAt(tmp147);
    const tmp2Result56 = tmp2(15118);
  }
  const items69 = [memo6];
  let tmp151;
  const memo11 = obj8.useMemo(() => {
    if (null != memo6) {
      let runningTodoAgentsResult = ConjureTodoAgents.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items69);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp152.render_id;
    }
    tmp151 = render_id2;
  }
  let tmp154 = null != tmp151;
  if (tmp154) {
    tmp154 = (null != obj25 && !obj25.has(tmp151)) || tmp140;
    const tmp155 = (null != obj25 && !obj25.has(tmp151)) || tmp140;
  }
  let tmp156 = null;
  if (stateFromStores4) {
    tmp156 = null;
    if (tmp77) {
      tmp156 = null;
      if (tmp154) {
        tmp156 = memo7;
      }
    }
  }
  const items70 = [bound, memo5, callback14];
  const effect8 = obj8.useEffect(() => {
    closure_85.current = memo5;
    closure_86.current = bound;
    closure_0 = requestAnimationFrame(callback14);
    return () => cancelAnimationFrame(closure_0);
  }, items70);
  obj8.useRef(num);
  const items71 = [hidden, num];
  const effect9 = obj8.useEffect(() => {
    ref17.current = num;
    let current = num > ref17.current;
    if (current) {
      current = ref8.current;
    }
    if (current) {
      let isNearBottomResult = null == closure_51.current;
      if (!isNearBottomResult) {
        isNearBottomResult = conjureTranscriptScroll.isNearBottom(tmp2.current);
      }
      current = isNearBottomResult;
    }
    if (current) {
      const current2 = ref.current;
      if (current2 != null) {
        const obj2 = { animated: !hidden };
        current2.scrollToEnd(obj2);
      }
    }
  }, items71);
  const items72 = [memo];
  closure_89 = obj8.useMemo(() => ConjureRepliedMessage.repliesByMessage(memo), items72);
  const items73 = [memo];
  callback18 = obj8.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => {
      let tmp2 = id.id === closure_0;
      if (!tmp2) {
        tmp2 = c0(19726).conjureMessageReplyId(id) === tmp;
        const obj = c0(19726);
      }
      return tmp2;
    });
    if (findIndexResult >= 0) {
      closure_53.current = false;
      const current = ref.current;
      if (current != null) {
        let obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items73);
  const items74 = [target, callback18];
  const items75 = [bound, memo5];
  const callback19 = obj8.useCallback(() => {
    if (null != target) {
      callback18(tmp.id);
    }
  }, items74);
  const callback20 = obj8.useCallback(() => {
    if (null != memo5) {
      closure_53.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items75);
  const callback21 = obj8.useCallback(() => {
    const current = closure_51.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      isNearBottomResult = conjureTranscriptScroll.isNearBottom(current);
    }
    if (isNearBottomResult) {
      closure_52.current = "always";
    }
  }, []);
  obj8.useRef(false);
  obj8.useRef(false);
  closure_93 = obj8.useCallback((arg0) => {
    let tmp2 = arg0;
    if (arg0) {
      tmp2 = !ref19.current;
    }
    closure_91.current = tmp2;
    if (arg0) {
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        const current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: true });
        }
        return scrollToEndResult;
      });
    }
  }, []);
  const items76 = [num];
  const effect10 = obj8.useEffect(() => {
    ref19.current = num > 0;
    let current = ref19.current;
    if (current) {
      current = ref18.current;
    }
    if (current) {
      ref18.current = false;
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        const current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: true });
        }
        return scrollToEndResult;
      });
    }
  }, items76);
  obj8.useRef(false);
  const callback22 = obj8.useCallback(() => {
    closure_94.current = true;
  }, []);
  const callback23 = obj8.useCallback(() => {
    closure_94.current = false;
  }, []);
  const items77 = [tmp132, projectId, callback11];
  const callback24 = obj8.useCallback(() => {
    const current = ref20.current;
    let keyboardIsOpen = !current;
    if (!current) {
      keyboardIsOpen = useKeyboardIsOpen.getKeyboardIsOpen();
    }
    if (keyboardIsOpen) {
      ChatInputUtils.dismissKeyboard();
    }
    ref20.current = false;
  }, []);
  const callback25 = obj8.useCallback((content, attachments, inReplyTo) => {
    if (closure_83) {
      callback11(null);
    }
    let str = "send";
    if (closure_83) {
      str = "always";
    }
    closure_52.current = str;
    if (obj.isPendingNativeCreateId(c0)) {
      const tmp6Result = conjurePendingNativeCreate;
      const result = tmp6Result.queuePendingNativeCreateFollowUp(c0, content, attachments, inReplyTo);
    } else {
      let tmp11;
      if (null != inReplyTo) {
        const obj2 = { inReplyTo };
        tmp11 = obj2;
      }
      application_id(c0, content, attachments, tmp11);
    }
    obj = conjurePendingNativeCreate;
  }, items77);
  const items78 = [projectId];
  const items79 = [projectId];
  const callback26 = obj8.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(c0);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items78);
  const callback27 = obj8.useCallback(() => {
    React6(c0);
  }, items79);
  let connectionLabelResult = null;
  if ("open" !== str) {
    if ("connecting" !== str) {
      connectionLabelResult = tmp2(15178).connectionLabel(str);
      const tmp2Result57 = tmp2(15178);
    } else {
      connectionLabelResult = null;
    }
  }
  const tmp24Result28 = hidden(obj8.useState(false), 2);
  const obj5 = { style: tmp.container, children: null };
  const conjureControlActive = tmp2(8038).useConjureControlActive(projectId);
  const obj6 = {
    thinking: stateFromStores4,
    bandHeight: 500,
    backgroundColor: stateFromStores1,
    bleedBottom: num(1637)().bottom,
    paused: null,
  };
  let tmp177 = hidden;
  const tmp2Result58 = tmp2(8038);
  if (!hidden) {
    tmp177 = !stateFromStores;
  }
  obj6.paused = tmp177;
  const items80 = [closure_18(num(16336), obj6), , ,];
  let tmp173Result = null;
  if (null != tmp7) {
    const obj7 = { style: tmp.workNoticeBar, accessibilityLiveRegion: "polite", children: null };
    const obj9 = { style: tmp.workNoticeIcon, children: null };
    const obj10 = { size: "xs", color: tmp5(575).colors.ICON_FEEDBACK_INFO };
    obj9.children = tmp175(tmp2(6139).CircleInformationIcon, obj10);
    const items81 = [tmp175(tmp174, obj9), ,];
    const obj11 = {
      variant: "body-sm/normal",
      color: "text-strong",
      style: tmp.workNoticeText,
      children: tmp7.message,
    };
    items81[1] = tmp175(tmp2(5926).Text, obj11);
    const obj12 = {
      variant: "icon-only",
      size: "sm",
      icon: tmp175(tmp2(7107).XSmallIcon, { size: "sm" }),
      accessibilityLabel: null,
      onPress: null,
    };
    const intl4 = tmp2(1114).intl;
    obj12.accessibilityLabel = intl4.string(tmp2(1114).t.WAI6xu);
    obj12.onPress = tmp7.onDismiss;
    items81[2] = tmp175(tmp2(8273).IconButton, obj12);
    obj7.children = items81;
    tmp173Result = tmp173(tmp174, obj7);
  }
  items80[1] = tmp173Result;
  const obj13 = { style: tmp.transcriptArea, onTouchEnd: callback24, onTouchCancel: callback23, children: null };
  const obj14 = { value: callback22, children: null };
  if (first2) {
    const items82 = [tmp.transcript];
    let transcriptHidden = !tmp103;
    if (!tmp103) {
      transcriptHidden = tmp.transcriptHidden;
    }
    const obj15 = { style: null, pointerEvents: null, children: null };
    items82[1] = transcriptHidden;
    obj15.style = items82;
    let str3 = "none";
    if (tmp103) {
      str3 = "auto";
    }
    obj15.pointerEvents = str3;
    const obj16 = { style: null, children: null };
    const items83 = [tmp.transcript, animatedStyle];
    obj16.style = items83;
    const obj17 = { clearance: tmp82, children: null };
    const obj18 = {
      ref,
      fadingEdgeLength: 52,
      removeClippedSubviews: null,
      viewabilityConfig: null,
      onViewableItemsChanged: null,
      onScroll: null,
      onLayout: null,
      onScrollBeginDrag: null,
      onContentSizeChange: null,
      onStartReached: null,
      scrollEventThrottle: 16,
      keyboardShouldPersistTaps: "handled",
      keyboardDismissMode: null,
      contentInset: null,
      ListHeaderComponent: null,
      style: null,
      contentContainerStyle: null,
      data: null,
      extraData: null,
      maintainVisibleContentPosition: null,
      keyExtractor: null,
      ListFooterComponent: null,
      ListEmptyComponent: null,
      renderItem: null,
    };
    const tmp179 = first1;
    const tmp2Result59 = tmp2(1383);
    obj18.removeClippedSubviews = tmp2(1383).isIOS() && undefined;
    obj18.viewabilityConfig = memo9;
    obj18.onViewableItemsChanged = callback17;
    obj18.onScroll = callback15;
    obj18.onLayout = callback10;
    obj18.onScrollBeginDrag = callback13;
    obj18.onContentSizeChange = callback16;
    obj18.onStartReached = callback12;
    const tmp180 = tmp2(1383).isIOS() && undefined;
    let str4 = "on-drag";
    if (tmp2Result60.isIOS()) {
      str4 = "interactive";
    }
    obj18.keyboardDismissMode = str4;
    tmp2Result60 = tmp2(1383);
    let tmp181;
    if (tmp2Result61.isIOS()) {
      const obj19 = { top: num };
      tmp181 = obj19;
    }
    obj18.contentInset = tmp181;
    tmp2Result61 = tmp2(1383);
    let tmp175Result = null;
    if (!tmp2Result62.isIOS()) {
      tmp175Result = null;
      if (num > 0) {
        const obj20 = { style: null };
        const obj21 = { height: num };
        obj20.style = obj21;
        tmp175Result = tmp175(tmp174, obj20);
      }
    }
    obj18.ListHeaderComponent = tmp175Result;
    const items84 = [tmp.transcript];
    tmp2Result62 = tmp2(1383);
    const isIOSResult = tmp2(1383).isIOS();
    let tmp184 = !isIOSResult;
    if (!isIOSResult) {
      const obj22 = { marginBottom: tmp82 - bound };
      tmp184 = obj22;
    }
    items84[1] = tmp184;
    obj18.style = items84;
    const items85 = [tmp.transcriptContent];
    const obj23 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    items85[1] = obj23;
    obj18.contentContainerStyle = items85;
    obj18.data = memo;
    obj18.extraData = memo4;
    let AUTOSCROLL_THRESHOLD;
    if (!tmp132) {
      AUTOSCROLL_THRESHOLD = tmp2(19723).AUTOSCROLL_THRESHOLD;
    }
    const obj24 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    obj18.maintainVisibleContentPosition = obj24;
    obj18.keyExtractor = function keyExtractor(render_id) {
      return render_id.render_id;
    };
    const obj26 = { projectId, messages: memo, draftHasText: tmp45, onAskForIdeas: null, onShow: null };
    let tmp188;
    const tmp186 = c20;
    const tmp2Result63 = tmp2(1383);
    if (tmp60) {
      tmp188 = callback1;
    }
    const obj27 = { children: null };
    obj26.onAskForIdeas = tmp188;
    obj26.onShow = callback21;
    const items86 = [tmp175(tmp5(19729), obj26, projectId)];
    const obj28 = { projectId };
    items86[1] = tmp175(tmp2(11183).ConjureHostApprovalCards, obj28);
    obj27.children = items86;
    obj18.ListFooterComponent = tmp173(tmp186, obj27);
    if ("loading" === chatEmptyStateResult) {
      obj18.ListEmptyComponent = null;
      obj18.renderItem = function renderItem(arg0) {
        ({ item, index } = arg0);
        const obj = {
          projectId,
          message: item,
          groupStart: null,
          first: null,
          isNewest: null,
          checklistSuperseded: null,
          secretRequestStatus: null,
          checklistExpanded: null,
          onToggleChecklist: null,
          planVersion: null,
          planSuperseded: null,
          planExpanded: null,
          onTogglePlan: null,
          replies: null,
          onJumpToReplied: null,
          onReply: null,
          isReplyTarget: null,
          onApprovePlan: null,
          onPickIdea: null,
          onAnswerClarification: null,
          clarificationLive: null,
          clarificationDismissed: null,
          onDismissClarification: null,
          onCardInputFocusChange: null,
          canSend: null,
          appBuildRequestDismissed: null,
          onDismissAppBuildRequest: null,
          onRestoreVersion: null,
        };
        let flag = closure_22[index];
        if (flag == null) {
          flag = true;
        }
        obj.groupStart = flag;
        obj.first = 0 === index;
        obj.isNewest = item.render_id === render_id;
        obj.checklistSuperseded = set.has(item.render_id);
        let str = memo2.get(item.render_id);
        if (str == null) {
          str = "open";
        }
        obj.secretRequestStatus = str;
        const tmp3 = ConjureMessageRowDefault;
        obj.checklistExpanded = conjureCardOverrides.conjureCardExpanded(c15, item.render_id, set.has(item.render_id));
        obj.onToggleChecklist = onToggleChecklist;
        value = closure_18.get(item.render_id);
        let version;
        if (value != null) {
          version = value.version;
        }
        obj.planVersion = version;
        const value3 = closure_18.get(item.render_id);
        let superseded;
        if (value3 != null) {
          superseded = value3.superseded;
        }
        obj.planSuperseded = true === superseded;
        const value4 = closure_18.get(item.render_id);
        let superseded1;
        if (value4 != null) {
          superseded1 = value4.superseded;
        }
        obj.planExpanded = conjureCardOverrides.conjureCardExpanded(c19, item.render_id, true === superseded1);
        obj.onTogglePlan = onTogglePlan;
        obj.replies = closure_89.get(item.render_id);
        obj.onJumpToReplied = callback18;
        let tmp13;
        if (canSend) {
          tmp13 = closure_40;
        }
        obj.onReply = tmp13;
        let tmp15 = null != id1;
        if (tmp15) {
          let tmp16 = id1 === item.id;
          if (!tmp16) {
            tmp16 = id1 === ConjureRepliedMessage.conjureMessageReplyId(item);
            const tmp4Result3 = ConjureRepliedMessage;
          }
          tmp15 = tmp16;
        }
        obj.isReplyTarget = tmp15;
        let tmp17;
        if (canSend) {
          if (item.render_id === memo3) {
            tmp17 = closure_36;
          }
        }
        obj.onApprovePlan = tmp17;
        let tmp19;
        if (canSend) {
          tmp19 = closure_23;
        }
        obj.onPickIdea = tmp19;
        let tmp20;
        if (canSend) {
          tmp20 = closure_24;
        }
        obj.onAnswerClarification = tmp20;
        let tmp21 = null != item.clarification;
        if (tmp21) {
          tmp21 = item.clarification.id === memo1;
        }
        obj.clarificationLive = tmp21;
        let tmp23 = null != item.clarification;
        if (tmp23) {
          tmp23 = item.clarification.id === first;
        }
        obj.clarificationDismissed = tmp23;
        obj.onDismissClarification = onDismissClarification;
        const tmp4Result = conjureCardOverrides;
        let tmp25;
        if (!tmp4Result4.isIOS()) {
          tmp25 = closure_93;
        }
        obj.onCardInputFocusChange = tmp25;
        obj.canSend = canSend;
        let tmp26 = null != item.appBuildRequest;
        if (tmp26) {
          tmp26 = item.appBuildRequest.id === first1;
        }
        obj.appBuildRequestDismissed = tmp26;
        obj.onDismissAppBuildRequest = onDismissAppBuildRequest;
        let tmp28;
        if (!stateFromStores4) {
          tmp28 = dependencyMap;
        }
        obj.onRestoreVersion = tmp28;
        return collapsedCategories(tmp3, obj);
      };
      obj17.children = tmp175(tmp2(7793).FlashList, obj18);
      obj16.children = tmp175(tmp179, obj17);
      obj15.children = tmp175(tmp5(1662).View, obj16);
      let obj31 = obj15;
    } else {
      const obj29 = { style: tmp.placeholder, children: null };
      const intl6 = tmp2(1114).intl;
      if ("unavailable" === chatEmptyStateResult) {
        let AyiQEp = tmp5(4499).Td4Sf4;
      } else {
        AyiQEp = tmp5(4499).AyiQEp;
      }
      const obj30 = { variant: "body-sm/normal", color: "text-muted", children: intl6.string(AyiQEp) };
      obj29.children = tmp175(tmp2(5926).Text, obj30);
      tmp175(tmp174, obj29);
    }
    const tmp5Result6 = tmp5(19729);
  } else {
    obj31 = { style: tmp.transcript };
  }
  const items87 = [closure_18(stateFromStores3, obj31), , ,];
  let tmp175Result13 = null;
  if (tmp117) {
    tmp175Result13 = null;
    if (!memo8) {
      if (!tmp90) {
        const obj32 = { style: null, pointerEvents: "none", children: null };
        const items88 = [tmp.loadingOverlay];
        const obj33 = { paddingTop: num, paddingBottom: tmp82 };
        items88[1] = obj33;
        obj32.style = items88;
        const obj34 = { accessible: true, accessibilityRole: "progressbar", accessibilityLabel: null };
        const intl5 = tmp2(1114).intl;
        obj34.accessibilityLabel = intl5.string(tmp5(4499).Byq40w);
        obj32.children = tmp175(tmp2(6868).ActivityIndicator, obj34);
        tmp175Result13 = tmp175(tmp174, obj32);
      } else {
        tmp175Result13 = null;
      }
    }
  }
  items87[1] = tmp175Result13;
  let tmp175Result14 = null;
  if (tmp32) {
    const obj35 = { projectId };
    tmp175Result14 = tmp175(tmp5(19892), obj35);
  }
  items87[2] = tmp175Result14;
  let tmp175Result15 = null;
  if (null != tmp156) {
    const obj36 = {
      line: tmp156,
      spokenLine: null,
      onJumpToActivity: null,
      bottom: null,
      todos: null,
      todosLive: null,
      agents: null,
    };
    let retrySpokenLineResult;
    if (!stateFromStores7) {
      if (null != stateFromStores6) {
        retrySpokenLineResult = tmp2(15178).retrySpokenLine(stateFromStores6);
        const tmp2Result64 = tmp2(15178);
      }
    }
    obj36.spokenLine = retrySpokenLineResult;
    obj36.onJumpToActivity = callback20;
    obj36.bottom = tmp5(575).space.PX_12 + tmp82;
    obj36.todos = memo10;
    obj36.todosLive = checklistLiveResult;
    obj36.agents = memo11;
    tmp175Result15 = tmp175(tmp5(19894), obj36);
    const tmp5Result7 = tmp5(19894);
  }
  items87[3] = tmp175Result15;
  obj14.children = items87;
  obj13.children = c19(tmp2(11184).ConjureCardTouchContext.Provider, obj14);
  items80[2] = closure_18(stateFromStores3, obj13);
  const obj37 = { style: tmp.bottomStack, onLayout: callback4, children: null };
  const obj38 = {
    projectId,
    thinking: stateFromStores4,
    turnStartedAt: conjureTurnStartedAtResult,
    remixStartedAt: conjureRemixStartedAt,
    compacting: stateFromStores5,
    retry: stateFromStores6,
    saving: stateFromStores7,
    recalling: null,
    activity: null,
    projectUsage: null,
    connLabel: null,
    controlling: null,
    connFailed: null,
    thinkingOpen: null,
    onToggleThinking: null,
    paused: null,
  };
  let tmp197 = "loading" === chatEmptyStateResult;
  const tmp5Result = num(16336);
  if (tmp197) {
    tmp197 = 0 === memo.length;
  }
  obj38.recalling = tmp197;
  obj38.activity = stateFromStores8;
  obj38.projectUsage = stateFromStores9;
  obj38.connLabel = connectionLabelResult;
  obj38.controlling = conjureControlActive;
  obj38.connFailed = "failed" === str;
  obj38.thinkingOpen = tmp32;
  obj38.onToggleThinking = callback;
  let tmp198 = hidden;
  if (!hidden) {
    tmp198 = !stateFromStores;
  }
  obj38.paused = tmp198;
  const items89 = [closure_18(num(19895), obj38), ,];
  if (null == visibleConjurePublishEval) {
    if (null == tmp9) {
      if (null == tmp6) {
        if (null == tmp8) {
          if (!tmp55) {
            const obj39 = { style: tmp.notices, children: null };
            let tmp175Result16 = null;
            if (null != visibleConjurePublishEval) {
              const obj40 = { style: tmp.notice, children: null };
              const obj41 = { pending: visibleConjurePublishEval };
              obj40.children = tmp175(tmp5(19899), obj41, visibleConjurePublishEval.publishTurnId);
              tmp175Result16 = tmp175(tmp174, obj40);
            }
            const items90 = [tmp175Result16, , , , , , ,];
            let tmp175Result17 = null;
            if (null != tmp9) {
              const obj42 = { style: tmp.notice, children: null };
              const obj43 = { type: "critical", role: "alert", message: tmp9.message, action: null };
              const obj44 = { text: tmp9.retry.text, onPress: tmp9.retry.onClick };
              obj43.action = obj44;
              obj42.children = tmp175(tmp2(8270).InlineNotice, obj43);
              tmp175Result17 = tmp175(tmp174, obj42);
            }
            items90[1] = tmp175Result17;
            let tmp175Result18 = null;
            if (null != tmp6) {
              const obj45 = { style: tmp.notice, children: null };
              ({ message: obj80.message, onDismiss: obj80.onDismiss } = tmp6);
              obj45.children = tmp175(tmp2(8270).InlineNotice, {
                type: "warning",
                role: "status",
                message: null,
                onDismiss: null,
              });
              tmp175Result18 = tmp175(tmp174, obj45);
              const obj46 = { type: "warning", role: "status", message: null, onDismiss: null };
            }
            items90[2] = tmp175Result18;
            let tmp175Result19 = null;
            if (null != tmp8) {
              const obj47 = { style: tmp.notice, children: null };
              let str6 = "warning";
              if (tmp8.blocked) {
                str6 = "critical";
              }
              const obj48 = { type: str6, role: null, message: null };
              let str7 = "status";
              if (tmp8.blocked) {
                str7 = "alert";
              }
              obj48.role = str7;
              obj48.message = tmp8.message;
              obj47.children = tmp175(tmp2(8270).InlineNotice, obj48);
              tmp175Result19 = tmp175(tmp174, obj47);
            }
            items90[3] = tmp175Result19;
            let tmp175Result20 = null;
            if (null != tmp54.request) {
              const obj49 = { style: tmp.notice, children: null };
              const obj50 = {
                projectId,
                request: tmp54.request,
                canSend: tmp60,
                onDismiss: tmp54.close,
                onSent: callback2,
              };
              obj49.children = tmp175(tmp5(19877), obj50, tmp54.request.id);
              tmp175Result20 = tmp175(tmp174, obj49);
            }
            items90[4] = tmp175Result20;
            const obj51 = { projectId };
            items90[5] = tmp175(tmp5(19901), obj51);
            let tmp175Result21 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj52 = { style: tmp.notice, children: null };
              const obj53 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj87.ask, dismiss: obj87.onDismiss } = conjureSetupAskBar);
              obj52.children = tmp175(tmp5(19902), obj53);
              tmp175Result21 = tmp175(tmp174, obj52);
            }
            items90[6] = tmp175Result21;
            let tmp175Result22 = null;
            if (tmp55) {
              const obj54 = { style: tmp.notice, children: null };
              const obj55 = { bar: tmp47, canSend: null, onSendPrompt: null };
              let tmp207 = tmp60;
              if (tmp60) {
                tmp207 = !stateFromStores4;
              }
              obj55.canSend = tmp207;
              obj55.onSendPrompt = callback25;
              obj54.children = tmp175(tmp5(19903), obj55);
              tmp175Result22 = tmp175(tmp174, obj54);
              const tmp5Result9 = tmp5(19903);
            }
            items90[7] = tmp175Result22;
            obj39.children = items90;
            items89[1] = tmp173(tmp174, obj39);
            const obj56 = {
              projectId,
              canSend: tmp60,
              aiPaused: null,
              running: null,
              onSend: null,
              replyingTo: null,
              onCancelReply: null,
              onJumpToReplying: null,
              queued: null,
              confirmBeforeSend: null,
              onInterrupt: null,
              onDraftHasTextChange: null,
              focusRequest: null,
              hidden: null,
              onFocusChange: null,
              ref: null,
              onSendToOtherProjects: null,
            };
            let blocked;
            if (tmp8 != null) {
              blocked = tmp8.blocked;
            }
            obj56.aiPaused = true === blocked;
            obj56.running = stateFromStores4;
            obj56.onSend = callback25;
            obj56.replyingTo = target;
            obj56.onCancelReply = callback3;
            obj56.onJumpToReplying = callback19;
            obj56.queued = conjureQueuedMessages;
            obj56.confirmBeforeSend = callback26;
            let tmp210;
            if (stateFromStores4) {
              if (!result) {
                tmp210 = callback27;
              }
            }
            obj56.onInterrupt = tmp210;
            obj56.onDraftHasTextChange = tmp46;
            obj56.focusRequest = tmp24Result20[0];
            obj56.hidden = hidden;
            obj56.onFocusChange = onComposerFocusChange;
            obj56.ref = composerRef;
            let open;
            if (null == tmp54.request) {
              open = tmp54.open;
            }
            obj56.onSendToOtherProjects = open;
            items89[2] = tmp175(tmp5(15149), obj56);
            obj37.children = items89;
            items80[3] = tmp173(tmp174, obj37);
            obj5.children = items80;
            return tmp173(tmp174, obj5);
          }
        }
      }
    }
  }
  const tmp5Result8 = num(19895);
}
