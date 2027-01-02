// discord_app/modules/conjure/chat/native/ConjureNativeChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import LinearGradientDefault from "../../../../../_runtime/05953_LinearGradient.js";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import _modDef7091 from "../../../../../_runtime/metro/07091__.js";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import conjureChatTurns from "../conjureChatTurns.tsx";
import conjurePendingCreateId from "../../create/conjurePendingCreateId.tsx";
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
let ConjureConnectionStore = fn(8053);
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
  c43 = undefined;
  let first2;
  closure_45 = undefined;
  let ref;
  closure_47 = undefined;
  let stateFromStores11;
  c56 = undefined;
  let first3;
  closure_58 = undefined;
  let memo6;
  let callback5;
  let stateFromStores13;
  let sharedValue;
  closure_65 = undefined;
  let callback6;
  let callback7;
  closure_70 = undefined;
  let callback8;
  let callback9;
  closure_74 = undefined;
  c75 = undefined;
  let callback11;
  closure_79 = undefined;
  closure_81 = undefined;
  let callback16;
  closure_85 = undefined;
  ({ screenFocused, composerRef, onComposerFocusChange } = projectId);
  let tmp = first();
  items = [c8];
  const stateFromStores = require("initialize").useStateFromStores(items, () => "active" === _undefined.getState(), []);
  const tmp6 = num(19734)(projectId);
  let tmp7 = num(19735)(projectId);
  const tmp8 = num(19736)(projectId);
  const tmp9 = num(19737)(projectId);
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
  stateFromStores2 = require("initialize").useStateFromStores(items2, () => ConjureChatStore.getMessages(c0), items3);
  let tmp2Result = require("initialize");
  const items4 = [c15];
  const items5 = [projectId];
  stateFromStores3 = require("initialize").useStateFromStores(
    items4,
    () => ConjurePublishStatusStore.getPublishStatus(c0),
    items5,
  );
  const obj8 = stateFromStores2;
  const items6 = [stateFromStores2, stateFromStores3];
  memo = stateFromStores2.useMemo(
    () => conjurePublishCard.withLivePublishCard(stateFromStores2, stateFromStores3),
    items6,
  );
  const tmp2Result30 = require("initialize");
  const conjureQueuedMessages = require("conjureQueuedMessage").useConjureQueuedMessages(projectId);
  const tmp2Result31 = require("conjureQueuedMessage");
  const items7 = [onToggleChecklist];
  const items8 = [projectId];
  stateFromStores4 = require("initialize").useStateFromStores(items7, () => ConjureChatStore.isThinking(c0), items8);
  const tmp2Result32 = require("initialize");
  const items9 = [onToggleChecklist];
  const items10 = [projectId];
  const stateFromStores5 = require("initialize").useStateFromStores(
    items9,
    () => ConjureChatStore.isCompacting(c0),
    items10,
  );
  const tmp2Result33 = require("initialize");
  const items11 = [onToggleChecklist];
  const items12 = [projectId];
  const stateFromStores6 = require("initialize").useStateFromStores(
    items11,
    () => ConjureChatStore.getModelRetry(c0),
    items12,
  );
  const tmp2Result34 = require("initialize");
  const items13 = [onToggleChecklist];
  const items14 = [projectId];
  const stateFromStores7 = require("initialize").useStateFromStores(
    items13,
    () => ConjureChatStore.isSaving(c0),
    items14,
  );
  const tmp2Result35 = require("initialize");
  const items15 = [onToggleChecklist];
  const items16 = [projectId];
  const stateFromStores8 = require("initialize").useStateFromStores(
    items15,
    () => ConjureChatStore.getThinkingActivity(c0),
    items16,
  );
  const tmp2Result36 = require("initialize");
  const items17 = [onToggleChecklist];
  const items18 = [projectId];
  const stateFromStores9 = require("initialize").useStateFromStores(
    items17,
    () => ConjureChatStore.getProjectUsage(c0),
    items18,
  );
  const tmp2Result37 = require("initialize");
  [tmp25, tmp26] = hidden(stateFromStores2.useState(null), 2);
  c8 = tmp26;
  let tmp27 = null == tmp25;
  if (!tmp27) {
    let tmp28 = stateFromStores4;
    if (stateFromStores4) {
      tmp28 = tmp25 === projectId;
    }
    tmp27 = tmp28;
  }
  if (!tmp27) {
    tmp26(null);
  }
  const items19 = [projectId];
  let tmp31 = stateFromStores4;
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
    tmp31 = tmp25 === projectId;
  }
  const tmp24 = hidden(stateFromStores2.useState(null), 2);
  let result = require("conjurePendingCreateId").isPendingNativeCreateId(projectId);
  const tmp2Result38 = require("conjurePendingCreateId");
  const items20 = [stateFromStores12];
  const items21 = [projectId];
  let str = "connecting";
  if (!result) {
    str = tmp2Result39.useStateFromStores(items20, () => ConjureConnectionStore.getConnState(c0), items21);
  }
  tmp2Result39 = require("initialize");
  const items22 = [onToggleChecklist];
  const items23 = [projectId];
  stateFromStores10 = require("initialize").useStateFromStores(
    items22,
    () => ConjureChatStore.hasLoadedHistory(c0),
    items23,
  );
  const tmp2Result40 = require("initialize");
  const items24 = [onToggleChecklist];
  const items25 = [projectId];
  stateFromStores11 = require("initialize").useStateFromStores(
    items24,
    () => ConjureChatStore.isHistoryUnavailable(c0),
    items25,
  );
  const tmp2Result41 = require("initialize");
  const chatEmptyStateResult = require("ConjureChatEmptyState").chatEmptyState({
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
  const tmp2Result42 = require("ConjureChatEmptyState");
  const items28 = [c16];
  const items29 = [projectId];
  stateFromStores12 = require("initialize").useStateFromStores(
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
  const tmp2Result43 = require("initialize");
  const conjureSetupAskBar = require("conjureSetupAsk").useConjureSetupAskBar(projectId, memo);
  const tmp2Result44 = require("conjureSetupAsk");
  [c15, c16] = hidden(
    obj8.useState(() => new Map()),
    2,
  );
  onToggleChecklist = obj8.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined2((get) => c0(19748).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items31 = [memo];
  closure_18 = obj8.useMemo(() => conjurePendingPlan.planVersions(memo), items31);
  const tmp23Result = hidden(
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
    _undefined3((get) => c0(19748).toggleConjureCard(get, closure_0, closure_1));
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
  const tmp23Result13 = hidden(
    obj8.useState(() => new Map()),
    2,
  );
  [tmp44, tmp45] = hidden(num(19751)(projectId), 2);
  const tmp46 = num(19752)(projectId);
  const tmp23Result14 = hidden(num(19751)(projectId), 2);
  const visibleConjurePublishEval = require("conjurePublishEval").useVisibleConjurePublishEval(
    projectId,
    !hidden,
    stateFromStores4,
    tmp44,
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
  const tmp23Result15 = hidden(obj8.useState(null), 2);
  first = tmp23Result15[0];
  onDismissClarification = tmp23Result15[1];
  const tmp23Result16 = hidden(obj8.useState(null), 2);
  first1 = tmp23Result16[0];
  onDismissAppBuildRequest = tmp23Result16[1];
  const tmp53 = num(19753)(projectId);
  let tmp54 = null != tmp46;
  if (tmp54) {
    tmp54 = null == memo1 || memo1 === first;
    const tmp55 = null == memo1 || memo1 === first;
  }
  if (tmp54) {
    tmp54 = null == tmp53.request;
  }
  sent = tmp53.sent;
  const request = tmp53.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items36 = [id, sent];
  let tmp59 = tmp58;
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
    tmp59 = "connecting" === str;
  }
  canSend = tmp59;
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
  const items39 = [tmp59, memo3];
  const effect2 = obj8.useEffect(() => {
    let tmp = closure_31;
    if (closure_31) {
      tmp = null != memo3;
    }
    if (!tmp) {
      closure_34.current = null;
    }
  }, items39);
  obj8.useRef({ canSend: tmp59, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items40 = [tmp59, memo3, render_id, projectId];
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
  const tmp2Result45 = require("conjurePublishEval");
  [tmp66, c37] = hidden(obj8.useState(null), 2);
  let projectId1;
  if (tmp66 != null) {
    projectId1 = tmp66.projectId;
  }
  target = null;
  if (projectId1 === projectId) {
    target = tmp66.target;
  }
  const tmp23Result18 = hidden(obj8.useState(null), 2);
  closure_39 = tmp23Result18[1];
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
  const tmp23Result17 = hidden(obj8.useState(null), 2);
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
  const items43 = [tmp59, memo3, joined, first1, memo1, id1];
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
  const memo5 = obj8.useMemo(() => {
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
  const arr = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  [tmp76, c43] = hidden(obj8.useState(64), 2);
  const tmp23Result20 = hidden(obj8.useState(false), 2);
  first2 = tmp23Result20[0];
  closure_45 = tmp23Result20[1];
  const callback4 = obj8.useCallback((nativeEvent) => {
    closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    _undefined5((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_45(true);
  }, []);
  const tmp23Result19 = hidden(obj8.useState(64), 2);
  let bound = tmp76;
  if (!tmp2Result46.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp76, 52);
  }
  ref = obj8.useRef(null);
  closure_47 = obj8.useRef(null);
  obj8.useRef(null);
  obj8.useRef(true);
  obj8.useRef(0);
  obj8.useRef(0);
  let tmp82 = stateFromStores10;
  if (!stateFromStores10) {
    tmp82 = stateFromStores11;
  }
  stateFromStores11 = tmp82;
  const items45 = [stateFromStores2];
  memo6 = obj8.useMemo(() => stateFromStores2.some((id) => render_id(id.id)), items45);
  let tmp84 = tmp82;
  if (!tmp82) {
    tmp84 = memo6;
  }
  memo6 = tmp84;
  let tmp85 = !tmp82;
  if (!tmp82) {
    tmp85 = memo6;
  }
  memo6 = tmp85;
  tmp2Result46 = require("PlatformUtils");
  [tmp87, tmp88] = hidden(
    obj8.useState(() => {
      let tmp = null;
      if (memo6) {
        tmp = c0;
      }
      return tmp;
    }),
    2,
  );
  c56 = tmp88;
  const tmp23Result22 = hidden(obj8.useState(null), 2);
  first3 = tmp23Result22[0];
  closure_58 = tmp23Result22[1];
  const tmp23Result23 = hidden(obj8.useState(projectId), 2);
  if (tmp23Result23[0] !== projectId) {
    tmp23Result23[1](projectId);
    let result1 = null != tmp87;
    if (result1) {
      result1 = tmp2(11392).isResolvedPendingNativeCreate(tmp87, projectId);
      const tmp2Result47 = tmp2(11392);
    }
    if (result1) {
      tmp88(projectId);
    }
  }
  let tmp95 = tmp85;
  if (tmp85) {
    tmp95 = tmp87 !== projectId;
  }
  if (tmp95) {
    tmp88(projectId);
  }
  let tmp97 = tmp87 === projectId;
  if (!tmp97) {
    tmp97 = "unavailable" === chatEmptyStateResult && !tmp82;
    const tmp98 = "unavailable" === chatEmptyStateResult && !tmp82;
  }
  if (!tmp97) {
    tmp97 = tmp85;
  }
  memo6 = tmp97;
  obj8.useRef(false);
  const items46 = [tmp97];
  const layoutEffect1 = obj8.useLayoutEffect(() => {
    closure_60.current = memo6;
  }, items46);
  const items47 = [projectId];
  callback5 = obj8.useCallback(() => {
    closure_60.current = true;
    _undefined6(c0);
    closure_58(null);
  }, items47);
  const tmp23Result21 = hidden(
    obj8.useState(() => {
      let tmp = null;
      if (memo6) {
        tmp = c0;
      }
      return tmp;
    }),
    2,
  );
  const items48 = [memo];
  stateFromStores13 = require("initialize").useStateFromStores(items48, () => memo.useReducedMotion);
  obj8.useRef(hidden);
  const items49 = [hidden];
  const layoutEffect2 = obj8.useLayoutEffect(() => {
    closure_63.current = hidden;
  }, items49);
  const tmp2Result48 = require("initialize");
  let num4 = 0;
  if (tmp97) {
    num4 = 1;
  }
  sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(num4);
  const items50 = [stateFromStores13, sharedValue, tmp97];
  const layoutEffect3 = obj8.useLayoutEffect(() => {
    num = 0;
    if (memo6) {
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
  }, items50);
  const tmp2Result49 = require("../../../../../_runtime/metro/01662__.js");
  const items51 = [onDismissClarification, sharedValue];
  _require = undefined;
  [tmp105, tmp106] = items51;
  class ConjureNativeChatTsx1 {
    constructor() {
      obj = { opacity: closure_0.get() };
      return obj;
    }
  }
  const items52 = [tmp106];
  ConjureNativeChatTsx1.__closure = items52;
  ConjureNativeChatTsx1.__workletHash = 4539405975697;
  ConjureNativeChatTsx1.__initData = tmp105;
  const animatedStyle = require("../../../../../_runtime/metro/01662__.js").useAnimatedStyle(ConjureNativeChatTsx1);
  closure_65 = obj8.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  obj8.useRef(false);
  const items53 = [projectId];
  const layoutEffect4 = obj8.useLayoutEffect(() => {
    closure_47.current = null;
    closure_66.current = false;
    closure_65.current.contentHeight = 0;
    closure_65.current.measuredRowCount = null;
  }, items53);
  obj8.useRef({ rowCount: 0, historySettled: false, hasOptimisticRows: false });
  callback6 = obj8.useCallback((arg0) => {
    let tmp = arg0;
    const current = closure_65.current;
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
  const items54 = [callback6, callback5];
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
                current = "reveal" !== closure_1_68();
              }
              if (!current) {
                closure_1_61();
              }
            });
          });
        }
      } else {
        callback5();
      }
    }
  }, items54);
  let tmp111 = !tmp97;
  if (!tmp97) {
    tmp111 = !hidden;
  }
  closure_70 = tmp111;
  const items55 = [tmp84, projectId, first3, tmp111];
  const effect3 = obj8.useEffect(() => {
    if (closure_70) {
      if (first3 !== timeout) {
        num = 0;
        if (memo6) {
          num = 150;
        }
        timeout = setTimeout(() => closure_1_58(closure_0), num);
        return () => clearTimeout(closure_0);
      }
    }
  }, items55);
  const items56 = [memo.length, tmp82, memo6, callback7];
  const layoutEffect5 = obj8.useLayoutEffect(() => {
    closure_67.current = { rowCount: memo.length, historySettled: stateFromStores11, hasOptimisticRows: memo6 };
    closure_0 = requestAnimationFrame(callback7);
    return () => cancelAnimationFrame(closure_0);
  }, items56);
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
    closure_50.current = timestamp + 500;
    closure_51.current = timestamp + 2000;
  }, []);
  const items57 = [projectId, callback9];
  const effect4 = obj8.useEffect(() => {
    closure_49.current = true;
    callback9();
  }, items57);
  const items58 = [stateFromStores10, callback9];
  const effect5 = obj8.useEffect(() => {
    if (stateFromStores10) {
      callback9();
    }
  }, items58);
  obj8.useRef(null);
  const items59 = [callback7];
  const callback10 = obj8.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref12.current = height;
    if (obj.keepsBottomOnShrink(ref12.current, height, closure_47.current)) {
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
    closure_65.current.viewportHeight = height;
    callback7();
  }, items59);
  closure_74 = obj8.useRef(null);
  const tmp2Result50 = require("../../../../../_runtime/metro/01662__.js");
  [tmp120, tmp121] = hidden(obj8.useState(null), 2);
  c75 = tmp121;
  if (tmp122) {
    tmp121(null);
  }
  obj8.useRef(null);
  obj8.useRef(false);
  callback11 = obj8.useCallback((current) => {
    closure_76.current = current;
    closure_77.current = false;
    _undefined7(current);
  }, []);
  let projectId2;
  if (tmp120 != null) {
    projectId2 = tmp120.projectId;
  }
  let tmp126 = projectId2 === projectId;
  if (tmp126) {
    const atResult = stateFromStores2.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp126 = tmp120.planId === render_id1;
  }
  closure_79 = tmp126;
  const items60 = [projectId, stateFromStores2, memo, callback11];
  const effect6 = obj8.useEffect(() => {
    const takeArrivedPlanResult = projectId(19749).takeArrivedPlan(closure_74, projectId, stateFromStores2);
    projectId = takeArrivedPlanResult;
    let current = closure_47.current;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        if (findIndexResult >= 0) {
          closure_49.current = false;
          closure_48.current = null;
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
        tmp(19757);
      }
    }
    let obj = projectId(19749);
    tmp = projectId;
    tmp3 = projectId;
  }, items60);
  const items61 = [first2, tmp84, callback5, tmp97];
  const effect7 = obj8.useEffect(() => {
    if (first2) {
      if (memo6) {
        if (!memo6) {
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
  }, items61);
  const items62 = [projectId];
  const callback12 = obj8.useCallback(() => {
    closure_2_11(c0);
  }, items62);
  const items63 = [callback6, callback5, callback8, callback11];
  const callback13 = obj8.useCallback(() => {
    closure_49.current = false;
    closure_77.current = true;
    if (obj.getKeyboardIsOpen()) {
      ChatInputUtils.dismissKeyboard();
      const tmpResult = ChatInputUtils;
    }
    obj = useKeyboardIsOpen;
  }, []);
  const items64 = [callback7, callback8, callback9];
  const callback14 = obj8.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_47.current = {
      offsetY: nativeEvent.contentOffset.y,
      viewportHeight: nativeEvent.layoutMeasurement.height,
      contentHeight: nativeEvent.contentSize.height,
    };
    if (!ref8.current) {
      const tmp3 = callback6(closure_47.current);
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
      current2 = conjureTranscriptScroll.isNearBottom(closure_47.current);
    }
    if (current2) {
      callback11(null);
    }
  }, items63);
  let tmp135;
  const callback15 = obj8.useCallback((arg0, contentHeight) => {
    closure_65.current.contentHeight = contentHeight;
    closure_65.current.measuredRowCount = ref11.current.rowCount;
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
    const current2 = closure_47.current;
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
    }
  }, items64);
  if (null != memo5) {
    tmp135 = memo[memo5];
  }
  let conjureTurnStartedAtResult;
  if (null != tmp135) {
    conjureTurnStartedAtResult = tmp2(11564).conjureTurnStartedAt(tmp135);
    const tmp2Result51 = tmp2(11564);
  }
  obj8.useRef(num);
  const items65 = [num];
  const effect8 = obj8.useEffect(() => {
    ref15.current = num;
    const isIOSResult = PlatformUtils.isIOS();
    let current = !isIOSResult;
    if (!isIOSResult) {
      current = num > ref15.current;
    }
    if (current) {
      current = ref8.current;
    }
    if (current) {
      let isNearBottomResult = null == closure_47.current;
      if (!isNearBottomResult) {
        isNearBottomResult = conjureTranscriptScroll.isNearBottom(tmp6.current);
        const tmp2Result = conjureTranscriptScroll;
      }
      current = isNearBottomResult;
    }
    if (current) {
      const current2 = ref.current;
      if (current2 != null) {
        current2.scrollToEnd({ animated: false });
      }
    }
  }, items65);
  const items66 = [memo];
  closure_81 = obj8.useMemo(() => ConjureRepliedMessage.repliesByMessage(memo), items66);
  const items67 = [memo];
  callback16 = obj8.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => {
      let tmp2 = id.id === closure_0;
      if (!tmp2) {
        tmp2 = c0(19758).conjureMessageReplyId(id) === tmp;
        const obj = c0(19758);
      }
      return tmp2;
    });
    if (findIndexResult >= 0) {
      closure_49.current = false;
      const current = ref.current;
      if (current != null) {
        let obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items67);
  const items68 = [target, callback16];
  const callback17 = obj8.useCallback(() => {
    if (null != target) {
      callback16(tmp.id);
    }
  }, items68);
  const callback18 = obj8.useCallback(() => {
    const current = closure_47.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      isNearBottomResult = conjureTranscriptScroll.isNearBottom(current);
    }
    if (isNearBottomResult) {
      closure_48.current = "always";
    }
  }, []);
  obj8.useRef(false);
  obj8.useRef(false);
  closure_85 = obj8.useCallback((arg0) => {
    let tmp2 = arg0;
    if (arg0) {
      tmp2 = !ref17.current;
    }
    closure_83.current = tmp2;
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
  const items69 = [num];
  const effect9 = obj8.useEffect(() => {
    ref17.current = num > 0;
    let current = ref17.current;
    if (current) {
      current = ref16.current;
    }
    if (current) {
      ref16.current = false;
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
  }, items69);
  obj8.useRef(false);
  const callback19 = obj8.useCallback(() => {
    closure_86.current = true;
  }, []);
  const callback20 = obj8.useCallback(() => {
    closure_86.current = false;
  }, []);
  const items70 = [tmp126, projectId, callback11];
  const callback21 = obj8.useCallback(() => {
    const current = ref18.current;
    let keyboardIsOpen = !current;
    if (!current) {
      keyboardIsOpen = useKeyboardIsOpen.getKeyboardIsOpen();
    }
    if (keyboardIsOpen) {
      ChatInputUtils.dismissKeyboard();
    }
    ref18.current = false;
  }, []);
  const callback22 = obj8.useCallback((content, attachments, inReplyTo) => {
    if (closure_79) {
      callback11(null);
    }
    let str = "send";
    if (closure_79) {
      str = "always";
    }
    closure_48.current = str;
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
    obj = conjurePendingCreateId;
  }, items70);
  const items71 = [projectId];
  const items72 = [projectId];
  const callback23 = obj8.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(c0);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items71);
  const callback24 = obj8.useCallback(() => {
    React6(c0);
  }, items72);
  let connectionLabelResult = null;
  if ("open" !== str) {
    if ("connecting" !== str) {
      connectionLabelResult = tmp2(11554).connectionLabel(str);
      const tmp2Result52 = tmp2(11554);
    } else {
      connectionLabelResult = null;
    }
  }
  tmp122 = null != tmp120 && tmp120.projectId !== projectId;
  const tmp23Result24 = hidden(obj8.useState(null), 2);
  const obj5 = { style: tmp.container, children: null };
  const conjureControlActive = require("conjurePreviewControlLease").useConjureControlActive(projectId);
  const obj6 = {
    thinking: stateFromStores4,
    bandHeight: 500,
    backgroundColor: stateFromStores1,
    bleedBottom: num(1637)().bottom,
    paused: null,
  };
  let tmp155 = hidden;
  const tmp2Result53 = require("conjurePreviewControlLease");
  if (!hidden) {
    tmp155 = !stateFromStores;
  }
  obj6.paused = tmp155;
  const items73 = [closure_18(num(19761), obj6), , ,];
  let tmp151Result = null;
  if (null != tmp7) {
    const obj7 = { style: tmp.workNoticeBar, accessibilityLiveRegion: "polite", children: null };
    const obj9 = { style: tmp.workNoticeIcon, children: null };
    const obj10 = { size: "xs", color: tmp5(575).colors.ICON_FEEDBACK_INFO };
    obj9.children = tmp153(tmp2(6139).CircleInformationIcon, obj10);
    const items74 = [tmp153(tmp152, obj9), ,];
    const obj11 = {
      variant: "body-sm/normal",
      color: "text-strong",
      style: tmp.workNoticeText,
      children: tmp7.message,
    };
    items74[1] = tmp153(tmp2(5926).Text, obj11);
    const obj12 = {
      variant: "icon-only",
      size: "sm",
      icon: tmp153(tmp2(7107).XSmallIcon, { size: "sm" }),
      accessibilityLabel: null,
      onPress: null,
    };
    let intl = tmp2(1114).intl;
    obj12.accessibilityLabel = intl.string(tmp2(1114).t.WAI6xu);
    obj12.onPress = tmp7.onDismiss;
    items74[2] = tmp153(tmp2(8274).IconButton, obj12);
    obj7.children = items74;
    tmp151Result = tmp151(tmp152, obj7);
  }
  items73[1] = tmp151Result;
  const obj13 = { style: tmp.transcriptArea, onTouchEnd: callback21, onTouchCancel: callback20, children: null };
  const obj14 = { value: callback19, children: null };
  if (first2) {
    const items75 = [tmp.transcript];
    let transcriptHidden = !tmp97;
    if (!tmp97) {
      transcriptHidden = tmp.transcriptHidden;
    }
    const obj15 = { style: null, pointerEvents: null, children: null };
    items75[1] = transcriptHidden;
    obj15.style = items75;
    let str3 = "none";
    if (tmp97) {
      str3 = "auto";
    }
    obj15.pointerEvents = str3;
    const obj16 = { style: null, children: null };
    const items76 = [tmp.transcript, animatedStyle];
    obj16.style = items76;
    const obj17 = { clearance: tmp76, children: null };
    const obj18 = {
      ref,
      scrollsToTop: false,
      fadingEdgeLength: 52,
      removeClippedSubviews: null,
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
    const tmp157 = first1;
    const tmp2Result54 = tmp2(1383);
    obj18.removeClippedSubviews = tmp2(1383).isIOS() && undefined;
    obj18.onScroll = callback14;
    obj18.onLayout = callback10;
    obj18.onScrollBeginDrag = callback13;
    obj18.onContentSizeChange = callback15;
    obj18.onStartReached = callback12;
    const tmp158 = tmp2(1383).isIOS() && undefined;
    let str4 = "on-drag";
    if (tmp2Result55.isIOS()) {
      str4 = "interactive";
    }
    obj18.keyboardDismissMode = str4;
    tmp2Result55 = tmp2(1383);
    let tmp159;
    if (tmp2Result56.isIOS()) {
      const obj19 = { top: num };
      tmp159 = obj19;
    }
    obj18.contentInset = tmp159;
    tmp2Result56 = tmp2(1383);
    let tmp153Result = null;
    if (!tmp2Result57.isIOS()) {
      tmp153Result = null;
      if (num > 0) {
        const obj20 = { style: null };
        const obj21 = { height: num };
        obj20.style = obj21;
        tmp153Result = tmp153(tmp152, obj20);
      }
    }
    obj18.ListHeaderComponent = tmp153Result;
    const items77 = [tmp.transcript];
    tmp2Result57 = tmp2(1383);
    let isIOSResult = tmp2(1383).isIOS();
    let tmp162 = !isIOSResult;
    if (!isIOSResult) {
      const obj22 = { marginBottom: tmp76 - bound };
      tmp162 = obj22;
    }
    items77[1] = tmp162;
    obj18.style = items77;
    const items78 = [tmp.transcriptContent];
    const obj23 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    items78[1] = obj23;
    obj18.contentContainerStyle = items78;
    obj18.data = memo;
    obj18.extraData = memo4;
    let AUTOSCROLL_THRESHOLD;
    if (!tmp126) {
      AUTOSCROLL_THRESHOLD = tmp2(19757).AUTOSCROLL_THRESHOLD;
    }
    const obj24 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    obj18.maintainVisibleContentPosition = obj24;
    obj18.keyExtractor = function keyExtractor(render_id) {
      return render_id.render_id;
    };
    const obj25 = { projectId, messages: memo, draftHasText: tmp44, onAskForIdeas: null, onShow: null };
    let tmp166;
    const tmp164 = c20;
    const tmp2Result58 = tmp2(1383);
    if (tmp59) {
      tmp166 = callback1;
    }
    const obj26 = { children: null };
    obj25.onAskForIdeas = tmp166;
    obj25.onShow = callback18;
    const items79 = [tmp153(tmp5(19764), obj25, projectId)];
    const obj27 = { projectId };
    items79[1] = tmp153(tmp2(11187).ConjureHostApprovalCards, obj27);
    obj26.children = items79;
    obj18.ListFooterComponent = tmp151(tmp164, obj26);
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
        obj.replies = closure_81.get(item.render_id);
        obj.onJumpToReplied = callback16;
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
          tmp25 = closure_85;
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
      obj17.children = tmp153(tmp2(7793).FlashList, obj18);
      obj16.children = tmp153(tmp157, obj17);
      obj15.children = tmp153(tmp5(1662).View, obj16);
      let obj30 = obj15;
    } else {
      const obj28 = { style: tmp.placeholder, children: null };
      const intl3 = tmp2(1114).intl;
      if ("unavailable" === chatEmptyStateResult) {
        let AyiQEp = tmp5(4499).Td4Sf4;
      } else {
        AyiQEp = tmp5(4499).AyiQEp;
      }
      const obj29 = { variant: "body-sm/normal", color: "text-muted", children: intl3.string(AyiQEp) };
      obj28.children = tmp153(tmp2(5926).Text, obj29);
      tmp153(tmp152, obj28);
    }
    const tmp5Result5 = tmp5(19764);
  } else {
    obj30 = { style: tmp.transcript };
  }
  const items80 = [closure_18(stateFromStores3, obj30), ,];
  let tmp153Result12 = null;
  if (tmp111) {
    tmp153Result12 = null;
    if (!memo6) {
      if (!tmp84) {
        const obj31 = { style: null, pointerEvents: "none", children: null };
        const items81 = [tmp.loadingOverlay];
        const obj32 = { paddingTop: num, paddingBottom: tmp76 };
        items81[1] = obj32;
        obj31.style = items81;
        const obj33 = { accessible: true, accessibilityRole: "progressbar", accessibilityLabel: null };
        const intl2 = tmp2(1114).intl;
        obj33.accessibilityLabel = intl2.string(tmp5(4499).Byq40w);
        obj31.children = tmp153(tmp2(6868).ActivityIndicator, obj33);
        tmp153Result12 = tmp153(tmp152, obj31);
      } else {
        tmp153Result12 = null;
      }
    }
  }
  items80[1] = tmp153Result12;
  let tmp153Result13 = null;
  if (tmp31) {
    const obj34 = { projectId };
    tmp153Result13 = tmp153(tmp5(19926), obj34);
  }
  items80[2] = tmp153Result13;
  obj14.children = items80;
  obj13.children = c19(require("ConjureNativeCardSurface").ConjureCardTouchContext.Provider, obj14);
  items73[2] = closure_18(stateFromStores3, obj13);
  const obj35 = { style: tmp.bottomStack, onLayout: callback4, children: null };
  const obj36 = {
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
  let tmp172 = "loading" === chatEmptyStateResult;
  const tmp5Result = num(19761);
  if (tmp172) {
    tmp172 = 0 === memo.length;
  }
  obj36.recalling = tmp172;
  obj36.activity = stateFromStores8;
  obj36.projectUsage = stateFromStores9;
  obj36.connLabel = connectionLabelResult;
  obj36.controlling = conjureControlActive;
  obj36.connFailed = "failed" === str;
  obj36.thinkingOpen = tmp31;
  obj36.onToggleThinking = callback;
  let tmp173 = hidden;
  if (!hidden) {
    tmp173 = !stateFromStores;
  }
  obj36.paused = tmp173;
  const items82 = [closure_18(num(19928), obj36), ,];
  if (null == visibleConjurePublishEval) {
    if (null == tmp9) {
      if (null == tmp6) {
        if (null == tmp8) {
          if (!tmp54) {
            const obj37 = { style: tmp.notices, children: null };
            let tmp153Result14 = null;
            if (null != visibleConjurePublishEval) {
              const obj38 = { style: tmp.notice, children: null };
              const obj39 = { pending: visibleConjurePublishEval };
              obj38.children = tmp153(tmp5(19932), obj39, visibleConjurePublishEval.publishTurnId);
              tmp153Result14 = tmp153(tmp152, obj38);
            }
            const items83 = [tmp153Result14, , , , , , ,];
            let tmp153Result15 = null;
            if (null != tmp9) {
              const obj40 = { style: tmp.notice, children: null };
              const obj41 = { type: "critical", role: "alert", message: tmp9.message, action: null };
              const obj42 = { text: tmp9.retry.text, onPress: tmp9.retry.onClick };
              obj41.action = obj42;
              obj40.children = tmp153(tmp2(8271).InlineNotice, obj41);
              tmp153Result15 = tmp153(tmp152, obj40);
            }
            items83[1] = tmp153Result15;
            let tmp153Result16 = null;
            if (null != tmp6) {
              const obj43 = { style: tmp.notice, children: null };
              ({ message: obj75.message, onDismiss: obj75.onDismiss } = tmp6);
              obj43.children = tmp153(tmp2(8271).InlineNotice, {
                type: "warning",
                role: "status",
                message: null,
                onDismiss: null,
              });
              tmp153Result16 = tmp153(tmp152, obj43);
              const obj44 = { type: "warning", role: "status", message: null, onDismiss: null };
            }
            items83[2] = tmp153Result16;
            let tmp153Result17 = null;
            if (null != tmp8) {
              const obj45 = { style: tmp.notice, children: null };
              let str6 = "warning";
              if (tmp8.blocked) {
                str6 = "critical";
              }
              const obj46 = { type: str6, role: null, message: null };
              let str7 = "status";
              if (tmp8.blocked) {
                str7 = "alert";
              }
              obj46.role = str7;
              obj46.message = tmp8.message;
              obj45.children = tmp153(tmp2(8271).InlineNotice, obj46);
              tmp153Result17 = tmp153(tmp152, obj45);
            }
            items83[3] = tmp153Result17;
            let tmp153Result18 = null;
            if (null != tmp53.request) {
              const obj47 = { style: tmp.notice, children: null };
              const obj48 = {
                projectId,
                request: tmp53.request,
                canSend: tmp59,
                onDismiss: tmp53.close,
                onSent: callback2,
              };
              obj47.children = tmp153(tmp5(19911), obj48, tmp53.request.id);
              tmp153Result18 = tmp153(tmp152, obj47);
            }
            items83[4] = tmp153Result18;
            const obj49 = { projectId };
            items83[5] = tmp153(tmp5(19934), obj49);
            let tmp153Result19 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj50 = { style: tmp.notice, children: null };
              const obj51 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj82.ask, dismiss: obj82.onDismiss } = conjureSetupAskBar);
              obj50.children = tmp153(tmp5(19935), obj51);
              tmp153Result19 = tmp153(tmp152, obj50);
            }
            items83[6] = tmp153Result19;
            let tmp153Result20 = null;
            if (tmp54) {
              const obj52 = { style: tmp.notice, children: null };
              const obj53 = { bar: tmp46, canSend: null, onSendPrompt: null };
              let tmp182 = tmp59;
              if (tmp59) {
                tmp182 = !stateFromStores4;
              }
              obj53.canSend = tmp182;
              obj53.onSendPrompt = callback22;
              obj52.children = tmp153(tmp5(19936), obj53);
              tmp153Result20 = tmp153(tmp152, obj52);
              const tmp5Result7 = tmp5(19936);
            }
            items83[7] = tmp153Result20;
            obj37.children = items83;
            items82[1] = tmp151(tmp152, obj37);
            const obj54 = {
              projectId,
              canSend: tmp59,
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
              screenFocused: null,
              onFocusChange: null,
              ref: null,
              onSendToOtherProjects: null,
            };
            let blocked;
            if (tmp8 != null) {
              blocked = tmp8.blocked;
            }
            obj54.aiPaused = true === blocked;
            obj54.running = stateFromStores4;
            obj54.onSend = callback22;
            obj54.replyingTo = target;
            obj54.onCancelReply = callback3;
            obj54.onJumpToReplying = callback17;
            obj54.queued = conjureQueuedMessages;
            obj54.confirmBeforeSend = callback23;
            let tmp185;
            if (stateFromStores4) {
              if (!result) {
                tmp185 = callback24;
              }
            }
            obj54.onInterrupt = tmp185;
            obj54.onDraftHasTextChange = tmp45;
            obj54.focusRequest = tmp23Result18[0];
            obj54.hidden = hidden;
            obj54.screenFocused = screenFocused;
            obj54.onFocusChange = onComposerFocusChange;
            obj54.ref = composerRef;
            let open;
            if (null == tmp53.request) {
              open = tmp53.open;
            }
            obj54.onSendToOtherProjects = open;
            items82[2] = tmp153(tmp5(11418), obj54);
            obj35.children = items82;
            items73[3] = tmp151(tmp152, obj35);
            obj5.children = items73;
            return tmp151(tmp152, obj5);
          }
        }
      }
    }
  }
  const tmp5Result6 = num(19928);
}
