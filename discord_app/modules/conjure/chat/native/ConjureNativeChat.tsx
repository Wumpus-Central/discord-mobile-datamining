// discord_app/modules/conjure/chat/native/ConjureNativeChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import _modDef4451 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05858_LinearGradient.js";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import _modDef6995 from "../../../../../_runtime/metro/06995__.js";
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
    tmp3 = colors(_modDef6995, obj2);
  }
  return tmp3;
}
const View = fn(17).View;
let ConjureConnectionStore = fn(7934);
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
const createStyles = fn(5310);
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
  let joined;
  let memo5;
  let memo6;
  c39 = undefined;
  c40 = undefined;
  let first2;
  closure_42 = undefined;
  let bound;
  let ref;
  closure_45 = undefined;
  c50 = undefined;
  let callback4;
  closure_53 = undefined;
  let callback5;
  let callback6;
  let stateFromStores11;
  let callback7;
  let callback8;
  closure_61 = undefined;
  c62 = undefined;
  let callback10;
  c67 = undefined;
  let callback13;
  closure_71 = undefined;
  let onJumpToReplied;
  closure_75 = undefined;
  let tmp = closure_22();
  items = [stateFromStores3];
  let stateFromStores = projectId(504).useStateFromStores(items, () => "active" === stateFromStores3.getState(), []);
  const tmp6 = num(19400)(projectId);
  let tmp7 = num(19401)(projectId);
  let tmp8 = num(19402)(projectId);
  let obj = projectId(504);
  const conjureRemixStartedAt = projectId(19402).useConjureRemixStartedAt(projectId);
  let obj2 = projectId(19402);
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
  const tmp2Result28 = projectId(504);
  const conjureQueuedMessages = projectId(19404).useConjureQueuedMessages(projectId);
  const tmp2Result29 = projectId(19404);
  const items6 = [c14];
  const items7 = [projectId];
  stateFromStores3 = projectId(504).useStateFromStores(items6, () => ConjureChatStore.isThinking(projectId), items7);
  const tmp2Result30 = projectId(504);
  const items8 = [c14];
  const items9 = [projectId];
  const stateFromStores4 = projectId(504).useStateFromStores(
    items8,
    () => ConjureChatStore.isCompacting(projectId),
    items9,
  );
  const tmp2Result31 = projectId(504);
  const items10 = [c14];
  const items11 = [projectId];
  const stateFromStores5 = projectId(504).useStateFromStores(
    items10,
    () => ConjureChatStore.getModelRetry(projectId),
    items11,
  );
  const tmp2Result32 = projectId(504);
  let tmp16 = num(19394)(stateFromStores5);
  const items12 = [c14];
  const items13 = [projectId];
  const stateFromStores6 = projectId(504).useStateFromStores(
    items12,
    () => ConjureChatStore.isSaving(projectId),
    items13,
  );
  const tmp2Result33 = projectId(504);
  const items14 = [c14];
  const items15 = [projectId];
  const stateFromStores7 = projectId(504).useStateFromStores(
    items14,
    () => ConjureChatStore.getThinkingActivity(projectId),
    items15,
  );
  const tmp2Result34 = projectId(504);
  const items16 = [c14];
  const items17 = [projectId];
  const stateFromStores8 = projectId(504).useStateFromStores(
    items16,
    () => ConjureChatStore.getProjectUsage(projectId),
    items17,
  );
  const tmp2Result35 = projectId(504);
  [tmp22, tmp23] = stateFromStores1(stateFromStores2.useState(null), 2);
  c7 = tmp23;
  let tmp24 = null == tmp22;
  if (!tmp24) {
    let tmp25 = stateFromStores3;
    if (stateFromStores3) {
      tmp25 = tmp22 === projectId;
    }
    tmp24 = tmp25;
  }
  if (!tmp24) {
    tmp23(null);
  }
  const items18 = [projectId];
  let tmp28 = stateFromStores3;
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
    tmp28 = tmp22 === projectId;
  }
  let tmp21 = stateFromStores1(stateFromStores2.useState(null), 2);
  const items19 = [memo1];
  const items20 = [projectId];
  const stateFromStores9 = projectId(504).useStateFromStores(
    items19,
    () => ConjureConnectionStore.getConnState(projectId),
    items20,
  );
  const tmp2Result36 = projectId(504);
  const items21 = [c14];
  const items22 = [projectId];
  stateFromStores10 = projectId(504).useStateFromStores(
    items21,
    () => ConjureChatStore.hasLoadedHistory(projectId),
    items22,
  );
  const tmp2Result37 = projectId(504);
  const items23 = [c14];
  const items24 = [projectId];
  stateFromStores11 = projectId(504).useStateFromStores(
    items23,
    () => ConjureChatStore.isHistoryUnavailable(projectId),
    items24,
  );
  const tmp2Result38 = projectId(504);
  const chatEmptyStateResult = projectId(19405).chatEmptyState({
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
  const tmp2Result39 = projectId(19405);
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
  const tmp2Result40 = projectId(504);
  const conjureSetupAskBar = projectId(19410).useConjureSetupAskBar(projectId, memo);
  const tmp2Result41 = projectId(19410);
  [c14, c15] = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined2((get) => projectId(19414).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items30 = [memo];
  closure_17 = obj7.useMemo(() => conjurePendingPlan.planVersions(memo), items30);
  const tmp20Result = stateFromStores1(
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
    _undefined3((get) => projectId(19414).toggleConjureCard(get, closure_0, closure_1));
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
          let tmp3 = "assistant" === key.role;
          if (tmp3) {
            let tmp5 = null != key.proposal || null != key.clarification;
            if (!tmp5) {
              tmp5 = "side_reply" === key.kind;
            }
            if (!tmp5) {
              tmp5 = null != key.in_reply_to;
            }
            tmp3 = tmp5;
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
  const tmp20Result11 = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  [tmp41, tmp42] = stateFromStores1(num(19418)(projectId), 2);
  const tmp43 = num(19420)(projectId);
  const tmp20Result12 = stateFromStores1(num(19418)(projectId), 2);
  const visibleConjurePublishEval = projectId(10949).useVisibleConjurePublishEval(
    projectId,
    !hidden,
    stateFromStores3,
    tmp41,
  );
  const items33 = [projectId];
  const items34 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = util.intl;
    React6(projectId, intl.string(_modDef4451["t5CN3+"]));
  }, items33);
  closure_23 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt, {
      clarificationAnswers,
      attachments,
    });
  }, items34);
  const tmp20Result13 = stateFromStores1(obj7.useState(null), 2);
  first = tmp20Result13[0];
  onDismissClarification = tmp20Result13[1];
  const tmp20Result14 = stateFromStores1(obj7.useState(null), 2);
  first1 = tmp20Result14[0];
  onDismissAppBuildRequest = tmp20Result14[1];
  const tmp50 = num(19421)(projectId);
  let tmp51 = null != tmp43;
  if (tmp51) {
    tmp51 = null == memo1 || memo1 === first;
    const tmp52 = null == memo1 || memo1 === first;
  }
  if (tmp51) {
    tmp51 = null == tmp50.request;
  }
  sent = tmp50.sent;
  const request = tmp50.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items35 = [id, sent];
  let tmp56 = tmp55;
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
    tmp56 = "connecting" === stateFromStores9;
  }
  canSend = tmp56;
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
  const items38 = [tmp56, memo3];
  const effect2 = obj7.useEffect(() => {
    let tmp = closure_30;
    if (closure_30) {
      tmp = null != memo3;
    }
    if (!tmp) {
      closure_33.current = null;
    }
  }, items38);
  obj7.useRef({ canSend: tmp56, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items39 = [tmp56, memo3, render_id, projectId];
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
        conjureAttachmentDrafts.sendConjureCardReply(projectId, intl.string(_modDef4451.EMgIuY));
      }
      tmp7 = key === current.pendingPlanId && ref2.current.lastMessageKey === current.lastMessageKey;
    }
  }, items40);
  const tmp2Result42 = projectId(10949);
  joined = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  }).join(",");
  const items41 = [tmp56, memo3, joined, first1, memo1];
  const items42 = [memo];
  const memo4 = obj7.useMemo(
    () => ({
      canSend,
      pendingPlanId: memo3,
      secretStatusesKey: joined,
      dismissedAppBuildRequestId: first1,
      liveClarificationId: memo1,
    }),
    items41,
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
  }, items42);
  const items43 = [memo, memo5];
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
  }, items43);
  let tmp66 = null != memo6;
  if (tmp66) {
    tmp66 = memo6.steps.length > 0 || memo6.tasks.length > 0;
    const tmp67 = memo6.steps.length > 0 || memo6.tasks.length > 0;
  }
  const items44 = [memo6];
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
  }, items44);
  const arr = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  [obj23, c39] = stateFromStores1(obj7.useState(null), 2);
  const tmp20Result15 = stateFromStores1(obj7.useState(null), 2);
  [tmp71, c40] = stateFromStores1(obj7.useState(64), 2);
  const tmp20Result17 = stateFromStores1(obj7.useState(false), 2);
  first2 = tmp20Result17[0];
  closure_42 = tmp20Result17[1];
  const callback3 = obj7.useCallback((nativeEvent) => {
    closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    _undefined5((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_42(true);
  }, []);
  const tmp20Result16 = stateFromStores1(obj7.useState(64), 2);
  bound = tmp71;
  if (!tmp2Result43.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp71, 52);
  }
  ref = obj7.useRef(null);
  closure_45 = obj7.useRef(null);
  obj7.useRef(false);
  obj7.useRef(true);
  obj7.useRef(0);
  obj7.useRef(0);
  tmp2Result43 = projectId(1382);
  [tmp78, c50] = stateFromStores1(obj7.useState(false), 2);
  obj7.useRef(false);
  callback4 = obj7.useCallback(() => {
    closure_51.current = true;
    _undefined6(true);
  }, []);
  closure_53 = obj7.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  obj7.useRef({ rowCount: 0, historySettled: false });
  callback5 = obj7.useCallback((arg0) => {
    let tmp = arg0;
    const current = closure_53.current;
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
  const items45 = [callback5, callback4];
  callback6 = obj7.useCallback(() => {
    if (!ref8.current) {
      const tmp2 = callback5();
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
                current = "reveal" !== closure_1_55();
              }
              if (!current) {
                closure_1_52();
              }
            });
          });
        }
      } else {
        callback4();
      }
    }
  }, items45);
  let tmp82 = stateFromStores10;
  if (!stateFromStores10) {
    tmp82 = stateFromStores11;
  }
  stateFromStores11 = tmp82;
  const items46 = [memo.length, tmp82, callback6];
  const layoutEffect1 = obj7.useLayoutEffect(() => {
    closure_54.current = { rowCount: memo.length, historySettled: stateFromStores11 };
    closure_0 = requestAnimationFrame(callback6);
    return () => cancelAnimationFrame(closure_0);
  }, items46);
  callback7 = obj7.useCallback(() => {
    const animationFrame = requestAnimationFrame(() => {
      if (ref2.current) {
        const current = ref.current;
        if (current != null) {
          current.scrollToEnd({ animated: false });
        }
      }
    });
  }, []);
  callback8 = obj7.useCallback(() => {
    const timestamp = Date.now();
    closure_48.current = timestamp + 500;
    closure_49.current = timestamp + 2000;
  }, []);
  const items47 = [projectId, callback8];
  const effect3 = obj7.useEffect(() => {
    closure_47.current = true;
    callback8();
  }, items47);
  const items48 = [stateFromStores10, callback8];
  const effect4 = obj7.useEffect(() => {
    if (stateFromStores10) {
      callback8();
    }
  }, items48);
  obj7.useRef(null);
  const items49 = [callback6];
  const callback9 = obj7.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref10.current = height;
    if (obj.keepsBottomOnShrink(ref10.current, height, closure_45.current)) {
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
    closure_53.current.viewportHeight = height;
    callback6();
  }, items49);
  closure_61 = obj7.useRef(null);
  const tmp20Result18 = stateFromStores1(obj7.useState(false), 2);
  [tmp90, tmp91] = stateFromStores1(obj7.useState(null), 2);
  c62 = tmp91;
  if (tmp92) {
    tmp91(null);
  }
  obj7.useRef(null);
  obj7.useRef(false);
  callback10 = obj7.useCallback((current) => {
    closure_63.current = current;
    closure_64.current = false;
    _undefined7(current);
  }, []);
  let projectId1;
  if (tmp90 != null) {
    projectId1 = tmp90.projectId;
  }
  let tmp96 = projectId1 === projectId;
  if (tmp96) {
    const atResult = stateFromStores1.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp96 = tmp90.planId === render_id1;
  }
  const items50 = [projectId, stateFromStores1, memo, callback10];
  const effect5 = obj7.useEffect(() => {
    const takeArrivedPlanResult = projectId(19415).takeArrivedPlan(closure_61, projectId, stateFromStores1);
    projectId = takeArrivedPlanResult;
    let current = closure_45.current;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        if (findIndexResult >= 0) {
          closure_47.current = false;
          closure_46.current = false;
          const obj2 = { projectId: tmp3, planId: takeArrivedPlanResult };
          callback10(obj2);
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
        tmp(19425);
      }
    }
    let obj = projectId(19415);
    tmp = projectId;
    tmp3 = projectId;
  }, items50);
  obj7.useRef(false);
  const items51 = [first2, callback4];
  const effect6 = obj7.useEffect(() => {
    if (first2) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback4, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items51);
  const items52 = [projectId];
  const callback11 = obj7.useCallback(() => {
    React5(projectId);
  }, items52);
  const callback12 = obj7.useCallback(() => {
    closure_47.current = false;
    closure_64.current = true;
    if (obj.getKeyboardIsOpen()) {
      ChatInputUtils.dismissKeyboard();
      const tmpResult = ChatInputUtils;
    }
    obj = useKeyboardIsOpen;
  }, []);
  const tmp20Result19 = stateFromStores1(obj7.useState(null), 2);
  tmp92 = null != tmp90 && tmp90.projectId !== projectId;
  [tmp104, c67] = stateFromStores1(obj7.useState(false), 2);
  obj7.useRef(null);
  obj7.useRef(0);
  callback13 = obj7.useCallback(() => {
    const current = ref14.current;
    const current2 = closure_45.current;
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
  const items53 = [callback5, callback4, callback7, callback10, callback13];
  const items54 = [callback6, callback7, callback8, callback13];
  const callback14 = obj7.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_45.current = {
      offsetY: nativeEvent.contentOffset.y,
      viewportHeight: nativeEvent.layoutMeasurement.height,
      contentHeight: nativeEvent.contentSize.height,
    };
    if (!ref8.current) {
      const tmp3 = callback5(closure_45.current);
      if ("reveal" === tmp3) {
        callback4();
      } else {
        let current = "scroll-then-confirm" === tmp3;
        if (current) {
          current = ref5.current;
        }
        if (current) {
          callback7();
        }
      }
    }
    let current2 = null != ref11.current;
    if (current2) {
      current2 = ref12.current;
    }
    if (current2) {
      current2 = conjureTranscriptScroll.isNearBottom(closure_45.current);
    }
    if (current2) {
      callback10(null);
    }
    callback13();
  }, items53);
  const callback15 = obj7.useCallback((arg0, contentHeight) => {
    closure_53.current.contentHeight = contentHeight;
    closure_53.current.measuredRowCount = ref9.current.rowCount;
    callback6();
    if (!ref13.current) {
      tmp2.current = true;
      callback8();
    }
    const timestamp = Date.now();
    let current = ref5.current;
    if (current) {
      current = timestamp < ref6.current;
    }
    if (current) {
      const _Math = Math;
      ref6.current = Math.min(timestamp + 500, ref7.current);
      callback7();
    }
    const current2 = closure_45.current;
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
      callback13();
      isNearBottomResult = conjureTranscriptScroll.isNearBottom(current2);
    }
  }, items54);
  const items55 = [callback13];
  const memo8 = obj7.useMemo(() => ({ itemVisiblePercentThreshold: projectId(19426).MIN_VISIBLE_PERCENT }), []);
  const callback16 = obj7.useCallback((arg0) => {
    set = new Set();
    const iter = arg0.viewableItems[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult.key) {
        let addResult = set.add(tmp2.key);
      }
      continue;
    }
    _undefined4(set);
    callback13();
  }, items55);
  if (stateFromStores6) {
    const intl3 = tmp2(1114).intl;
    memo7 = intl3.string(tmp5(4451).mKK6wB);
  } else if (null != stateFromStores5) {
    memo7 = tmp2(19396).thinkingLabelText(tmp5(4451).rOmyii, stateFromStores5, tmp16);
    const tmp2Result44 = tmp2(19396);
  } else if (stateFromStores4) {
    const intl2 = tmp2(1114).intl;
    memo7 = intl2.string(tmp5(4451).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1114).intl;
    memo7 = intl.string(tmp5(4451).L9EDub);
  }
  const items56 = [memo, memo5];
  let tmp111;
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
  }, items56);
  if (null != memo5) {
    tmp111 = memo[memo5];
  }
  let checklistLiveResult = null == tmp111;
  if (!checklistLiveResult) {
    checklistLiveResult = tmp2(19408).checklistLive(tmp111);
    const tmp2Result45 = tmp2(19408);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp111) {
    conjureTurnStartedAtResult = tmp2(14720).conjureTurnStartedAt(tmp111);
    const tmp2Result46 = tmp2(14720);
  }
  const items57 = [memo6];
  let tmp115;
  const memo10 = obj7.useMemo(() => {
    if (null != memo6) {
      let runningTodoAgentsResult = ConjureTodoAgents.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items57);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp116.render_id;
    }
    tmp115 = render_id2;
  }
  let tmp118 = null != tmp115;
  if (tmp118) {
    tmp118 = (null != obj23 && !obj23.has(tmp115)) || tmp104;
    const tmp119 = (null != obj23 && !obj23.has(tmp115)) || tmp104;
  }
  let tmp120 = null;
  if (stateFromStores3) {
    tmp120 = null;
    if (tmp66) {
      tmp120 = null;
      if (tmp118) {
        tmp120 = memo7;
      }
    }
  }
  const items58 = [bound, memo5, callback13];
  const effect7 = obj7.useEffect(() => {
    closure_68.current = memo5;
    closure_69.current = bound;
    closure_0 = requestAnimationFrame(callback13);
    return () => cancelAnimationFrame(closure_0);
  }, items58);
  const items59 = [memo];
  closure_71 = obj7.useMemo(() => {
    const map = new Map();
    const iter = memo[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if ("assistant" === nextResult.role) {
        if (null != tmp3.in_reply_to) {
          value = repliedMessagesByIdResult.get(tmp3.in_reply_to);
          if (null != value) {
            let result = map.set(tmp3.render_id, tmp7);
          }
        }
      }
      continue;
    }
    return map;
  }, items59);
  const items60 = [memo];
  onJumpToReplied = obj7.useCallback((arg0) => {
    closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => id.id === closure_0);
    if (findIndexResult >= 0) {
      closure_47.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items60);
  const items61 = [bound, memo5];
  const callback17 = obj7.useCallback(() => {
    if (null != memo5) {
      closure_47.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items61);
  const callback18 = obj7.useCallback(() => {
    const current = closure_45.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      isNearBottomResult = conjureTranscriptScroll.isNearBottom(current);
    }
    if (isNearBottomResult) {
      closure_46.current = true;
    }
  }, []);
  obj7.useRef(false);
  obj7.useRef(false);
  closure_75 = obj7.useCallback((arg0) => {
    let tmp2 = arg0;
    if (arg0) {
      tmp2 = !ref17.current;
    }
    closure_73.current = tmp2;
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
  const items62 = [num];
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
  }, items62);
  obj7.useRef(false);
  const callback19 = obj7.useCallback(() => {
    closure_76.current = true;
  }, []);
  const callback20 = obj7.useCallback(() => {
    closure_76.current = false;
  }, []);
  const items63 = [projectId];
  const callback21 = obj7.useCallback(() => {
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
  const callback22 = obj7.useCallback((arg0, arg1) => {
    closure_46.current = true;
    React6(projectId, arg0, arg1);
  }, items63);
  const items64 = [projectId];
  const items65 = [projectId];
  const callback23 = obj7.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(projectId);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items64);
  let connectionLabelResult = null;
  const callback24 = obj7.useCallback(() => {
    metroImportDefault(projectId);
  }, items65);
  if ("open" !== stateFromStores9) {
    connectionLabelResult = tmp2(19396).connectionLabel(stateFromStores9);
    const tmp2Result47 = tmp2(19396);
  }
  const tmp20Result20 = stateFromStores1(obj7.useState(false), 2);
  const obj4 = { style: tmp.container, children: null };
  const conjureControlActive = projectId(15279).useConjureControlActive(projectId);
  const items66 = [c15(num(19430), { thinking: stateFromStores3, bleedBottom: num(1635)().bottom }), ,];
  const obj5 = { style: tmp.transcriptArea, onTouchEnd: callback21, onTouchCancel: callback20, children: null };
  const obj6 = { value: callback19, children: null };
  if (first2) {
    const obj8 = { clearance: tmp71, children: null };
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
    const tmp137 = closure_23;
    const tmp2Result49 = tmp2(1382);
    obj9.removeClippedSubviews = tmp2(1382).isIOS() && undefined;
    obj9.viewabilityConfig = memo8;
    obj9.onViewableItemsChanged = callback16;
    obj9.onScroll = callback14;
    obj9.onLayout = callback9;
    obj9.onScrollBeginDrag = callback12;
    obj9.onContentSizeChange = callback15;
    obj9.onStartReached = callback11;
    const tmp138 = tmp2(1382).isIOS() && undefined;
    let tmp139;
    if (tmp2Result50.isIOS()) {
      const obj10 = { top: num };
      tmp139 = obj10;
    }
    obj9.contentInset = tmp139;
    tmp2Result50 = tmp2(1382);
    let tmp135Result = null;
    if (!tmp2Result51.isIOS()) {
      tmp135Result = null;
      if (num > 0) {
        const obj11 = { style: null };
        const obj12 = { height: num };
        obj11.style = obj12;
        tmp135Result = tmp135(tmp134, obj11);
      }
    }
    obj9.ListHeaderComponent = tmp135Result;
    const items67 = [tmp.transcript, ,];
    tmp2Result51 = tmp2(1382);
    const isIOSResult = tmp2(1382).isIOS();
    let tmp142 = !isIOSResult;
    if (!isIOSResult) {
      const obj13 = { marginBottom: tmp71 - bound };
      tmp142 = obj13;
    }
    items67[1] = tmp142;
    let transcriptHidden = !tmp78;
    if (!tmp78) {
      transcriptHidden = tmp.transcriptHidden;
    }
    items67[2] = transcriptHidden;
    obj9.style = items67;
    const items68 = [tmp.transcriptContent];
    const obj14 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    items68[1] = obj14;
    obj9.contentContainerStyle = items68;
    obj9.data = memo;
    obj9.extraData = memo4;
    let AUTOSCROLL_THRESHOLD;
    if (!tmp96) {
      AUTOSCROLL_THRESHOLD = tmp2(19425).AUTOSCROLL_THRESHOLD;
    }
    const obj15 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    obj9.maintainVisibleContentPosition = obj15;
    obj9.keyExtractor = function keyExtractor(render_id) {
      return render_id.render_id;
    };
    const obj16 = { projectId, messages: memo, draftHasText: tmp41, onAskForIdeas: null, onShow: null };
    let tmp146;
    const tmp144 = onToggleChecklist;
    const tmp2Result52 = tmp2(1382);
    if (tmp56) {
      tmp146 = callback1;
    }
    const obj17 = { children: null };
    obj16.onAskForIdeas = tmp146;
    obj16.onShow = callback18;
    const items69 = [tmp135(tmp5(19433), obj16, projectId)];
    const obj18 = { projectId };
    items69[1] = tmp135(tmp2(19228).ConjureHostApprovalCards, obj18);
    obj17.children = items69;
    obj9.ListFooterComponent = tmp133(tmp144, obj17);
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
        obj.replied = closure_71.get(item.render_id);
        obj.onJumpToReplied = onJumpToReplied;
        let tmp13;
        if (canSend) {
          if (item.render_id === memo3) {
            tmp13 = closure_35;
          }
        }
        obj.onApprovePlan = tmp13;
        let tmp15;
        if (canSend) {
          tmp15 = closure_22;
        }
        obj.onPickIdea = tmp15;
        let tmp16;
        if (canSend) {
          tmp16 = closure_23;
        }
        obj.onAnswerClarification = tmp16;
        let tmp17 = null != item.clarification;
        if (tmp17) {
          tmp17 = item.clarification.id === memo1;
        }
        obj.clarificationLive = tmp17;
        let tmp19 = null != item.clarification;
        if (tmp19) {
          tmp19 = item.clarification.id === first;
        }
        obj.clarificationDismissed = tmp19;
        obj.onDismissClarification = onDismissClarification;
        const tmp4Result = conjureCardOverrides;
        let tmp21;
        if (!tmp4Result2.isIOS()) {
          tmp21 = closure_75;
        }
        obj.onCardInputFocusChange = tmp21;
        obj.canSend = canSend;
        let tmp22 = null != item.appBuildRequest;
        if (tmp22) {
          tmp22 = item.appBuildRequest.id === first1;
        }
        obj.appBuildRequestDismissed = tmp22;
        obj.onDismissAppBuildRequest = onDismissAppBuildRequest;
        let tmp24;
        if (!stateFromStores3) {
          tmp24 = dependencyMap;
        }
        obj.onRestoreVersion = tmp24;
        return colors(tmp3, obj);
      };
      obj8.children = tmp135(tmp2(7697).FlashList, obj9);
      let tmp135Result12 = tmp135(tmp137, obj8);
    } else {
      const obj19 = { style: tmp.placeholder, children: null };
      const intl4 = tmp2(1114).intl;
      if ("unavailable" === chatEmptyStateResult) {
        let AyiQEp = tmp5(4451).Td4Sf4;
      } else {
        AyiQEp = tmp5(4451).AyiQEp;
      }
      const obj20 = { variant: "body-sm/normal", color: "text-muted", children: intl4.string(AyiQEp) };
      obj19.children = tmp135(tmp2(5831).Text, obj20);
      tmp135(tmp134, obj19);
    }
    const tmp5Result = tmp5(19433);
  } else {
    const obj21 = { style: tmp.transcript };
    tmp135Result12 = tmp135(tmp134, obj21);
  }
  const items70 = [tmp135Result12, ,];
  let tmp135Result14 = null;
  if (tmp28) {
    const obj22 = { projectId };
    tmp135Result14 = tmp135(tmp5(19601), obj22);
  }
  items70[1] = tmp135Result14;
  let tmp135Result15 = null;
  if (null != tmp120) {
    const obj24 = {
      line: tmp120,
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
        retrySpokenLineResult = tmp2(19396).retrySpokenLine(stateFromStores5);
        const tmp2Result53 = tmp2(19396);
      }
    }
    obj24.spokenLine = retrySpokenLineResult;
    obj24.onJumpToActivity = callback17;
    obj24.bottom = tmp5(575).space.PX_12 + tmp71;
    obj24.todos = memo9;
    obj24.todosLive = checklistLiveResult;
    obj24.agents = memo10;
    tmp135Result15 = tmp135(tmp5(19603), obj24);
    const tmp5Result5 = tmp5(19603);
  }
  items70[2] = tmp135Result15;
  obj6.children = items70;
  obj5.children = closure_17(projectId(19229).ConjureCardTouchContext.Provider, obj6);
  items66[1] = c15(memo, obj5);
  const obj25 = { style: tmp.bottomStack, onLayout: callback3, children: null };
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
    queuedCount: null,
    queuedPreview: null,
  };
  let tmp154 = "loading" === chatEmptyStateResult;
  const tmp2Result48 = projectId(15279);
  if (tmp154) {
    tmp154 = 0 === memo.length;
  }
  obj26.recalling = tmp154;
  obj26.activity = stateFromStores7;
  obj26.projectUsage = stateFromStores8;
  obj26.connLabel = connectionLabelResult;
  obj26.controlling = conjureControlActive;
  obj26.connFailed = "failed" === stateFromStores9;
  obj26.thinkingOpen = tmp28;
  obj26.onToggleThinking = callback;
  obj26.queuedCount = conjureQueuedMessages.length;
  const tmp5Result6 = num(19604);
  obj26.queuedPreview = projectId(19404).queuedPreview(conjureQueuedMessages);
  const items71 = [c15(tmp5Result6, obj26), ,];
  if (null == visibleConjurePublishEval) {
    if (null == tmp8) {
      if (null == tmp6) {
        if (null == tmp7) {
          if (!tmp51) {
            const obj27 = { style: tmp.notices, children: null };
            let tmp135Result16 = null;
            if (null != visibleConjurePublishEval) {
              const obj28 = { style: tmp.notice, children: null };
              const obj29 = { pending: visibleConjurePublishEval };
              obj28.children = tmp135(tmp5(19609), obj29, visibleConjurePublishEval.publishTurnId);
              tmp135Result16 = tmp135(tmp134, obj28);
            }
            const items72 = [tmp135Result16, , , , , , ,];
            let tmp135Result17 = null;
            if (null != tmp8) {
              const obj30 = { style: tmp.notice, children: null };
              const obj31 = { type: "critical", role: "alert", message: tmp8.message, action: null };
              const obj32 = { text: tmp8.retry.text, onPress: tmp8.retry.onClick };
              obj31.action = obj32;
              obj30.children = tmp135(tmp2(8175).InlineNotice, obj31);
              tmp135Result17 = tmp135(tmp134, obj30);
            }
            items72[1] = tmp135Result17;
            let tmp135Result18 = null;
            if (null != tmp6) {
              const obj33 = { style: tmp.notice, children: null };
              ({ message: obj63.message, onDismiss: obj63.onDismiss } = tmp6);
              obj33.children = tmp135(tmp2(8175).InlineNotice, {
                type: "warning",
                role: "status",
                message: null,
                onDismiss: null,
              });
              tmp135Result18 = tmp135(tmp134, obj33);
              const obj34 = { type: "warning", role: "status", message: null, onDismiss: null };
            }
            items72[2] = tmp135Result18;
            let tmp135Result19 = null;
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
              obj35.children = tmp135(tmp2(8175).InlineNotice, obj36);
              tmp135Result19 = tmp135(tmp134, obj35);
            }
            items72[3] = tmp135Result19;
            let tmp135Result20 = null;
            if (null != tmp50.request) {
              const obj37 = { style: tmp.notice, children: null };
              const obj38 = {
                projectId,
                request: tmp50.request,
                canSend: tmp56,
                onDismiss: tmp50.close,
                onSent: callback2,
              };
              obj37.children = tmp135(tmp5(19586), obj38, tmp50.request.id);
              tmp135Result20 = tmp135(tmp134, obj37);
            }
            items72[4] = tmp135Result20;
            const obj39 = { projectId };
            items72[5] = tmp135(tmp5(19611), obj39);
            let tmp135Result21 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj40 = { style: tmp.notice, children: null };
              const obj41 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj70.ask, dismiss: obj70.onDismiss } = conjureSetupAskBar);
              obj40.children = tmp135(tmp5(19612), obj41);
              tmp135Result21 = tmp135(tmp134, obj40);
            }
            items72[6] = tmp135Result21;
            let tmp135Result22 = null;
            if (tmp51) {
              const obj42 = { style: tmp.notice, children: null };
              const obj43 = { bar: tmp43, canSend: null, onSendPrompt: null };
              let tmp163 = tmp56;
              if (tmp56) {
                tmp163 = !stateFromStores3;
              }
              obj43.canSend = tmp163;
              obj43.onSendPrompt = callback22;
              obj42.children = tmp135(tmp5(19613), obj43);
              tmp135Result22 = tmp135(tmp134, obj42);
              const tmp5Result7 = tmp5(19613);
            }
            items72[7] = tmp135Result22;
            obj27.children = items72;
            items71[1] = tmp133(tmp134, obj27);
            const obj44 = {
              projectId,
              canSend: tmp56,
              aiPaused: null,
              running: null,
              onSend: null,
              confirmBeforeSend: null,
              onInterrupt: null,
              onDraftHasTextChange: null,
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
            obj44.onSend = callback22;
            obj44.confirmBeforeSend = callback23;
            let tmp166;
            if (stateFromStores3) {
              tmp166 = callback24;
            }
            obj44.onInterrupt = tmp166;
            obj44.onDraftHasTextChange = tmp42;
            obj44.hidden = hidden;
            obj44.ref = projectId.composerRef;
            let open;
            if (null == tmp50.request) {
              open = tmp50.open;
            }
            obj44.onSendToOtherProjects = open;
            items71[2] = tmp135(tmp5(19614), obj44);
            obj25.children = items71;
            items66[2] = tmp133(tmp134, obj25);
            obj4.children = items66;
            return tmp133(tmp134, obj4);
          }
        }
      }
    }
  }
  const tmp2Result54 = projectId(19404);
}
