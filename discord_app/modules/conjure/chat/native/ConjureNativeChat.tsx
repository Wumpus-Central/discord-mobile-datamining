// discord_app/modules/conjure/chat/native/ConjureNativeChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05952_LinearGradient.js";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import _modDef7090 from "../../../../../_runtime/metro/07090__.js";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import conjureChatTurns from "../conjureChatTurns.tsx";
import ConjureTimelineTree from "../../agent_activity/ConjureTimelineTree.tsx";
import conjurePublishCard from "../../publish/conjurePublishCard.tsx";
import ConjureClarification from "../../clarification/ConjureClarification.tsx";
import ConjureTodoState from "../../agent_activity/ConjureTodoState.tsx";
import ConjureSecretRequestState from "../../secrets/ConjureSecretRequestState.tsx";
import conjureCardOverrides from "../conjureCardOverrides.tsx";
import conjurePendingPlan from "../../plan/conjurePendingPlan.tsx";
import ConjureChatGrouping from "../ConjureChatGrouping.tsx";
import conjureAttachmentDrafts from "../conjureAttachmentDrafts.tsx";
import ConjureAppBuildRequest from "../../app_build_request/ConjureAppBuildRequest.tsx";
import conjureTranscriptScroll from "../conjureTranscriptScroll.tsx";
import ConjureTodoAgents from "../../agent_activity/ConjureTodoAgents.tsx";
import ConjureRepliedMessage from "../ConjureRepliedMessage.tsx";
import confirmManagedCopyEditDefault from "../../managed_copy/native/confirmManagedCopyEdit.tsx";
import ConjureMessageRowDefault from "ConjureMessageRow.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ThemeStore from "../../../user_settings/ThemeStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjureManagedCopyStore from "../../managed_copy/ConjureManagedCopyStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";
import ConjureSettingsStore from "../../settings/ConjureSettingsStore.tsx";
import ConjureChatStore from "../ConjureChatStore.tsx";

require = fn;
function TranscriptFade(children) {
  children = children.children;
  const tmp = closure_23();
  let tmp3 = children;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: null, children: null };
    const obj3 = { style: tmp.transcript, children: null };
    const obj4 = { style: tmp.maskSolid };
    items = [closure_1_16(View, obj4), ,];
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = closure_1_16(LinearGradientDefault, obj5);
    const obj6 = { style: null };
    const obj7 = { height: null };
    const _Math = Math;
    obj7.height = Math.max(0, children.clearance - 52);
    obj6.style = obj7;
    items[2] = closure_1_16(View, obj6);
    obj3.children = items;
    obj2.maskElement = closure_1_17(View, obj3);
    obj2.children = children;
    tmp3 = closure_1_16(_modDef7090, obj2);
  }
  return tmp3;
}
const View = fn(17).View;
let ConjureConnectionStore = fn(8036);
({ interruptTurn: closure_8, loadOlderHistory: closure_9, sendUserMessage: closure_10 } = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const jsxProd = fn(21);
({ jsx: closure_16, jsxs: closure_17, Fragment: closure_18 } = jsxProd);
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
obj2.bottomStack = { position: "absolute", left: 0, right: 0, bottom: 0 };
let obj6 = { paddingTop: nativeDefault.space.PX_8 };
obj2.notices = { paddingTop: nativeDefault.space.PX_8 };
let obj7 = { paddingTop: nativeDefault.space.PX_8 };
obj2.notice = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING,
  paddingBottom: nativeDefault.space.PX_8,
};
let obj8 = {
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
let closure_23 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeChat.tsx");

export default function ConjureNativeChat(projectId) {
  projectId = projectId.projectId;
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
  c7 = undefined;
  let stateFromStores11;
  let render_id;
  let memo1;
  set = undefined;
  let stateFromStores13;
  let memo2;
  c14 = undefined;
  c15 = undefined;
  let onToggleChecklist;
  closure_17 = undefined;
  c18 = undefined;
  c19 = undefined;
  let onTogglePlan;
  closure_21 = undefined;
  closure_22 = undefined;
  closure_23 = undefined;
  let first;
  let onDismissClarification;
  let first1;
  let onDismissAppBuildRequest;
  let sent;
  let id;
  let canSend;
  let memo3;
  closure_35 = undefined;
  c36 = undefined;
  let target;
  closure_38 = undefined;
  closure_39 = undefined;
  let joined;
  let id1;
  let memo5;
  let memo6;
  c44 = undefined;
  c45 = undefined;
  let first2;
  closure_47 = undefined;
  let bound;
  let ref;
  closure_50 = undefined;
  c55 = undefined;
  let callback5;
  closure_58 = undefined;
  let callback6;
  let callback7;
  let stateFromStores12;
  let callback8;
  let callback9;
  closure_66 = undefined;
  c67 = undefined;
  let callback11;
  c72 = undefined;
  let callback14;
  closure_76 = undefined;
  let callback18;
  closure_80 = undefined;
  let tmp = closure_23();
  items = [c7];
  let stateFromStores = projectId(504).useStateFromStores(items, () => "active" === _undefined.getState(), []);
  const tmp6 = num(19603)(projectId);
  let tmp7 = num(19604)(projectId);
  let tmp8 = num(19605)(projectId);
  const tmp9 = num(19606)(projectId);
  let obj = projectId(504);
  const conjureRemixStartedAt = projectId(19606).useConjureRemixStartedAt(projectId);
  let obj2 = projectId(19606);
  const items1 = [stateFromStores4];
  const stateFromStores1 = projectId(504).useStateFromStores(items1, () => {
    const internal = num(575).internal;
    return internal.resolveSemanticColor(stateFromStores4.theme, num(575).colors.BACKGROUND_BASE_LOW);
  });
  let obj3 = projectId(504);
  if (stateFromStores) {
    stateFromStores = !hidden;
  }
  const ackConjureProjectWhileViewing = projectId(7990).useAckConjureProjectWhileViewing(projectId, stateFromStores);
  const obj4 = projectId(7990);
  const items2 = [c15];
  const items3 = [projectId];
  stateFromStores2 = projectId(504).useStateFromStores(items2, () => ConjureChatStore.getMessages(projectId), items3);
  const tmp2Result = projectId(504);
  const items4 = [memo2];
  const items5 = [projectId];
  stateFromStores3 = projectId(504).useStateFromStores(
    items4,
    () => ConjurePublishStatusStore.getPublishStatus(projectId),
    items5,
  );
  const obj8 = stateFromStores3;
  const items6 = [stateFromStores2, stateFromStores3];
  memo = stateFromStores3.useMemo(
    () => conjurePublishCard.withLivePublishCard(stateFromStores2, stateFromStores3),
    items6,
  );
  const tmp2Result27 = projectId(504);
  const conjureQueuedMessages = projectId(19608).useConjureQueuedMessages(projectId);
  const tmp2Result28 = projectId(19608);
  const items7 = [c15];
  const items8 = [projectId];
  stateFromStores4 = projectId(504).useStateFromStores(items7, () => ConjureChatStore.isThinking(projectId), items8);
  const tmp2Result29 = projectId(504);
  const items9 = [c15];
  const items10 = [projectId];
  const stateFromStores5 = projectId(504).useStateFromStores(
    items9,
    () => ConjureChatStore.isCompacting(projectId),
    items10,
  );
  const tmp2Result30 = projectId(504);
  const items11 = [c15];
  const items12 = [projectId];
  const stateFromStores6 = projectId(504).useStateFromStores(
    items11,
    () => ConjureChatStore.getModelRetry(projectId),
    items12,
  );
  const tmp2Result31 = projectId(504);
  let tmp19 = num(19597)(stateFromStores6);
  const items13 = [c15];
  const items14 = [projectId];
  const stateFromStores7 = projectId(504).useStateFromStores(
    items13,
    () => ConjureChatStore.isSaving(projectId),
    items14,
  );
  const tmp2Result32 = projectId(504);
  const items15 = [c15];
  const items16 = [projectId];
  const stateFromStores8 = projectId(504).useStateFromStores(
    items15,
    () => ConjureChatStore.getThinkingActivity(projectId),
    items16,
  );
  const tmp2Result33 = projectId(504);
  const items17 = [c15];
  const items18 = [projectId];
  const stateFromStores9 = projectId(504).useStateFromStores(
    items17,
    () => ConjureChatStore.getProjectUsage(projectId),
    items18,
  );
  const tmp2Result34 = projectId(504);
  [tmp25, tmp26] = stateFromStores2(stateFromStores3.useState(null), 2);
  c7 = tmp26;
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
  const tmp24 = stateFromStores2(stateFromStores3.useState(null), 2);
  const items20 = [set];
  const items21 = [projectId];
  const stateFromStores10 = projectId(504).useStateFromStores(
    items20,
    () => ConjureConnectionStore.getConnState(projectId),
    items21,
  );
  const tmp2Result35 = projectId(504);
  const items22 = [c15];
  const items23 = [projectId];
  stateFromStores11 = projectId(504).useStateFromStores(
    items22,
    () => ConjureChatStore.hasLoadedHistory(projectId),
    items23,
  );
  const tmp2Result36 = projectId(504);
  const items24 = [c15];
  const items25 = [projectId];
  stateFromStores12 = projectId(504).useStateFromStores(
    items24,
    () => ConjureChatStore.isHistoryUnavailable(projectId),
    items25,
  );
  const tmp2Result37 = projectId(504);
  const chatEmptyStateResult = projectId(19609).chatEmptyState({
    historyLoaded: stateFromStores11,
    historyUnavailable: stateFromStores12,
    connState: stateFromStores10,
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
  set = obj8.useMemo(() => ConjureTodoState.supersededChecklists(memo), items27);
  const tmp2Result38 = projectId(19609);
  const items28 = [c14];
  const items29 = [projectId];
  stateFromStores13 = projectId(504).useStateFromStores(
    items28,
    () => {
      const settings = ConjureSettingsStore.getSettings(projectId);
      let secrets;
      if (settings != null) {
        secrets = settings.secrets;
      }
      return secrets;
    },
    items29,
  );
  const items30 = [memo, stateFromStores13];
  memo2 = obj8.useMemo(() => ConjureSecretRequestState.secretRequestStatuses(memo, stateFromStores13), items30);
  const tmp2Result39 = projectId(504);
  const conjureSetupAskBar = projectId(19614).useConjureSetupAskBar(projectId, memo);
  const tmp2Result40 = projectId(19614);
  [c14, c15] = stateFromStores2(
    obj8.useState(() => new Map()),
    2,
  );
  onToggleChecklist = obj8.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined2((get) => projectId(19618).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items31 = [memo];
  closure_17 = obj8.useMemo(() => conjurePendingPlan.planVersions(memo), items31);
  const tmp23Result = stateFromStores2(
    obj8.useState(() => new Map()),
    2,
  );
  [c18, c19] = stateFromStores2(
    obj8.useState(() => new Map()),
    2,
  );
  onTogglePlan = obj8.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined3((get) => projectId(19618).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items32 = [memo];
  closure_21 = obj8.useMemo(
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
  closure_22 = obj8.useCallback((implementation_prompt) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items33);
  const tmp23Result13 = stateFromStores2(
    obj8.useState(() => new Map()),
    2,
  );
  [tmp44, tmp45] = stateFromStores2(num(19622)(projectId), 2);
  const tmp46 = num(19624)(projectId);
  const tmp23Result14 = stateFromStores2(num(19622)(projectId), 2);
  const visibleConjurePublishEval = projectId(11074).useVisibleConjurePublishEval(
    projectId,
    !hidden,
    stateFromStores4,
    tmp44,
  );
  const items34 = [projectId];
  const items35 = [projectId];
  const callback1 = obj8.useCallback(() => {
    const intl = util.intl;
    refs(projectId, intl.string(_modDef4499["t5CN3+"]));
  }, items34);
  closure_23 = obj8.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt, {
      clarificationAnswers,
      attachments,
    });
  }, items35);
  const tmp23Result15 = stateFromStores2(obj8.useState(null), 2);
  first = tmp23Result15[0];
  onDismissClarification = tmp23Result15[1];
  const tmp23Result16 = stateFromStores2(obj8.useState(null), 2);
  first1 = tmp23Result16[0];
  onDismissAppBuildRequest = tmp23Result16[1];
  const tmp53 = num(19625)(projectId);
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
  if ("open" !== stateFromStores10) {
    tmp59 = "connecting" === stateFromStores10;
  }
  canSend = tmp59;
  const items37 = [memo];
  memo3 = obj8.useMemo(() => conjurePendingPlan.pendingPlanRenderId(memo), items37);
  ref = obj8.useRef(true);
  const effect = obj8.useEffect(() => {
    closure_32.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  obj8.useRef(null);
  const items38 = [projectId];
  const effect1 = obj8.useEffect(() => {
    closure_33.current = null;
  }, items38);
  const items39 = [tmp59, memo3];
  const effect2 = obj8.useEffect(() => {
    let tmp = closure_30;
    if (closure_30) {
      tmp = null != memo3;
    }
    if (!tmp) {
      closure_33.current = null;
    }
  }, items39);
  obj8.useRef({ canSend: tmp59, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items40 = [tmp59, memo3, render_id, projectId];
  const layoutEffect = obj8.useLayoutEffect(() => {
    closure_34.current = { canSend, pendingPlanId: memo3, lastMessageKey: render_id, projectId };
  }, items40);
  const items41 = [projectId];
  closure_35 = obj8.useCallback(() => {
    const current = ref3.current;
    let tmp = ref.current && current.canSend;
    if (tmp) {
      tmp = current.projectId === projectId;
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
        conjureAttachmentDrafts.sendConjureCardReply(projectId, intl.string(_modDef4499.EMgIuY));
      }
      tmp7 = key === current.pendingPlanId && ref2.current.lastMessageKey === current.lastMessageKey;
    }
  }, items41);
  const tmp2Result41 = projectId(11074);
  [tmp66, c36] = stateFromStores2(obj8.useState(null), 2);
  let projectId1;
  if (tmp66 != null) {
    projectId1 = tmp66.projectId;
  }
  target = null;
  if (projectId1 === projectId) {
    target = tmp66.target;
  }
  const tmp23Result18 = stateFromStores2(obj8.useState(null), 2);
  closure_38 = tmp23Result18[1];
  const items42 = [projectId];
  closure_39 = obj8.useCallback((target) => {
    _undefined4({ projectId, target });
    closure_38((arg0) => {
      num = arg0;
      if (arg0 == null) {
        num = 0;
      }
      return num + 1;
    });
  }, items42);
  const callback3 = obj8.useCallback(() => _undefined4(null), []);
  const tmp23Result17 = stateFromStores2(obj8.useState(null), 2);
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
  let tmp76 = null != memo6;
  if (tmp76) {
    tmp76 = memo6.steps.length > 0 || memo6.tasks.length > 0;
    const tmp77 = memo6.steps.length > 0 || memo6.tasks.length > 0;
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
  [obj24, c44] = stateFromStores2(obj8.useState(null), 2);
  const tmp23Result19 = stateFromStores2(obj8.useState(null), 2);
  [tmp81, c45] = stateFromStores2(obj8.useState(64), 2);
  const tmp23Result21 = stateFromStores2(obj8.useState(false), 2);
  first2 = tmp23Result21[0];
  closure_47 = tmp23Result21[1];
  const callback4 = obj8.useCallback((nativeEvent) => {
    closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    _undefined6((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_47(true);
  }, []);
  const tmp23Result20 = stateFromStores2(obj8.useState(64), 2);
  bound = tmp81;
  if (!tmp2Result42.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp81, 52);
  }
  ref = obj8.useRef(null);
  closure_50 = obj8.useRef(null);
  obj8.useRef(false);
  obj8.useRef(true);
  obj8.useRef(0);
  obj8.useRef(0);
  tmp2Result42 = projectId(1383);
  [tmp88, c55] = stateFromStores2(obj8.useState(false), 2);
  obj8.useRef(false);
  callback5 = obj8.useCallback(() => {
    closure_56.current = true;
    _undefined7(true);
  }, []);
  closure_58 = obj8.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  obj8.useRef({ rowCount: 0, historySettled: false });
  callback6 = obj8.useCallback((arg0) => {
    let tmp = arg0;
    const current = closure_58.current;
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
    const merged = Object.assign(ref9.current);
    obj3.measuredRowCount = current.measuredRowCount;
    obj3.metrics = tmp;
    return conjureTranscriptScroll.decideConjureTranscriptReveal(obj3);
  }, []);
  const items47 = [callback6, callback5];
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
                current = "reveal" !== closure_1_60();
              }
              if (!current) {
                closure_1_57();
              }
            });
          });
        }
      } else {
        callback5();
      }
    }
  }, items47);
  let tmp92 = stateFromStores11;
  if (!stateFromStores11) {
    tmp92 = stateFromStores12;
  }
  stateFromStores12 = tmp92;
  const items48 = [memo.length, tmp92, callback7];
  const layoutEffect1 = obj8.useLayoutEffect(() => {
    closure_59.current = { rowCount: memo.length, historySettled: stateFromStores12 };
    closure_0 = requestAnimationFrame(callback7);
    return () => cancelAnimationFrame(closure_0);
  }, items48);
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
    closure_53.current = timestamp + 500;
    closure_54.current = timestamp + 2000;
  }, []);
  const items49 = [projectId, callback9];
  const effect3 = obj8.useEffect(() => {
    closure_52.current = true;
    callback9();
  }, items49);
  const items50 = [stateFromStores11, callback9];
  const effect4 = obj8.useEffect(() => {
    if (stateFromStores11) {
      callback9();
    }
  }, items50);
  obj8.useRef(null);
  const items51 = [callback7];
  const callback10 = obj8.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref10.current = height;
    if (obj.keepsBottomOnShrink(ref10.current, height, closure_50.current)) {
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
    closure_58.current.viewportHeight = height;
    callback7();
  }, items51);
  closure_66 = obj8.useRef(null);
  const tmp23Result22 = stateFromStores2(obj8.useState(false), 2);
  [tmp100, tmp101] = stateFromStores2(obj8.useState(null), 2);
  c67 = tmp101;
  if (tmp102) {
    tmp101(null);
  }
  obj8.useRef(null);
  obj8.useRef(false);
  callback11 = obj8.useCallback((current) => {
    closure_68.current = current;
    closure_69.current = false;
    _undefined8(current);
  }, []);
  let projectId2;
  if (tmp100 != null) {
    projectId2 = tmp100.projectId;
  }
  let tmp106 = projectId2 === projectId;
  if (tmp106) {
    const atResult = stateFromStores2.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp106 = tmp100.planId === render_id1;
  }
  const items52 = [projectId, stateFromStores2, memo, callback11];
  const effect5 = obj8.useEffect(() => {
    const takeArrivedPlanResult = projectId(19619).takeArrivedPlan(closure_66, projectId, stateFromStores2);
    projectId = takeArrivedPlanResult;
    let current = closure_50.current;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        if (findIndexResult >= 0) {
          closure_52.current = false;
          closure_51.current = false;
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
        tmp(19629);
      }
    }
    let obj = projectId(19619);
    tmp = projectId;
    tmp3 = projectId;
  }, items52);
  obj8.useRef(false);
  const items53 = [first2, callback5];
  const effect6 = obj8.useEffect(() => {
    if (first2) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback5, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items53);
  const items54 = [projectId];
  const callback12 = obj8.useCallback(() => {
    React6(projectId);
  }, items54);
  const callback13 = obj8.useCallback(() => {
    closure_52.current = false;
    closure_69.current = true;
    if (obj.getKeyboardIsOpen()) {
      ChatInputUtils.dismissKeyboard();
      const tmpResult = ChatInputUtils;
    }
    obj = useKeyboardIsOpen;
  }, []);
  tmp102 = null != tmp100 && tmp100.projectId !== projectId;
  const tmp23Result23 = stateFromStores2(obj8.useState(null), 2);
  [tmp114, c72] = stateFromStores2(obj8.useState(false), 2);
  obj8.useRef(null);
  obj8.useRef(0);
  callback14 = obj8.useCallback(() => {
    const current = ref14.current;
    const current2 = closure_50.current;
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
      tmp5 = tmp.y >= current2.offsetY + current2.viewportHeight - ref15.current;
    }
    _undefined(tmp5);
  }, []);
  const items55 = [callback6, callback5, callback8, callback11, callback14];
  const items56 = [callback7, callback8, callback9, callback14];
  const callback15 = obj8.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_50.current = {
      offsetY: nativeEvent.contentOffset.y,
      viewportHeight: nativeEvent.layoutMeasurement.height,
      contentHeight: nativeEvent.contentSize.height,
    };
    if (!ref8.current) {
      const tmp3 = callback6(closure_50.current);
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
    let current2 = null != ref11.current;
    if (current2) {
      current2 = ref12.current;
    }
    if (current2) {
      current2 = conjureTranscriptScroll.isNearBottom(closure_50.current);
    }
    if (current2) {
      callback11(null);
    }
    callback14();
  }, items55);
  const callback16 = obj8.useCallback((arg0, contentHeight) => {
    closure_58.current.contentHeight = contentHeight;
    closure_58.current.measuredRowCount = ref9.current.rowCount;
    callback7();
    if (!ref13.current) {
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
    const current2 = closure_50.current;
    if (null != current2) {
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
      if (ref4.current) {
        tmp13.current = false;
        const current3 = ref.current;
        if (current3 != null) {
          current3.scrollToEnd({ animated: true });
        }
      }
      callback14();
      isNearBottomResult = conjureTranscriptScroll.isNearBottom(current2);
    }
  }, items56);
  const items57 = [callback14];
  const memo8 = obj8.useMemo(() => ({ itemVisiblePercentThreshold: projectId(19630).MIN_VISIBLE_PERCENT }), []);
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
  }, items57);
  if (stateFromStores7) {
    const intl3 = tmp2(1114).intl;
    memo7 = intl3.string(tmp5(4499).mKK6wB);
  } else if (null != stateFromStores6) {
    memo7 = tmp2(19599).thinkingLabelText(tmp5(4499).rOmyii, stateFromStores6, tmp19);
    const tmp2Result43 = tmp2(19599);
  } else if (stateFromStores5) {
    const intl2 = tmp2(1114).intl;
    memo7 = intl2.string(tmp5(4499).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1114).intl;
    memo7 = intl.string(tmp5(4499).L9EDub);
  }
  const items58 = [memo, memo5];
  let tmp121;
  const memo9 = obj8.useMemo(() => {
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
  }, items58);
  if (null != memo5) {
    tmp121 = memo[memo5];
  }
  let checklistLiveResult = null == tmp121;
  if (!checklistLiveResult) {
    checklistLiveResult = tmp2(19612).checklistLive(tmp121);
    const tmp2Result44 = tmp2(19612);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp121) {
    conjureTurnStartedAtResult = tmp2(15026).conjureTurnStartedAt(tmp121);
    const tmp2Result45 = tmp2(15026);
  }
  const items59 = [memo6];
  let tmp125;
  const memo10 = obj8.useMemo(() => {
    if (null != memo6) {
      let runningTodoAgentsResult = ConjureTodoAgents.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items59);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp126.render_id;
    }
    tmp125 = render_id2;
  }
  let tmp128 = null != tmp125;
  if (tmp128) {
    tmp128 = (null != obj24 && !obj24.has(tmp125)) || tmp114;
    const tmp129 = (null != obj24 && !obj24.has(tmp125)) || tmp114;
  }
  let tmp130 = null;
  if (stateFromStores4) {
    tmp130 = null;
    if (tmp76) {
      tmp130 = null;
      if (tmp128) {
        tmp130 = memo7;
      }
    }
  }
  const items60 = [bound, memo5, callback14];
  const effect7 = obj8.useEffect(() => {
    closure_73.current = memo5;
    closure_74.current = bound;
    closure_0 = requestAnimationFrame(callback14);
    return () => cancelAnimationFrame(closure_0);
  }, items60);
  const items61 = [memo];
  closure_76 = obj8.useMemo(() => {
    const map = new Map();
    const iter = memo[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if (null != nextResult.in_reply_to) {
        value = repliedMessagesByIdResult.get(tmp3.in_reply_to);
        if (null != value) {
          let result = map.set(tmp3.render_id, tmp6);
        }
      }
      continue;
    }
    return map;
  }, items61);
  const items62 = [memo];
  callback18 = obj8.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => {
      let tmp2 = id.id === closure_0;
      if (!tmp2) {
        tmp2 = projectId(19632).conjureMessageReplyId(id) === tmp;
        const obj = projectId(19632);
      }
      return tmp2;
    });
    if (findIndexResult >= 0) {
      closure_52.current = false;
      const current = ref.current;
      if (current != null) {
        let obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items62);
  const items63 = [target, callback18];
  const items64 = [bound, memo5];
  const callback19 = obj8.useCallback(() => {
    if (null != target) {
      callback18(tmp.id);
    }
  }, items63);
  const callback20 = obj8.useCallback(() => {
    if (null != memo5) {
      closure_52.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items64);
  const callback21 = obj8.useCallback(() => {
    const current = closure_50.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      isNearBottomResult = conjureTranscriptScroll.isNearBottom(current);
    }
    if (isNearBottomResult) {
      closure_51.current = true;
    }
  }, []);
  obj8.useRef(false);
  obj8.useRef(false);
  closure_80 = obj8.useCallback((arg0) => {
    let tmp2 = arg0;
    if (arg0) {
      tmp2 = !ref17.current;
    }
    closure_78.current = tmp2;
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
  const items65 = [num];
  const effect8 = obj8.useEffect(() => {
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
  }, items65);
  obj8.useRef(false);
  const callback22 = obj8.useCallback(() => {
    closure_81.current = true;
  }, []);
  const callback23 = obj8.useCallback(() => {
    closure_81.current = false;
  }, []);
  const items66 = [projectId];
  const callback24 = obj8.useCallback(() => {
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
  const callback25 = obj8.useCallback((arg0, arg1, inReplyTo) => {
    closure_51.current = true;
    let tmp3;
    if (null != inReplyTo) {
      const obj = { inReplyTo };
      tmp3 = obj;
    }
    refs(projectId, arg0, arg1, tmp3);
  }, items66);
  const items67 = [projectId];
  const items68 = [projectId];
  const callback26 = obj8.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(projectId);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items67);
  let connectionLabelResult = null;
  const callback27 = obj8.useCallback(() => {
    React5(projectId);
  }, items68);
  if ("open" !== stateFromStores10) {
    connectionLabelResult = tmp2(19599).connectionLabel(stateFromStores10);
    const tmp2Result46 = tmp2(19599);
  }
  const tmp23Result24 = stateFromStores2(obj8.useState(false), 2);
  const obj5 = { style: tmp.container, children: null };
  const conjureControlActive = projectId(15538).useConjureControlActive(projectId);
  const items69 = [
    onToggleChecklist(num(16204), {
      thinking: stateFromStores4,
      bandHeight: 500,
      backgroundColor: stateFromStores1,
      bleedBottom: num(1637)().bottom,
    }),
    ,
    ,
  ];
  let tmp145Result = null;
  if (null != tmp7) {
    const obj6 = { style: tmp.workNoticeBar, accessibilityLiveRegion: "polite", children: null };
    const obj7 = { style: tmp.workNoticeIcon, children: null };
    const obj9 = { size: "xs", color: tmp5(575).colors.ICON_FEEDBACK_INFO };
    obj7.children = tmp147(tmp2(6138).CircleInformationIcon, obj9);
    const items70 = [tmp147(tmp146, obj7), ,];
    const obj10 = {
      variant: "body-sm/normal",
      color: "text-strong",
      style: tmp.workNoticeText,
      children: tmp7.message,
    };
    items70[1] = tmp147(tmp2(5925).Text, obj10);
    const obj11 = {
      variant: "icon-only",
      size: "sm",
      icon: tmp147(tmp2(7106).XSmallIcon, { size: "sm" }),
      accessibilityLabel: null,
      onPress: null,
    };
    const intl4 = tmp2(1114).intl;
    obj11.accessibilityLabel = intl4.string(tmp2(1114).t.WAI6xu);
    obj11.onPress = tmp7.onDismiss;
    items70[2] = tmp147(tmp2(8273).IconButton, obj11);
    obj6.children = items70;
    tmp145Result = tmp145(tmp146, obj6);
  }
  items69[1] = tmp145Result;
  const obj12 = { style: tmp.transcriptArea, onTouchEnd: callback24, onTouchCancel: callback23, children: null };
  const obj13 = { value: callback22, children: null };
  if (first2) {
    const obj14 = { clearance: tmp81, children: null };
    const obj15 = {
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
    const tmp150 = first;
    const tmp2Result48 = tmp2(1383);
    obj15.removeClippedSubviews = tmp2(1383).isIOS() && undefined;
    obj15.viewabilityConfig = memo8;
    obj15.onViewableItemsChanged = callback17;
    obj15.onScroll = callback15;
    obj15.onLayout = callback10;
    obj15.onScrollBeginDrag = callback13;
    obj15.onContentSizeChange = callback16;
    obj15.onStartReached = callback12;
    const tmp151 = tmp2(1383).isIOS() && undefined;
    let tmp152;
    if (tmp2Result49.isIOS()) {
      const obj16 = { top: num };
      tmp152 = obj16;
    }
    obj15.contentInset = tmp152;
    tmp2Result49 = tmp2(1383);
    let tmp147Result = null;
    if (!tmp2Result50.isIOS()) {
      tmp147Result = null;
      if (num > 0) {
        const obj17 = { style: null };
        const obj18 = { height: num };
        obj17.style = obj18;
        tmp147Result = tmp147(tmp146, obj17);
      }
    }
    obj15.ListHeaderComponent = tmp147Result;
    const items71 = [tmp.transcript, ,];
    tmp2Result50 = tmp2(1383);
    const isIOSResult = tmp2(1383).isIOS();
    let tmp155 = !isIOSResult;
    if (!isIOSResult) {
      const obj19 = { marginBottom: tmp81 - bound };
      tmp155 = obj19;
    }
    items71[1] = tmp155;
    let transcriptHidden = !tmp88;
    if (!tmp88) {
      transcriptHidden = tmp.transcriptHidden;
    }
    items71[2] = transcriptHidden;
    obj15.style = items71;
    const items72 = [tmp.transcriptContent];
    const obj20 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    items72[1] = obj20;
    obj15.contentContainerStyle = items72;
    obj15.data = memo;
    obj15.extraData = memo4;
    let AUTOSCROLL_THRESHOLD;
    if (!tmp106) {
      AUTOSCROLL_THRESHOLD = tmp2(19629).AUTOSCROLL_THRESHOLD;
    }
    const obj21 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    obj15.maintainVisibleContentPosition = obj21;
    obj15.keyExtractor = function keyExtractor(render_id) {
      return render_id.render_id;
    };
    const obj22 = { projectId, messages: memo, draftHasText: tmp44, onAskForIdeas: null, onShow: null };
    let tmp159;
    const tmp157 = c18;
    const tmp2Result51 = tmp2(1383);
    if (tmp59) {
      tmp159 = callback1;
    }
    const obj23 = { children: null };
    obj22.onAskForIdeas = tmp159;
    obj22.onShow = callback21;
    const items73 = [tmp147(tmp5(19634), obj22, projectId)];
    const obj25 = { projectId };
    items73[1] = tmp147(tmp2(11157).ConjureHostApprovalCards, obj25);
    obj23.children = items73;
    obj15.ListFooterComponent = tmp145(tmp157, obj23);
    if ("loading" === chatEmptyStateResult) {
      obj15.ListEmptyComponent = null;
      obj15.renderItem = function renderItem(arg0) {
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
          replied: null,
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
        let flag = closure_21[index];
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
        obj.checklistExpanded = conjureCardOverrides.conjureCardExpanded(c14, item.render_id, set.has(item.render_id));
        obj.onToggleChecklist = onToggleChecklist;
        value = closure_17.get(item.render_id);
        let version;
        if (value != null) {
          version = value.version;
        }
        obj.planVersion = version;
        const value3 = closure_17.get(item.render_id);
        let superseded;
        if (value3 != null) {
          superseded = value3.superseded;
        }
        obj.planSuperseded = true === superseded;
        const value4 = closure_17.get(item.render_id);
        let superseded1;
        if (value4 != null) {
          superseded1 = value4.superseded;
        }
        obj.planExpanded = conjureCardOverrides.conjureCardExpanded(c18, item.render_id, true === superseded1);
        obj.onTogglePlan = onTogglePlan;
        obj.replied = closure_76.get(item.render_id);
        obj.onJumpToReplied = callback18;
        let tmp13;
        if (canSend) {
          tmp13 = closure_39;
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
            tmp17 = closure_35;
          }
        }
        obj.onApprovePlan = tmp17;
        let tmp19;
        if (canSend) {
          tmp19 = closure_22;
        }
        obj.onPickIdea = tmp19;
        let tmp20;
        if (canSend) {
          tmp20 = closure_23;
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
          tmp25 = closure_80;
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
        return closure_2_16(tmp3, obj);
      };
      obj14.children = tmp147(tmp2(7792).FlashList, obj15);
      let tmp147Result12 = tmp147(tmp150, obj14);
    } else {
      const obj26 = { style: tmp.placeholder, children: null };
      const intl5 = tmp2(1114).intl;
      if ("unavailable" === chatEmptyStateResult) {
        let AyiQEp = tmp5(4499).Td4Sf4;
      } else {
        AyiQEp = tmp5(4499).AyiQEp;
      }
      const obj27 = { variant: "body-sm/normal", color: "text-muted", children: intl5.string(AyiQEp) };
      obj26.children = tmp147(tmp2(5925).Text, obj27);
      tmp147(tmp146, obj26);
    }
    const tmp5Result = tmp5(19634);
  } else {
    const obj28 = { style: tmp.transcript };
    tmp147Result12 = tmp147(tmp146, obj28);
  }
  const items74 = [tmp147Result12, ,];
  let tmp147Result14 = null;
  if (tmp31) {
    const obj29 = { projectId };
    tmp147Result14 = tmp147(tmp5(19801), obj29);
  }
  items74[1] = tmp147Result14;
  let tmp147Result15 = null;
  if (null != tmp130) {
    const obj30 = {
      line: tmp130,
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
        retrySpokenLineResult = tmp2(19599).retrySpokenLine(stateFromStores6);
        const tmp2Result52 = tmp2(19599);
      }
    }
    obj30.spokenLine = retrySpokenLineResult;
    obj30.onJumpToActivity = callback20;
    obj30.bottom = tmp5(575).space.PX_12 + tmp81;
    obj30.todos = memo9;
    obj30.todosLive = checklistLiveResult;
    obj30.agents = memo10;
    tmp147Result15 = tmp147(tmp5(19803), obj30);
    const tmp5Result5 = tmp5(19803);
  }
  items74[2] = tmp147Result15;
  obj13.children = items74;
  obj12.children = closure_17(projectId(11158).ConjureCardTouchContext.Provider, obj13);
  items69[2] = onToggleChecklist(memo, obj12);
  const obj31 = { style: tmp.bottomStack, onLayout: callback4, children: null };
  const obj32 = {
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
  };
  let tmp167 = "loading" === chatEmptyStateResult;
  const tmp2Result47 = projectId(15538);
  if (tmp167) {
    tmp167 = 0 === memo.length;
  }
  obj32.recalling = tmp167;
  obj32.activity = stateFromStores8;
  obj32.projectUsage = stateFromStores9;
  obj32.connLabel = connectionLabelResult;
  obj32.controlling = conjureControlActive;
  obj32.connFailed = "failed" === stateFromStores10;
  obj32.thinkingOpen = tmp31;
  obj32.onToggleThinking = callback;
  const items75 = [onToggleChecklist(num(19804), obj32), ,];
  if (null == visibleConjurePublishEval) {
    if (null == tmp9) {
      if (null == tmp6) {
        if (null == tmp8) {
          if (!tmp54) {
            const obj33 = { style: tmp.notices, children: null };
            let tmp147Result16 = null;
            if (null != visibleConjurePublishEval) {
              const obj34 = { style: tmp.notice, children: null };
              const obj35 = { pending: visibleConjurePublishEval };
              obj34.children = tmp147(tmp5(19808), obj35, visibleConjurePublishEval.publishTurnId);
              tmp147Result16 = tmp147(tmp146, obj34);
            }
            const items76 = [tmp147Result16, , , , , , ,];
            let tmp147Result17 = null;
            if (null != tmp9) {
              const obj36 = { style: tmp.notice, children: null };
              const obj37 = { type: "critical", role: "alert", message: tmp9.message, action: null };
              const obj38 = { text: tmp9.retry.text, onPress: tmp9.retry.onClick };
              obj37.action = obj38;
              obj36.children = tmp147(tmp2(8270).InlineNotice, obj37);
              tmp147Result17 = tmp147(tmp146, obj36);
            }
            items76[1] = tmp147Result17;
            let tmp147Result18 = null;
            if (null != tmp6) {
              const obj39 = { style: tmp.notice, children: null };
              ({ message: obj68.message, onDismiss: obj68.onDismiss } = tmp6);
              obj39.children = tmp147(tmp2(8270).InlineNotice, {
                type: "warning",
                role: "status",
                message: null,
                onDismiss: null,
              });
              tmp147Result18 = tmp147(tmp146, obj39);
              const obj40 = { type: "warning", role: "status", message: null, onDismiss: null };
            }
            items76[2] = tmp147Result18;
            let tmp147Result19 = null;
            if (null != tmp8) {
              const obj41 = { style: tmp.notice, children: null };
              let str3 = "warning";
              if (tmp8.blocked) {
                str3 = "critical";
              }
              const obj42 = { type: str3, role: null, message: null };
              let str4 = "status";
              if (tmp8.blocked) {
                str4 = "alert";
              }
              obj42.role = str4;
              obj42.message = tmp8.message;
              obj41.children = tmp147(tmp2(8270).InlineNotice, obj42);
              tmp147Result19 = tmp147(tmp146, obj41);
            }
            items76[3] = tmp147Result19;
            let tmp147Result20 = null;
            if (null != tmp53.request) {
              const obj43 = { style: tmp.notice, children: null };
              const obj44 = {
                projectId,
                request: tmp53.request,
                canSend: tmp59,
                onDismiss: tmp53.close,
                onSent: callback2,
              };
              obj43.children = tmp147(tmp5(19786), obj44, tmp53.request.id);
              tmp147Result20 = tmp147(tmp146, obj43);
            }
            items76[4] = tmp147Result20;
            const obj45 = { projectId };
            items76[5] = tmp147(tmp5(19810), obj45);
            let tmp147Result21 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj46 = { style: tmp.notice, children: null };
              const obj47 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj75.ask, dismiss: obj75.onDismiss } = conjureSetupAskBar);
              obj46.children = tmp147(tmp5(19811), obj47);
              tmp147Result21 = tmp147(tmp146, obj46);
            }
            items76[6] = tmp147Result21;
            let tmp147Result22 = null;
            if (tmp54) {
              const obj48 = { style: tmp.notice, children: null };
              const obj49 = { bar: tmp46, canSend: null, onSendPrompt: null };
              let tmp176 = tmp59;
              if (tmp59) {
                tmp176 = !stateFromStores4;
              }
              obj49.canSend = tmp176;
              obj49.onSendPrompt = callback25;
              obj48.children = tmp147(tmp5(19812), obj49);
              tmp147Result22 = tmp147(tmp146, obj48);
              const tmp5Result7 = tmp5(19812);
            }
            items76[7] = tmp147Result22;
            obj33.children = items76;
            items75[1] = tmp145(tmp146, obj33);
            const obj50 = {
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
              ref: null,
              onSendToOtherProjects: null,
            };
            let blocked;
            if (tmp8 != null) {
              blocked = tmp8.blocked;
            }
            obj50.aiPaused = true === blocked;
            obj50.running = stateFromStores4;
            obj50.onSend = callback25;
            obj50.replyingTo = target;
            obj50.onCancelReply = callback3;
            obj50.onJumpToReplying = callback19;
            obj50.queued = conjureQueuedMessages;
            obj50.confirmBeforeSend = callback26;
            let tmp179;
            if (stateFromStores4) {
              tmp179 = callback27;
            }
            obj50.onInterrupt = tmp179;
            obj50.onDraftHasTextChange = tmp45;
            obj50.focusRequest = tmp23Result18[0];
            obj50.hidden = hidden;
            obj50.ref = projectId.composerRef;
            let open;
            if (null == tmp53.request) {
              open = tmp53.open;
            }
            obj50.onSendToOtherProjects = open;
            items75[2] = tmp147(tmp5(19813), obj50);
            obj31.children = items75;
            items69[3] = tmp145(tmp146, obj31);
            obj5.children = items69;
            return tmp145(tmp146, obj5);
          }
        }
      }
    }
  }
  const tmp5Result6 = num(19804);
}
