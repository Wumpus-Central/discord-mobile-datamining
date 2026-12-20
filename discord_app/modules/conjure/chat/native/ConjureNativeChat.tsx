// discord_app/modules/conjure/chat/native/ConjureNativeChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05854_LinearGradient.js";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import _modDef6992 from "../../../../../_runtime/metro/06992__.js";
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
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjureManagedCopyStore from "../../managed_copy/ConjureManagedCopyStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";
import ConjureSettingsStore from "../../settings/ConjureSettingsStore.tsx";
import ConjureChatStore from "../ConjureChatStore.tsx";

require = fn;
function TranscriptFade(children) {
  children = children.children;
  const tmp = closure_22();
  let tmp3 = children;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: null, children: null };
    const obj3 = { style: tmp.transcript, children: null };
    const obj4 = { style: tmp.maskSolid };
    items = [colors(View, obj4), ,];
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = colors(LinearGradientDefault, obj5);
    const obj6 = { style: null };
    const obj7 = { height: null };
    const _Math = Math;
    obj7.height = Math.max(0, children.clearance - 52);
    obj6.style = obj7;
    items[2] = colors(View, obj6);
    obj3.children = items;
    obj2.maskElement = closure_1_17(View, obj3);
    obj2.children = children;
    tmp3 = colors(_modDef6992, obj2);
  }
  return tmp3;
}
const View = fn(17).View;
let ConjureConnectionStore = fn(7936);
({
  interruptTurn: metroImportDefault,
  loadOlderHistory: closure_8,
  sendUserMessage: closure_9,
} = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const jsxProd = fn(21);
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = jsxProd);
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = [BLACK, ,];
let obj = _modDef671(BLACK);
items[1] = _modDef671(BLACK).alpha(0.2).css();
items[2] = "transparent";
const locations = [0, 0.4, 1];
const start = { x: 0, y: 0 };
const end = { x: 0, y: 1 };
const createStyles = fn(5299);
let obj2 = {
  container: { flex: 1 },
  transcript: { flex: 1 },
  maskSolid: { flex: 1, backgroundColor: BLACK },
  maskFade: { height: 52 },
  transcriptArea: { flex: 1, position: "relative" },
  transcriptContent: null,
  transcriptHidden: null,
  bottomStack: null,
  notices: null,
  notice: null,
  placeholder: null,
};
const alphaResult = _modDef671(BLACK).alpha(0.2);
obj2.transcriptContent = { paddingTop: nativeDefault.space.PX_8 };
obj2.transcriptHidden = { opacity: 0 };
obj2.bottomStack = { position: "absolute", left: 0, right: 0, bottom: 0 };
let obj4 = { paddingTop: nativeDefault.space.PX_8 };
obj2.notices = { paddingTop: nativeDefault.space.PX_8 };
let obj5 = { paddingTop: nativeDefault.space.PX_8 };
obj2.notice = {
  paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING,
  paddingBottom: nativeDefault.space.PX_8,
};
let obj6 = {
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
let closure_22 = createStyles.createStyles(obj2);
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
  let stateFromStores1;
  let stateFromStores2;
  let memo;
  let stateFromStores3;
  c7 = undefined;
  let stateFromStores10;
  let render_id;
  let memo1;
  let stateFromStores12;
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
  let stateFromStores11;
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
  let tmp = closure_22();
  items = [stateFromStores3];
  let stateFromStores = projectId(504).useStateFromStores(items, () => "active" === stateFromStores3.getState(), []);
  const tmp6 = num(19480)(projectId);
  let tmp7 = num(19481)(projectId);
  let tmp8 = num(19482)(projectId);
  let obj = projectId(504);
  const conjureRemixStartedAt = projectId(19482).useConjureRemixStartedAt(projectId);
  let obj2 = projectId(19482);
  if (stateFromStores) {
    stateFromStores = !hidden;
  }
  const ackConjureProjectWhileViewing = projectId(7890).useAckConjureProjectWhileViewing(projectId, stateFromStores);
  let obj3 = projectId(7890);
  const items1 = [c14];
  const items2 = [projectId];
  stateFromStores1 = projectId(504).useStateFromStores(items1, () => ConjureChatStore.getMessages(projectId), items2);
  const tmp2Result = projectId(504);
  const items3 = [stateFromStores12];
  const items4 = [projectId];
  stateFromStores2 = projectId(504).useStateFromStores(
    items3,
    () => ConjurePublishStatusStore.getPublishStatus(projectId),
    items4,
  );
  const obj7 = stateFromStores2;
  const items5 = [stateFromStores1, stateFromStores2];
  memo = stateFromStores2.useMemo(
    () => conjurePublishCard.withLivePublishCard(stateFromStores1, stateFromStores2),
    items5,
  );
  const tmp2Result27 = projectId(504);
  const conjureQueuedMessages = projectId(19484).useConjureQueuedMessages(projectId);
  const tmp2Result28 = projectId(19484);
  const items6 = [c14];
  const items7 = [projectId];
  stateFromStores3 = projectId(504).useStateFromStores(items6, () => ConjureChatStore.isThinking(projectId), items7);
  const tmp2Result29 = projectId(504);
  const items8 = [c14];
  const items9 = [projectId];
  const stateFromStores4 = projectId(504).useStateFromStores(
    items8,
    () => ConjureChatStore.isCompacting(projectId),
    items9,
  );
  const tmp2Result30 = projectId(504);
  const items10 = [c14];
  const items11 = [projectId];
  const stateFromStores5 = projectId(504).useStateFromStores(
    items10,
    () => ConjureChatStore.getModelRetry(projectId),
    items11,
  );
  const tmp2Result31 = projectId(504);
  let tmp17 = num(19474)(stateFromStores5);
  const items12 = [c14];
  const items13 = [projectId];
  const stateFromStores6 = projectId(504).useStateFromStores(
    items12,
    () => ConjureChatStore.isSaving(projectId),
    items13,
  );
  const tmp2Result32 = projectId(504);
  const items14 = [c14];
  const items15 = [projectId];
  const stateFromStores7 = projectId(504).useStateFromStores(
    items14,
    () => ConjureChatStore.getThinkingActivity(projectId),
    items15,
  );
  const tmp2Result33 = projectId(504);
  const items16 = [c14];
  const items17 = [projectId];
  const stateFromStores8 = projectId(504).useStateFromStores(
    items16,
    () => ConjureChatStore.getProjectUsage(projectId),
    items17,
  );
  const tmp2Result34 = projectId(504);
  [tmp23, tmp24] = stateFromStores1(stateFromStores2.useState(null), 2);
  c7 = tmp24;
  let tmp25 = null == tmp23;
  if (!tmp25) {
    let tmp26 = stateFromStores3;
    if (stateFromStores3) {
      tmp26 = tmp23 === projectId;
    }
    tmp25 = tmp26;
  }
  if (!tmp25) {
    tmp24(null);
  }
  const items18 = [projectId];
  let tmp29 = stateFromStores3;
  const callback = obj7.useCallback(
    () =>
      _undefined((arg0) => {
        let tmp = null;
        if (arg0 !== projectId) {
          tmp = projectId;
        }
        return tmp;
      }),
    items18,
  );
  if (stateFromStores3) {
    tmp29 = tmp23 === projectId;
  }
  const tmp22 = stateFromStores1(stateFromStores2.useState(null), 2);
  const items19 = [memo1];
  const items20 = [projectId];
  const stateFromStores9 = projectId(504).useStateFromStores(
    items19,
    () => ConjureConnectionStore.getConnState(projectId),
    items20,
  );
  const tmp2Result35 = projectId(504);
  const items21 = [c14];
  const items22 = [projectId];
  stateFromStores10 = projectId(504).useStateFromStores(
    items21,
    () => ConjureChatStore.hasLoadedHistory(projectId),
    items22,
  );
  const tmp2Result36 = projectId(504);
  const items23 = [c14];
  const items24 = [projectId];
  stateFromStores11 = projectId(504).useStateFromStores(
    items23,
    () => ConjureChatStore.isHistoryUnavailable(projectId),
    items24,
  );
  const tmp2Result37 = projectId(504);
  const chatEmptyStateResult = projectId(19485).chatEmptyState({
    historyLoaded: stateFromStores10,
    historyUnavailable: stateFromStores11,
    connState: stateFromStores9,
  });
  render_id = null;
  if (memo.length > 0) {
    render_id = memo[memo.length - 1].render_id;
  }
  const items25 = [memo];
  memo1 = obj7.useMemo(() => {
    const liveClarificationResult = ConjureClarification.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items25);
  const items26 = [memo];
  obj7.useMemo(() => ConjureTodoState.supersededChecklists(memo), items26);
  const tmp2Result38 = projectId(19485);
  const items27 = [memo2];
  const items28 = [projectId];
  stateFromStores12 = projectId(504).useStateFromStores(
    items27,
    () => {
      const settings = ConjureSettingsStore.getSettings(projectId);
      let secrets;
      if (settings != null) {
        secrets = settings.secrets;
      }
      return secrets;
    },
    items28,
  );
  const items29 = [memo, stateFromStores12];
  memo2 = obj7.useMemo(() => ConjureSecretRequestState.secretRequestStatuses(memo, stateFromStores12), items29);
  const tmp2Result39 = projectId(504);
  const conjureSetupAskBar = projectId(19490).useConjureSetupAskBar(projectId, memo);
  const tmp2Result40 = projectId(19490);
  [c14, c15] = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined2((get) => projectId(19494).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items30 = [memo];
  closure_17 = obj7.useMemo(() => conjurePendingPlan.planVersions(memo), items30);
  const tmp21Result = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  [c18, c19] = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  onTogglePlan = obj7.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined3((get) => projectId(19494).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items31 = [memo];
  closure_21 = obj7.useMemo(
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
    items31,
  );
  const items32 = [projectId];
  closure_22 = obj7.useCallback((implementation_prompt) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items32);
  const tmp21Result13 = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  [tmp42, tmp43] = stateFromStores1(num(19498)(projectId), 2);
  const tmp44 = num(19500)(projectId);
  const tmp21Result14 = stateFromStores1(num(19498)(projectId), 2);
  const visibleConjurePublishEval = projectId(10958).useVisibleConjurePublishEval(
    projectId,
    !hidden,
    stateFromStores3,
    tmp42,
  );
  const items33 = [projectId];
  const items34 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = util.intl;
    React6(projectId, intl.string(_modDef4434["t5CN3+"]));
  }, items33);
  closure_23 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt, {
      clarificationAnswers,
      attachments,
    });
  }, items34);
  const tmp21Result15 = stateFromStores1(obj7.useState(null), 2);
  first = tmp21Result15[0];
  onDismissClarification = tmp21Result15[1];
  const tmp21Result16 = stateFromStores1(obj7.useState(null), 2);
  first1 = tmp21Result16[0];
  onDismissAppBuildRequest = tmp21Result16[1];
  const tmp51 = num(19501)(projectId);
  let tmp52 = null != tmp44;
  if (tmp52) {
    tmp52 = null == memo1 || memo1 === first;
    const tmp53 = null == memo1 || memo1 === first;
  }
  if (tmp52) {
    tmp52 = null == tmp51.request;
  }
  sent = tmp51.sent;
  const request = tmp51.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items35 = [id, sent];
  let tmp57 = tmp56;
  const callback2 = obj7.useCallback((arr) => {
    if (null != id) {
      sent(tmp);
    }
    const obj2 = { text: null, variant: "success" };
    const obj = ToastActionCreatorsDefault;
    obj2.text = ConjureAppBuildRequest.appBuildRequestSentToast(arr);
    obj.open("CONJURE_APP_BUILD_REQUEST_SENT", obj2);
  }, items35);
  if ("open" !== stateFromStores9) {
    tmp57 = "connecting" === stateFromStores9;
  }
  canSend = tmp57;
  const items36 = [memo];
  memo3 = obj7.useMemo(() => conjurePendingPlan.pendingPlanRenderId(memo), items36);
  ref = obj7.useRef(true);
  const effect = obj7.useEffect(() => {
    closure_32.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  obj7.useRef(null);
  const items37 = [projectId];
  const effect1 = obj7.useEffect(() => {
    closure_33.current = null;
  }, items37);
  const items38 = [tmp57, memo3];
  const effect2 = obj7.useEffect(() => {
    let tmp = closure_30;
    if (closure_30) {
      tmp = null != memo3;
    }
    if (!tmp) {
      closure_33.current = null;
    }
  }, items38);
  obj7.useRef({ canSend: tmp57, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items39 = [tmp57, memo3, render_id, projectId];
  const layoutEffect = obj7.useLayoutEffect(() => {
    closure_34.current = { canSend, pendingPlanId: memo3, lastMessageKey: render_id, projectId };
  }, items39);
  const items40 = [projectId];
  closure_35 = obj7.useCallback(() => {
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
        conjureAttachmentDrafts.sendConjureCardReply(projectId, intl.string(_modDef4434.EMgIuY));
      }
      tmp7 = key === current.pendingPlanId && ref2.current.lastMessageKey === current.lastMessageKey;
    }
  }, items40);
  const tmp2Result41 = projectId(10958);
  [tmp64, c36] = stateFromStores1(obj7.useState(null), 2);
  let projectId1;
  if (tmp64 != null) {
    projectId1 = tmp64.projectId;
  }
  target = null;
  if (projectId1 === projectId) {
    target = tmp64.target;
  }
  const tmp21Result18 = stateFromStores1(obj7.useState(null), 2);
  closure_38 = tmp21Result18[1];
  const items41 = [projectId];
  closure_39 = obj7.useCallback((target) => {
    _undefined4({ projectId, target });
    closure_38((arg0) => {
      num = arg0;
      if (arg0 == null) {
        num = 0;
      }
      return num + 1;
    });
  }, items41);
  const callback3 = obj7.useCallback(() => _undefined4(null), []);
  const tmp21Result17 = stateFromStores1(obj7.useState(null), 2);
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
  const items42 = [tmp57, memo3, joined, first1, memo1, id1];
  const items43 = [memo];
  const memo4 = obj7.useMemo(
    () => ({
      canSend,
      pendingPlanId: memo3,
      secretStatusesKey: joined,
      dismissedAppBuildRequestId: first1,
      liveClarificationId: memo1,
      replyingToId: id1,
    }),
    items42,
  );
  memo5 = obj7.useMemo(() => {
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
  }, items43);
  const items44 = [memo, memo5];
  memo6 = obj7.useMemo(() => {
    let tmp2;
    if (null != memo5) {
      tmp2 = memo[tmp];
    }
    let timelineTree = null;
    if (null != tmp2) {
      timelineTree = ConjureTimelineTree.buildTimelineTree(tmp2.steps, { turnActive: true });
    }
    return timelineTree;
  }, items44);
  let tmp74 = null != memo6;
  if (tmp74) {
    tmp74 = memo6.steps.length > 0 || memo6.tasks.length > 0;
    const tmp75 = memo6.steps.length > 0 || memo6.tasks.length > 0;
  }
  const items45 = [memo6];
  let memo7 = obj7.useMemo(() => {
    let currentStepResult;
    if (null != memo6) {
      currentStepResult = ConjureTimelineTree.currentStep(tmp.steps);
    }
    let describeNodeResult = null;
    if (null != currentStepResult) {
      describeNodeResult = ConjureTimelineTree.describeNode(currentStepResult);
    }
    return describeNodeResult;
  }, items45);
  const arr = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  [obj23, c44] = stateFromStores1(obj7.useState(null), 2);
  const tmp21Result19 = stateFromStores1(obj7.useState(null), 2);
  [tmp79, c45] = stateFromStores1(obj7.useState(64), 2);
  const tmp21Result21 = stateFromStores1(obj7.useState(false), 2);
  first2 = tmp21Result21[0];
  closure_47 = tmp21Result21[1];
  const callback4 = obj7.useCallback((nativeEvent) => {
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
  const tmp21Result20 = stateFromStores1(obj7.useState(64), 2);
  bound = tmp79;
  if (!tmp2Result42.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp79, 52);
  }
  ref = obj7.useRef(null);
  closure_50 = obj7.useRef(null);
  obj7.useRef(false);
  obj7.useRef(true);
  obj7.useRef(0);
  obj7.useRef(0);
  tmp2Result42 = projectId(1382);
  [tmp86, c55] = stateFromStores1(obj7.useState(false), 2);
  obj7.useRef(false);
  callback5 = obj7.useCallback(() => {
    closure_56.current = true;
    _undefined7(true);
  }, []);
  closure_58 = obj7.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  obj7.useRef({ rowCount: 0, historySettled: false });
  callback6 = obj7.useCallback((arg0) => {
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
  const items46 = [callback6, callback5];
  callback7 = obj7.useCallback(() => {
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
  }, items46);
  let tmp90 = stateFromStores10;
  if (!stateFromStores10) {
    tmp90 = stateFromStores11;
  }
  stateFromStores11 = tmp90;
  const items47 = [memo.length, tmp90, callback7];
  const layoutEffect1 = obj7.useLayoutEffect(() => {
    closure_59.current = { rowCount: memo.length, historySettled: stateFromStores11 };
    closure_0 = requestAnimationFrame(callback7);
    return () => cancelAnimationFrame(closure_0);
  }, items47);
  callback8 = obj7.useCallback(() => {
    const animationFrame = requestAnimationFrame(() => {
      if (ref2.current) {
        const current = ref.current;
        if (current != null) {
          current.scrollToEnd({ animated: false });
        }
      }
    });
  }, []);
  callback9 = obj7.useCallback(() => {
    const timestamp = Date.now();
    closure_53.current = timestamp + 500;
    closure_54.current = timestamp + 2000;
  }, []);
  const items48 = [projectId, callback9];
  const effect3 = obj7.useEffect(() => {
    closure_52.current = true;
    callback9();
  }, items48);
  const items49 = [stateFromStores10, callback9];
  const effect4 = obj7.useEffect(() => {
    if (stateFromStores10) {
      callback9();
    }
  }, items49);
  obj7.useRef(null);
  const items50 = [callback7];
  const callback10 = obj7.useCallback((nativeEvent) => {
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
  }, items50);
  closure_66 = obj7.useRef(null);
  const tmp21Result22 = stateFromStores1(obj7.useState(false), 2);
  [tmp98, tmp99] = stateFromStores1(obj7.useState(null), 2);
  c67 = tmp99;
  if (tmp100) {
    tmp99(null);
  }
  obj7.useRef(null);
  obj7.useRef(false);
  callback11 = obj7.useCallback((current) => {
    closure_68.current = current;
    closure_69.current = false;
    _undefined8(current);
  }, []);
  let projectId2;
  if (tmp98 != null) {
    projectId2 = tmp98.projectId;
  }
  let tmp104 = projectId2 === projectId;
  if (tmp104) {
    const atResult = stateFromStores1.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp104 = tmp98.planId === render_id1;
  }
  const items51 = [projectId, stateFromStores1, memo, callback11];
  const effect5 = obj7.useEffect(() => {
    const takeArrivedPlanResult = projectId(19495).takeArrivedPlan(closure_66, projectId, stateFromStores1);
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
        tmp(19505);
      }
    }
    let obj = projectId(19495);
    tmp = projectId;
    tmp3 = projectId;
  }, items51);
  obj7.useRef(false);
  const items52 = [first2, callback5];
  const effect6 = obj7.useEffect(() => {
    if (first2) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback5, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items52);
  const items53 = [projectId];
  const callback12 = obj7.useCallback(() => {
    React5(projectId);
  }, items53);
  const callback13 = obj7.useCallback(() => {
    closure_52.current = false;
    closure_69.current = true;
    if (obj.getKeyboardIsOpen()) {
      ChatInputUtils.dismissKeyboard();
      const tmpResult = ChatInputUtils;
    }
    obj = useKeyboardIsOpen;
  }, []);
  tmp100 = null != tmp98 && tmp98.projectId !== projectId;
  const tmp21Result23 = stateFromStores1(obj7.useState(null), 2);
  [tmp112, c72] = stateFromStores1(obj7.useState(false), 2);
  obj7.useRef(null);
  obj7.useRef(0);
  callback14 = obj7.useCallback(() => {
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
  const items54 = [callback6, callback5, callback8, callback11, callback14];
  const items55 = [callback7, callback8, callback9, callback14];
  const callback15 = obj7.useCallback((nativeEvent) => {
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
  }, items54);
  const callback16 = obj7.useCallback((arg0, contentHeight) => {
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
  }, items55);
  const items56 = [callback14];
  const memo8 = obj7.useMemo(() => ({ itemVisiblePercentThreshold: projectId(19506).MIN_VISIBLE_PERCENT }), []);
  const callback17 = obj7.useCallback((arg0) => {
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
  }, items56);
  if (stateFromStores6) {
    const intl3 = tmp2(1114).intl;
    memo7 = intl3.string(tmp5(4434).mKK6wB);
  } else if (null != stateFromStores5) {
    memo7 = tmp2(19476).thinkingLabelText(tmp5(4434).rOmyii, stateFromStores5, tmp17);
    const tmp2Result43 = tmp2(19476);
  } else if (stateFromStores4) {
    const intl2 = tmp2(1114).intl;
    memo7 = intl2.string(tmp5(4434).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1114).intl;
    memo7 = intl.string(tmp5(4434).L9EDub);
  }
  const items57 = [memo, memo5];
  let tmp119;
  const memo9 = obj7.useMemo(() => {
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
  }, items57);
  if (null != memo5) {
    tmp119 = memo[memo5];
  }
  let checklistLiveResult = null == tmp119;
  if (!checklistLiveResult) {
    checklistLiveResult = tmp2(19488).checklistLive(tmp119);
    const tmp2Result44 = tmp2(19488);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp119) {
    conjureTurnStartedAtResult = tmp2(14862).conjureTurnStartedAt(tmp119);
    const tmp2Result45 = tmp2(14862);
  }
  const items58 = [memo6];
  let tmp123;
  const memo10 = obj7.useMemo(() => {
    if (null != memo6) {
      let runningTodoAgentsResult = ConjureTodoAgents.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items58);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp124.render_id;
    }
    tmp123 = render_id2;
  }
  let tmp126 = null != tmp123;
  if (tmp126) {
    tmp126 = (null != obj23 && !obj23.has(tmp123)) || tmp112;
    const tmp127 = (null != obj23 && !obj23.has(tmp123)) || tmp112;
  }
  let tmp128 = null;
  if (stateFromStores3) {
    tmp128 = null;
    if (tmp74) {
      tmp128 = null;
      if (tmp126) {
        tmp128 = memo7;
      }
    }
  }
  const items59 = [bound, memo5, callback14];
  const effect7 = obj7.useEffect(() => {
    closure_73.current = memo5;
    closure_74.current = bound;
    closure_0 = requestAnimationFrame(callback14);
    return () => cancelAnimationFrame(closure_0);
  }, items59);
  const items60 = [memo];
  closure_76 = obj7.useMemo(() => {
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
  }, items60);
  const items61 = [memo];
  callback18 = obj7.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => {
      let tmp2 = id.id === closure_0;
      if (!tmp2) {
        tmp2 = projectId(19508).conjureMessageReplyId(id) === tmp;
        const obj = projectId(19508);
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
  }, items61);
  const items62 = [target, callback18];
  const items63 = [bound, memo5];
  const callback19 = obj7.useCallback(() => {
    if (null != target) {
      callback18(tmp.id);
    }
  }, items62);
  const callback20 = obj7.useCallback(() => {
    if (null != memo5) {
      closure_52.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items63);
  const callback21 = obj7.useCallback(() => {
    const current = closure_50.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      isNearBottomResult = conjureTranscriptScroll.isNearBottom(current);
    }
    if (isNearBottomResult) {
      closure_51.current = true;
    }
  }, []);
  obj7.useRef(false);
  obj7.useRef(false);
  closure_80 = obj7.useCallback((arg0) => {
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
  const items64 = [num];
  const effect8 = obj7.useEffect(() => {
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
  }, items64);
  obj7.useRef(false);
  const callback22 = obj7.useCallback(() => {
    closure_81.current = true;
  }, []);
  const callback23 = obj7.useCallback(() => {
    closure_81.current = false;
  }, []);
  const items65 = [projectId];
  const callback24 = obj7.useCallback(() => {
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
  const callback25 = obj7.useCallback((arg0, arg1, inReplyTo) => {
    closure_51.current = true;
    let tmp3;
    if (null != inReplyTo) {
      const obj = { inReplyTo };
      tmp3 = obj;
    }
    React6(projectId, arg0, arg1, tmp3);
  }, items65);
  const items66 = [projectId];
  const items67 = [projectId];
  const callback26 = obj7.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(projectId);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items66);
  let connectionLabelResult = null;
  const callback27 = obj7.useCallback(() => {
    metroImportDefault(projectId);
  }, items67);
  if ("open" !== stateFromStores9) {
    connectionLabelResult = tmp2(19476).connectionLabel(stateFromStores9);
    const tmp2Result46 = tmp2(19476);
  }
  const tmp21Result24 = stateFromStores1(obj7.useState(false), 2);
  const obj4 = { style: tmp.container, children: null };
  const conjureControlActive = projectId(15415).useConjureControlActive(projectId);
  const items68 = [c15(num(19510), { thinking: stateFromStores3, bleedBottom: num(1636)().bottom }), ,];
  const obj5 = { style: tmp.transcriptArea, onTouchEnd: callback24, onTouchCancel: callback23, children: null };
  const obj6 = { value: callback22, children: null };
  if (first2) {
    const obj8 = { clearance: tmp79, children: null };
    const obj9 = {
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
    const tmp147 = closure_23;
    const tmp2Result48 = tmp2(1382);
    obj9.removeClippedSubviews = tmp2(1382).isIOS() && undefined;
    obj9.viewabilityConfig = memo8;
    obj9.onViewableItemsChanged = callback17;
    obj9.onScroll = callback15;
    obj9.onLayout = callback10;
    obj9.onScrollBeginDrag = callback13;
    obj9.onContentSizeChange = callback16;
    obj9.onStartReached = callback12;
    const tmp148 = tmp2(1382).isIOS() && undefined;
    let tmp149;
    if (tmp2Result49.isIOS()) {
      const obj10 = { top: num };
      tmp149 = obj10;
    }
    obj9.contentInset = tmp149;
    tmp2Result49 = tmp2(1382);
    let tmp145Result = null;
    if (!tmp2Result50.isIOS()) {
      tmp145Result = null;
      if (num > 0) {
        const obj11 = { style: null };
        const obj12 = { height: num };
        obj11.style = obj12;
        tmp145Result = tmp145(tmp144, obj11);
      }
    }
    obj9.ListHeaderComponent = tmp145Result;
    const items69 = [tmp.transcript, ,];
    tmp2Result50 = tmp2(1382);
    const isIOSResult = tmp2(1382).isIOS();
    let tmp152 = !isIOSResult;
    if (!isIOSResult) {
      const obj13 = { marginBottom: tmp79 - bound };
      tmp152 = obj13;
    }
    items69[1] = tmp152;
    let transcriptHidden = !tmp86;
    if (!tmp86) {
      transcriptHidden = tmp.transcriptHidden;
    }
    items69[2] = transcriptHidden;
    obj9.style = items69;
    const items70 = [tmp.transcriptContent];
    const obj14 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    items70[1] = obj14;
    obj9.contentContainerStyle = items70;
    obj9.data = memo;
    obj9.extraData = memo4;
    let AUTOSCROLL_THRESHOLD;
    if (!tmp104) {
      AUTOSCROLL_THRESHOLD = tmp2(19505).AUTOSCROLL_THRESHOLD;
    }
    const obj15 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    obj9.maintainVisibleContentPosition = obj15;
    obj9.keyExtractor = function keyExtractor(render_id) {
      return render_id.render_id;
    };
    const obj16 = { projectId, messages: memo, draftHasText: tmp42, onAskForIdeas: null, onShow: null };
    let tmp156;
    const tmp154 = onToggleChecklist;
    const tmp2Result51 = tmp2(1382);
    if (tmp57) {
      tmp156 = callback1;
    }
    const obj17 = { children: null };
    obj16.onAskForIdeas = tmp156;
    obj16.onShow = callback21;
    const items71 = [tmp145(tmp5(19513), obj16, projectId)];
    const obj18 = { projectId };
    items71[1] = tmp145(tmp2(10998).ConjureHostApprovalCards, obj18);
    obj17.children = items71;
    obj9.ListFooterComponent = tmp143(tmp154, obj17);
    if ("loading" === chatEmptyStateResult) {
      obj9.ListEmptyComponent = null;
      obj9.renderItem = function renderItem(arg0) {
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
        if (!stateFromStores3) {
          tmp28 = dependencyMap;
        }
        obj.onRestoreVersion = tmp28;
        return colors(tmp3, obj);
      };
      obj8.children = tmp145(tmp2(7694).FlashList, obj9);
      let tmp145Result12 = tmp145(tmp147, obj8);
    } else {
      const obj19 = { style: tmp.placeholder, children: null };
      const intl4 = tmp2(1114).intl;
      if ("unavailable" === chatEmptyStateResult) {
        let AyiQEp = tmp5(4434).Td4Sf4;
      } else {
        AyiQEp = tmp5(4434).AyiQEp;
      }
      const obj20 = { variant: "body-sm/normal", color: "text-muted", children: intl4.string(AyiQEp) };
      obj19.children = tmp145(tmp2(5827).Text, obj20);
      tmp145(tmp144, obj19);
    }
    const tmp5Result = tmp5(19513);
  } else {
    const obj21 = { style: tmp.transcript };
    tmp145Result12 = tmp145(tmp144, obj21);
  }
  const items72 = [tmp145Result12, ,];
  let tmp145Result14 = null;
  if (tmp29) {
    const obj22 = { projectId };
    tmp145Result14 = tmp145(tmp5(19680), obj22);
  }
  items72[1] = tmp145Result14;
  let tmp145Result15 = null;
  if (null != tmp128) {
    const obj24 = {
      line: tmp128,
      spokenLine: null,
      onJumpToActivity: null,
      bottom: null,
      todos: null,
      todosLive: null,
      agents: null,
    };
    let retrySpokenLineResult;
    if (!stateFromStores6) {
      if (null != stateFromStores5) {
        retrySpokenLineResult = tmp2(19476).retrySpokenLine(stateFromStores5);
        const tmp2Result52 = tmp2(19476);
      }
    }
    obj24.spokenLine = retrySpokenLineResult;
    obj24.onJumpToActivity = callback20;
    obj24.bottom = tmp5(575).space.PX_12 + tmp79;
    obj24.todos = memo9;
    obj24.todosLive = checklistLiveResult;
    obj24.agents = memo10;
    tmp145Result15 = tmp145(tmp5(19682), obj24);
    const tmp5Result5 = tmp5(19682);
  }
  items72[2] = tmp145Result15;
  obj6.children = items72;
  obj5.children = closure_17(projectId(10999).ConjureCardTouchContext.Provider, obj6);
  items68[1] = c15(memo, obj5);
  const obj25 = { style: tmp.bottomStack, onLayout: callback4, children: null };
  const obj26 = {
    projectId,
    thinking: stateFromStores3,
    turnStartedAt: conjureTurnStartedAtResult,
    remixStartedAt: conjureRemixStartedAt,
    compacting: stateFromStores4,
    retry: stateFromStores5,
    saving: stateFromStores6,
    recalling: null,
    activity: null,
    projectUsage: null,
    connLabel: null,
    controlling: null,
    connFailed: null,
    thinkingOpen: null,
    onToggleThinking: null,
  };
  let tmp164 = "loading" === chatEmptyStateResult;
  const tmp2Result47 = projectId(15415);
  if (tmp164) {
    tmp164 = 0 === memo.length;
  }
  obj26.recalling = tmp164;
  obj26.activity = stateFromStores7;
  obj26.projectUsage = stateFromStores8;
  obj26.connLabel = connectionLabelResult;
  obj26.controlling = conjureControlActive;
  obj26.connFailed = "failed" === stateFromStores9;
  obj26.thinkingOpen = tmp29;
  obj26.onToggleThinking = callback;
  const items73 = [c15(num(19683), obj26), ,];
  if (null == visibleConjurePublishEval) {
    if (null == tmp8) {
      if (null == tmp6) {
        if (null == tmp7) {
          if (!tmp52) {
            const obj27 = { style: tmp.notices, children: null };
            let tmp145Result16 = null;
            if (null != visibleConjurePublishEval) {
              const obj28 = { style: tmp.notice, children: null };
              const obj29 = { pending: visibleConjurePublishEval };
              obj28.children = tmp145(tmp5(19687), obj29, visibleConjurePublishEval.publishTurnId);
              tmp145Result16 = tmp145(tmp144, obj28);
            }
            const items74 = [tmp145Result16, , , , , , ,];
            let tmp145Result17 = null;
            if (null != tmp8) {
              const obj30 = { style: tmp.notice, children: null };
              const obj31 = { type: "critical", role: "alert", message: tmp8.message, action: null };
              const obj32 = { text: tmp8.retry.text, onPress: tmp8.retry.onClick };
              obj31.action = obj32;
              obj30.children = tmp145(tmp2(8170).InlineNotice, obj31);
              tmp145Result17 = tmp145(tmp144, obj30);
            }
            items74[1] = tmp145Result17;
            let tmp145Result18 = null;
            if (null != tmp6) {
              const obj33 = { style: tmp.notice, children: null };
              ({ message: obj62.message, onDismiss: obj62.onDismiss } = tmp6);
              obj33.children = tmp145(tmp2(8170).InlineNotice, {
                type: "warning",
                role: "status",
                message: null,
                onDismiss: null,
              });
              tmp145Result18 = tmp145(tmp144, obj33);
              const obj34 = { type: "warning", role: "status", message: null, onDismiss: null };
            }
            items74[2] = tmp145Result18;
            let tmp145Result19 = null;
            if (null != tmp7) {
              const obj35 = { style: tmp.notice, children: null };
              let str3 = "warning";
              if (tmp7.blocked) {
                str3 = "critical";
              }
              const obj36 = { type: str3, role: null, message: null };
              let str4 = "status";
              if (tmp7.blocked) {
                str4 = "alert";
              }
              obj36.role = str4;
              obj36.message = tmp7.message;
              obj35.children = tmp145(tmp2(8170).InlineNotice, obj36);
              tmp145Result19 = tmp145(tmp144, obj35);
            }
            items74[3] = tmp145Result19;
            let tmp145Result20 = null;
            if (null != tmp51.request) {
              const obj37 = { style: tmp.notice, children: null };
              const obj38 = {
                projectId,
                request: tmp51.request,
                canSend: tmp57,
                onDismiss: tmp51.close,
                onSent: callback2,
              };
              obj37.children = tmp145(tmp5(19665), obj38, tmp51.request.id);
              tmp145Result20 = tmp145(tmp144, obj37);
            }
            items74[4] = tmp145Result20;
            const obj39 = { projectId };
            items74[5] = tmp145(tmp5(19689), obj39);
            let tmp145Result21 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj40 = { style: tmp.notice, children: null };
              const obj41 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj69.ask, dismiss: obj69.onDismiss } = conjureSetupAskBar);
              obj40.children = tmp145(tmp5(19690), obj41);
              tmp145Result21 = tmp145(tmp144, obj40);
            }
            items74[6] = tmp145Result21;
            let tmp145Result22 = null;
            if (tmp52) {
              const obj42 = { style: tmp.notice, children: null };
              const obj43 = { bar: tmp44, canSend: null, onSendPrompt: null };
              let tmp173 = tmp57;
              if (tmp57) {
                tmp173 = !stateFromStores3;
              }
              obj43.canSend = tmp173;
              obj43.onSendPrompt = callback25;
              obj42.children = tmp145(tmp5(19691), obj43);
              tmp145Result22 = tmp145(tmp144, obj42);
              const tmp5Result7 = tmp5(19691);
            }
            items74[7] = tmp145Result22;
            obj27.children = items74;
            items73[1] = tmp143(tmp144, obj27);
            const obj44 = {
              projectId,
              canSend: tmp57,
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
            if (tmp7 != null) {
              blocked = tmp7.blocked;
            }
            obj44.aiPaused = true === blocked;
            obj44.running = stateFromStores3;
            obj44.onSend = callback25;
            obj44.replyingTo = target;
            obj44.onCancelReply = callback3;
            obj44.onJumpToReplying = callback19;
            obj44.queued = conjureQueuedMessages;
            obj44.confirmBeforeSend = callback26;
            let tmp176;
            if (stateFromStores3) {
              tmp176 = callback27;
            }
            obj44.onInterrupt = tmp176;
            obj44.onDraftHasTextChange = tmp43;
            obj44.focusRequest = tmp21Result18[0];
            obj44.hidden = hidden;
            obj44.ref = projectId.composerRef;
            let open;
            if (null == tmp51.request) {
              open = tmp51.open;
            }
            obj44.onSendToOtherProjects = open;
            items73[2] = tmp145(tmp5(19692), obj44);
            obj25.children = items73;
            items68[2] = tmp143(tmp144, obj25);
            obj4.children = items68;
            return tmp143(tmp144, obj4);
          }
        }
      }
    }
  }
  const tmp5Result6 = num(19683);
}
