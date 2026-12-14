// discord_app/modules/conjure/chat/native/ConjureNativeChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05789_LinearGradient.js";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import _modDef6925 from "../../../../../_runtime/metro/06925__.js";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import conjureChatTurns from "../conjureChatTurns.tsx";
import conjurePublishCard from "../../publish/conjurePublishCard.tsx";
import ConjureClarification from "../../clarification/ConjureClarification.tsx";
import ConjureTodoState from "../../agent_activity/ConjureTodoState.tsx";
import ConjureTimelineTree from "../../agent_activity/ConjureTimelineTree.tsx";
import ConjureSecretRequestState from "../../secrets/ConjureSecretRequestState.tsx";
import conjureCardOverrides from "../conjureCardOverrides.tsx";
import conjurePendingPlan from "../../plan/conjurePendingPlan.tsx";
import ConjureChatGrouping from "../ConjureChatGrouping.tsx";
import conjureAttachmentDrafts from "../conjureAttachmentDrafts.tsx";
import ConjureAppBuildRequest from "../../app_build_request/ConjureAppBuildRequest.tsx";
import conjureTranscriptScroll from "../conjureTranscriptScroll.tsx";
import ConjureTodoAgents from "../../agent_activity/ConjureTodoAgents.tsx";
import ConjureRepliedMessage from "../ConjureRepliedMessage.tsx";
import ConjureMessageRowDefault from "ConjureMessageRow.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";
import ConjureSettingsStore from "../../settings/ConjureSettingsStore.tsx";
import ConjureChatStore from "../ConjureChatStore.tsx";

require = fn;
function TranscriptFade(children) {
  children = children.children;
  const tmp = closure_21();
  let tmp3 = children;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: null, children: null };
    const obj3 = { style: tmp.transcript, children: null };
    const obj4 = { style: tmp.maskSolid };
    items = [gesture(View, obj4), ,];
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = gesture(LinearGradientDefault, obj5);
    const obj6 = { style: null };
    const obj7 = { height: null };
    const _Math = Math;
    obj7.height = Math.max(0, children.clearance - 52);
    obj6.style = obj7;
    items[2] = gesture(View, obj6);
    obj3.children = items;
    obj2.maskElement = closure_1_16(View, obj3);
    obj2.children = children;
    tmp3 = gesture(_modDef6925, obj2);
  }
  return tmp3;
}
const View = fn(17).View;
let ConjureConnectionStore = fn(7863);
({
  interruptTurn: metroImportDefault,
  loadOlderHistory: closure_8,
  sendUserMessage: closure_9,
} = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const jsxProd = fn(21);
({ jsx: closure_14, Fragment: closure_15, jsxs: closure_16 } = jsxProd);
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = [BLACK, ,];
let obj = _modDef671(BLACK);
items[1] = _modDef671(BLACK).alpha(0.2).css();
items[2] = "transparent";
const locations = [0, 0.4, 1];
const start = { x: 0, y: 0 };
const end = { x: 0, y: 1 };
const createStyles = fn(5244);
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
let closure_21 = createStyles.createStyles(obj2);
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
  let stateFromStores3;
  let stateFromStores9;
  let render_id;
  let memo1;
  set = undefined;
  let stateFromStores11;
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
  c24 = undefined;
  c25 = undefined;
  let dismissedAppBuildRequestId;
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
  let first1;
  closure_42 = undefined;
  let bound;
  let ref;
  closure_45 = undefined;
  c50 = undefined;
  let callback4;
  closure_53 = undefined;
  let callback5;
  let callback6;
  let stateFromStores10;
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
  let tmp = closure_21();
  items = [stateFromStores3];
  const stateFromStores = projectId(504).useStateFromStores(items, () => "active" === stateFromStores3.getState(), []);
  const tmp6 = num(19276)(projectId);
  let tmp7 = num(19277)(projectId);
  let tmp8 = num(19278)(projectId);
  let obj = projectId(504);
  const conjureRemixStartedAt = projectId(19278).useConjureRemixStartedAt(projectId);
  let obj2 = projectId(19278);
  const ackConjureProjectWhileViewing = projectId(7820).useAckConjureProjectWhileViewing(projectId, stateFromStores);
  let obj3 = projectId(7820);
  const items1 = [memo2];
  const items2 = [projectId];
  const stateFromStores1 = projectId(504).useStateFromStores(
    items1,
    () => ConjureChatStore.getMessages(projectId),
    items2,
  );
  const obj4 = projectId(504);
  const items3 = [set];
  const items4 = [projectId];
  const stateFromStores2 = projectId(504).useStateFromStores(
    items3,
    () => ConjurePublishStatusStore.getPublishStatus(projectId),
    items4,
  );
  const obj7 = stateFromStores2;
  const items5 = [stateFromStores1, stateFromStores2];
  const memo = stateFromStores2.useMemo(
    () => conjurePublishCard.withLivePublishCard(stateFromStores1, stateFromStores2),
    items5,
  );
  const obj6 = projectId(504);
  const conjureQueuedMessages = projectId(19280).useConjureQueuedMessages(projectId);
  const obj8 = projectId(19280);
  const items6 = [memo2];
  const items7 = [projectId];
  stateFromStores3 = projectId(504).useStateFromStores(items6, () => ConjureChatStore.isThinking(projectId), items7);
  const obj9 = projectId(504);
  const items8 = [memo2];
  const items9 = [projectId];
  const stateFromStores4 = projectId(504).useStateFromStores(
    items8,
    () => ConjureChatStore.isCompacting(projectId),
    items9,
  );
  const obj10 = projectId(504);
  const items10 = [memo2];
  const items11 = [projectId];
  const stateFromStores5 = projectId(504).useStateFromStores(
    items10,
    () => ConjureChatStore.isSaving(projectId),
    items11,
  );
  const obj11 = projectId(504);
  const items12 = [memo2];
  const items13 = [projectId];
  const stateFromStores6 = projectId(504).useStateFromStores(
    items12,
    () => ConjureChatStore.getThinkingActivity(projectId),
    items13,
  );
  const obj12 = projectId(504);
  const items14 = [memo2];
  const items15 = [projectId];
  const stateFromStores7 = projectId(504).useStateFromStores(
    items14,
    () => ConjureChatStore.getProjectUsage(projectId),
    items15,
  );
  const obj13 = projectId(504);
  [tmp20, tmp21] = stateFromStores1(stateFromStores2.useState(null), 2);
  c7 = tmp21;
  let tmp22 = null == tmp20;
  if (!tmp22) {
    let tmp23 = stateFromStores3;
    if (stateFromStores3) {
      tmp23 = tmp20 === projectId;
    }
    tmp22 = tmp23;
  }
  if (!tmp22) {
    tmp21(null);
  }
  const items16 = [projectId];
  let tmp26 = stateFromStores3;
  const callback = obj7.useCallback(
    () =>
      _undefined((arg0) => {
        let tmp = null;
        if (arg0 !== projectId) {
          tmp = projectId;
        }
        return tmp;
      }),
    items16,
  );
  if (stateFromStores3) {
    tmp26 = tmp20 === projectId;
  }
  let tmp19 = stateFromStores1(stateFromStores2.useState(null), 2);
  const items17 = [memo1];
  const items18 = [projectId];
  const stateFromStores8 = projectId(504).useStateFromStores(
    items17,
    () => ConjureConnectionStore.getConnState(projectId),
    items18,
  );
  const tmp2Result = projectId(504);
  const items19 = [memo2];
  const items20 = [projectId];
  stateFromStores9 = projectId(504).useStateFromStores(
    items19,
    () => ConjureChatStore.hasLoadedHistory(projectId),
    items20,
  );
  const tmp2Result17 = projectId(504);
  const items21 = [memo2];
  const items22 = [projectId];
  stateFromStores10 = projectId(504).useStateFromStores(
    items21,
    () => ConjureChatStore.isHistoryUnavailable(projectId),
    items22,
  );
  const tmp2Result18 = projectId(504);
  const chatEmptyStateResult = projectId(19281).chatEmptyState({
    historyLoaded: stateFromStores9,
    historyUnavailable: stateFromStores10,
    connState: stateFromStores8,
  });
  render_id = null;
  if (memo.length > 0) {
    render_id = memo[memo.length - 1].render_id;
  }
  const items23 = [memo];
  memo1 = obj7.useMemo(() => {
    const liveClarificationResult = ConjureClarification.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items23);
  const items24 = [memo];
  set = obj7.useMemo(() => ConjureTodoState.supersededChecklists(memo), items24);
  const tmp2Result19 = projectId(19281);
  const items25 = [stateFromStores11];
  const items26 = [projectId];
  stateFromStores11 = projectId(504).useStateFromStores(
    items25,
    () => {
      const settings = ConjureSettingsStore.getSettings(projectId);
      let secrets;
      if (settings != null) {
        secrets = settings.secrets;
      }
      return secrets;
    },
    items26,
  );
  const items27 = [memo, stateFromStores11];
  memo2 = obj7.useMemo(() => ConjureSecretRequestState.secretRequestStatuses(memo, stateFromStores11), items27);
  const tmp2Result20 = projectId(504);
  const conjureSetupAskBar = projectId(19287).useConjureSetupAskBar(projectId, memo);
  const tmp2Result21 = projectId(19287);
  [c14, c15] = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined2((get) => projectId(19291).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items28 = [memo];
  closure_17 = obj7.useMemo(() => conjurePendingPlan.planVersions(memo), items28);
  const tmp18Result = stateFromStores1(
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
    _undefined3((get) => projectId(19291).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items29 = [memo];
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
    items29,
  );
  const items30 = [projectId];
  closure_22 = obj7.useCallback((implementation_prompt) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items30);
  const tmp18Result11 = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  [tmp39, tmp40] = stateFromStores1(num(19295)(projectId), 2);
  const tmp18Result12 = stateFromStores1(num(19295)(projectId), 2);
  const visibleConjurePublishEval = projectId(10872).useVisibleConjurePublishEval(
    projectId,
    !hidden,
    stateFromStores3,
    tmp39,
  );
  const items31 = [projectId];
  const items32 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = util.intl;
    React6(projectId, intl.string(_modDef4381["t5CN3+"]));
  }, items31);
  closure_23 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt, {
      clarificationAnswers,
      attachments,
    });
  }, items32);
  const tmp2Result22 = projectId(10872);
  [c24, c25] = stateFromStores1(obj7.useState(null), 2);
  const tmp18Result14 = stateFromStores1(obj7.useState(null), 2);
  dismissedAppBuildRequestId = tmp18Result14[0];
  onDismissAppBuildRequest = tmp18Result14[1];
  const tmp46 = num(19297)(projectId);
  sent = tmp46.sent;
  const request = tmp46.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items33 = [id, sent];
  let tmp50 = tmp49;
  const callback2 = obj7.useCallback((arr) => {
    if (null != id) {
      sent(tmp);
    }
    const obj2 = { text: null, variant: "success" };
    const obj = ToastActionCreatorsDefault;
    obj2.text = ConjureAppBuildRequest.appBuildRequestSentToast(arr);
    obj.open("CONJURE_APP_BUILD_REQUEST_SENT", obj2);
  }, items33);
  if ("open" !== stateFromStores8) {
    tmp50 = "connecting" === stateFromStores8;
  }
  canSend = tmp50;
  const items34 = [memo];
  memo3 = obj7.useMemo(() => conjurePendingPlan.pendingPlanRenderId(memo), items34);
  ref = obj7.useRef(true);
  const effect = obj7.useEffect(() => {
    closure_32.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  obj7.useRef(null);
  const items35 = [projectId];
  const effect1 = obj7.useEffect(() => {
    closure_33.current = null;
  }, items35);
  const items36 = [tmp50, memo3];
  const effect2 = obj7.useEffect(() => {
    let tmp = closure_30;
    if (closure_30) {
      tmp = null != memo3;
    }
    if (!tmp) {
      closure_33.current = null;
    }
  }, items36);
  obj7.useRef({ canSend: tmp50, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items37 = [tmp50, memo3, render_id, projectId];
  const layoutEffect = obj7.useLayoutEffect(() => {
    closure_34.current = { canSend, pendingPlanId: memo3, lastMessageKey: render_id, projectId };
  }, items37);
  const items38 = [projectId];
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
        conjureAttachmentDrafts.sendConjureCardReply(projectId, intl.string(_modDef4381.EMgIuY));
      }
      tmp7 = key === current.pendingPlanId && ref2.current.lastMessageKey === current.lastMessageKey;
    }
  }, items38);
  const tmp18Result13 = stateFromStores1(obj7.useState(null), 2);
  joined = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  }).join(",");
  const items39 = [tmp50, memo3, joined, dismissedAppBuildRequestId, memo1];
  const items40 = [memo];
  const memo4 = obj7.useMemo(
    () => ({
      canSend,
      pendingPlanId: memo3,
      secretStatusesKey: joined,
      dismissedAppBuildRequestId,
      liveClarificationId: memo1,
    }),
    items39,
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
  }, items40);
  const items41 = [memo, memo5];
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
  }, items41);
  let tmp60 = null != memo6;
  if (tmp60) {
    tmp60 = memo6.steps.length > 0 || memo6.tasks.length > 0;
    const tmp61 = memo6.steps.length > 0 || memo6.tasks.length > 0;
  }
  const items42 = [memo6];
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
  }, items42);
  const arr = Array.from(memo2, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  [obj22, c39] = stateFromStores1(obj7.useState(null), 2);
  const tmp18Result15 = stateFromStores1(obj7.useState(null), 2);
  [tmp65, c40] = stateFromStores1(obj7.useState(64), 2);
  const tmp18Result17 = stateFromStores1(obj7.useState(false), 2);
  first1 = tmp18Result17[0];
  closure_42 = tmp18Result17[1];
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
  const tmp18Result16 = stateFromStores1(obj7.useState(64), 2);
  bound = tmp65;
  if (!tmp2Result23.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp65, 52);
  }
  ref = obj7.useRef(null);
  closure_45 = obj7.useRef(null);
  obj7.useRef(false);
  obj7.useRef(true);
  obj7.useRef(0);
  obj7.useRef(0);
  tmp2Result23 = projectId(1381);
  [tmp72, c50] = stateFromStores1(obj7.useState(false), 2);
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
  const items43 = [callback5, callback4];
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
  }, items43);
  let tmp76 = stateFromStores9;
  if (!stateFromStores9) {
    tmp76 = stateFromStores10;
  }
  stateFromStores10 = tmp76;
  const items44 = [memo.length, tmp76, callback6];
  const layoutEffect1 = obj7.useLayoutEffect(() => {
    closure_54.current = { rowCount: memo.length, historySettled: stateFromStores10 };
    closure_0 = requestAnimationFrame(callback6);
    return () => cancelAnimationFrame(closure_0);
  }, items44);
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
  const items45 = [projectId, callback8];
  const effect3 = obj7.useEffect(() => {
    closure_47.current = true;
    callback8();
  }, items45);
  const items46 = [stateFromStores9, callback8];
  const effect4 = obj7.useEffect(() => {
    if (stateFromStores9) {
      callback8();
    }
  }, items46);
  obj7.useRef(null);
  const items47 = [callback6];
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
  }, items47);
  closure_61 = obj7.useRef(null);
  const tmp18Result18 = stateFromStores1(obj7.useState(false), 2);
  [tmp84, tmp85] = stateFromStores1(obj7.useState(null), 2);
  c62 = tmp85;
  if (tmp86) {
    tmp85(null);
  }
  obj7.useRef(null);
  obj7.useRef(false);
  callback10 = obj7.useCallback((current) => {
    closure_63.current = current;
    closure_64.current = false;
    _undefined7(current);
  }, []);
  let projectId1;
  if (tmp84 != null) {
    projectId1 = tmp84.projectId;
  }
  let tmp90 = projectId1 === projectId;
  if (tmp90) {
    const atResult = stateFromStores1.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp90 = tmp84.planId === render_id1;
  }
  const items48 = [projectId, stateFromStores1, memo, callback10];
  const effect5 = obj7.useEffect(() => {
    const takeArrivedPlanResult = projectId(19292).takeArrivedPlan(closure_61, projectId, stateFromStores1);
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
        tmp(19301);
      }
    }
    let obj = projectId(19292);
    tmp = projectId;
    tmp3 = projectId;
  }, items48);
  obj7.useRef(false);
  const items49 = [first1, callback4];
  const effect6 = obj7.useEffect(() => {
    if (first1) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback4, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items49);
  const items50 = [projectId];
  const callback11 = obj7.useCallback(() => {
    React5(projectId);
  }, items50);
  const callback12 = obj7.useCallback(() => {
    closure_47.current = false;
    closure_64.current = true;
    if (obj.getKeyboardIsOpen()) {
      ChatInputUtils.dismissKeyboard();
      const tmpResult = ChatInputUtils;
    }
    obj = useKeyboardIsOpen;
  }, []);
  const tmp18Result19 = stateFromStores1(obj7.useState(null), 2);
  tmp86 = null != tmp84 && tmp84.projectId !== projectId;
  [tmp98, c67] = stateFromStores1(obj7.useState(false), 2);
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
  const items51 = [callback5, callback4, callback7, callback10, callback13];
  const items52 = [callback6, callback7, callback8, callback13];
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
  }, items51);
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
  }, items52);
  const items53 = [callback13];
  const memo8 = obj7.useMemo(() => ({ itemVisiblePercentThreshold: projectId(19302).MIN_VISIBLE_PERCENT }), []);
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
  }, items53);
  if (stateFromStores5) {
    const intl3 = tmp2(1113).intl;
    memo7 = intl3.string(tmp5(4381).mKK6wB);
  } else if (stateFromStores4) {
    const intl2 = tmp2(1113).intl;
    memo7 = intl2.string(tmp5(4381).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1113).intl;
    memo7 = intl.string(tmp5(4381).L9EDub);
  }
  const items54 = [memo, memo5];
  let tmp105;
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
  }, items54);
  if (null != memo5) {
    tmp105 = memo[memo5];
  }
  let checklistLiveResult = null == tmp105;
  if (!checklistLiveResult) {
    checklistLiveResult = tmp2(19284).checklistLive(tmp105);
    const tmp2Result24 = tmp2(19284);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp105) {
    conjureTurnStartedAtResult = tmp2(14634).conjureTurnStartedAt(tmp105);
    const tmp2Result25 = tmp2(14634);
  }
  const items55 = [memo6];
  let tmp109;
  const memo10 = obj7.useMemo(() => {
    if (null != memo6) {
      let runningTodoAgentsResult = ConjureTodoAgents.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items55);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp110.render_id;
    }
    tmp109 = render_id2;
  }
  let tmp112 = null != tmp109;
  if (tmp112) {
    tmp112 = (null != obj22 && !obj22.has(tmp109)) || tmp98;
    const tmp113 = (null != obj22 && !obj22.has(tmp109)) || tmp98;
  }
  let tmp114 = null;
  if (stateFromStores3) {
    tmp114 = null;
    if (tmp60) {
      tmp114 = null;
      if (tmp112) {
        tmp114 = memo7;
      }
    }
  }
  const items56 = [bound, memo5, callback13];
  const effect7 = obj7.useEffect(() => {
    closure_68.current = memo5;
    closure_69.current = bound;
    closure_0 = requestAnimationFrame(callback13);
    return () => cancelAnimationFrame(closure_0);
  }, items56);
  const items57 = [memo];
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
  }, items57);
  const items58 = [memo];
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
  }, items58);
  const items59 = [bound, memo5];
  const callback17 = obj7.useCallback(() => {
    if (null != memo5) {
      closure_47.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items59);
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
  const items60 = [num];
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
  }, items60);
  obj7.useRef(false);
  const callback19 = obj7.useCallback(() => {
    closure_76.current = true;
  }, []);
  const callback20 = obj7.useCallback(() => {
    closure_76.current = false;
  }, []);
  const items61 = [projectId];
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
  const items62 = [projectId];
  const callback22 = obj7.useCallback((arg0, arg1) => {
    closure_46.current = true;
    React6(projectId, arg0, arg1);
  }, items61);
  let connectionLabelResult = null;
  const callback23 = obj7.useCallback(() => {
    metroImportDefault(projectId);
  }, items62);
  if ("open" !== stateFromStores8) {
    connectionLabelResult = tmp2(19305).connectionLabel(stateFromStores8);
    const tmp2Result26 = tmp2(19305);
  }
  const tmp18Result20 = stateFromStores1(obj7.useState(false), 2);
  const obj5 = { style: tmp.container, children: null };
  const conjureControlActive = projectId(15190).useConjureControlActive(projectId);
  const items63 = [c14(num(19306), { thinking: stateFromStores3, bleedBottom: num(1634)().bottom }), ,];
  const obj14 = { style: tmp.transcriptArea, onTouchEnd: callback21, onTouchCancel: callback20, children: null };
  const obj15 = { value: callback19, children: null };
  if (first1) {
    const obj16 = { clearance: tmp65, children: null };
    const obj17 = {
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
    const tmp130 = closure_22;
    const tmp2Result28 = tmp2(1381);
    obj17.removeClippedSubviews = tmp2(1381).isIOS() && undefined;
    obj17.viewabilityConfig = memo8;
    obj17.onViewableItemsChanged = callback16;
    obj17.onScroll = callback14;
    obj17.onLayout = callback9;
    obj17.onScrollBeginDrag = callback12;
    obj17.onContentSizeChange = callback15;
    obj17.onStartReached = callback11;
    const tmp131 = tmp2(1381).isIOS() && undefined;
    let tmp132;
    if (tmp2Result29.isIOS()) {
      const obj18 = { top: num };
      tmp132 = obj18;
    }
    obj17.contentInset = tmp132;
    tmp2Result29 = tmp2(1381);
    let tmp128Result = null;
    if (!tmp2Result30.isIOS()) {
      tmp128Result = null;
      if (num > 0) {
        const obj19 = { style: null };
        const obj20 = { height: num };
        obj19.style = obj20;
        tmp128Result = tmp128(tmp127, obj19);
      }
    }
    obj17.ListHeaderComponent = tmp128Result;
    const items64 = [tmp.transcript, ,];
    tmp2Result30 = tmp2(1381);
    const isIOSResult = tmp2(1381).isIOS();
    let tmp135 = !isIOSResult;
    if (!isIOSResult) {
      const obj21 = { marginBottom: tmp65 - bound };
      tmp135 = obj21;
    }
    items64[1] = tmp135;
    let transcriptHidden = !tmp72;
    if (!tmp72) {
      transcriptHidden = tmp.transcriptHidden;
    }
    items64[2] = transcriptHidden;
    obj17.style = items64;
    const items65 = [tmp.transcriptContent];
    const obj23 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    items65[1] = obj23;
    obj17.contentContainerStyle = items65;
    obj17.data = memo;
    obj17.extraData = memo4;
    let AUTOSCROLL_THRESHOLD;
    if (!tmp90) {
      AUTOSCROLL_THRESHOLD = tmp2(19301).AUTOSCROLL_THRESHOLD;
    }
    const obj24 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    obj17.maintainVisibleContentPosition = obj24;
    obj17.keyExtractor = function keyExtractor(render_id) {
      return render_id.render_id;
    };
    const obj25 = { projectId, messages: memo, draftHasText: tmp39, onAskForIdeas: null, onShow: null };
    let tmp139;
    const tmp137 = c15;
    const tmp2Result31 = tmp2(1381);
    if (tmp50) {
      tmp139 = callback1;
    }
    const obj26 = { children: null };
    obj25.onAskForIdeas = tmp139;
    obj25.onShow = callback18;
    const items66 = [tmp128(tmp5(19309), obj25, projectId)];
    const obj27 = { projectId };
    items66[1] = tmp128(tmp2(19143).ConjureHostApprovalCards, obj27);
    obj26.children = items66;
    obj17.ListFooterComponent = tmp126(tmp137, obj26);
    if ("loading" === chatEmptyStateResult) {
      obj17.ListEmptyComponent = null;
      obj17.renderItem = function renderItem(arg0) {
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
          tmp19 = item.clarification.id === c24;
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
          tmp22 = item.appBuildRequest.id === first;
        }
        obj.appBuildRequestDismissed = tmp22;
        obj.onDismissAppBuildRequest = onDismissAppBuildRequest;
        let tmp24;
        if (!stateFromStores3) {
          tmp24 = dependencyMap;
        }
        obj.onRestoreVersion = tmp24;
        return gesture(tmp3, obj);
      };
      obj16.children = tmp128(tmp2(7627).FlashList, obj17);
      let tmp128Result11 = tmp128(tmp130, obj16);
    } else {
      const obj28 = { style: tmp.placeholder, children: null };
      const intl4 = tmp2(1113).intl;
      if ("unavailable" === chatEmptyStateResult) {
        let AyiQEp = tmp5(4381).Td4Sf4;
      } else {
        AyiQEp = tmp5(4381).AyiQEp;
      }
      const obj29 = { variant: "body-sm/normal", color: "text-muted", children: intl4.string(AyiQEp) };
      obj28.children = tmp128(tmp2(5762).Text, obj29);
      tmp128(tmp127, obj28);
    }
    const tmp5Result = tmp5(19309);
  } else {
    const obj30 = { style: tmp.transcript };
    tmp128Result11 = tmp128(tmp127, obj30);
  }
  const items67 = [tmp128Result11, ,];
  let tmp128Result13 = null;
  if (tmp26) {
    const obj31 = { projectId };
    tmp128Result13 = tmp128(tmp5(19480), obj31);
  }
  items67[1] = tmp128Result13;
  let tmp128Result14 = null;
  if (null != tmp114) {
    const obj32 = {
      line: tmp114,
      onJumpToActivity: callback17,
      bottom: tmp5(575).space.PX_12 + tmp65,
      todos: memo9,
      todosLive: checklistLiveResult,
      agents: memo10,
    };
    tmp128Result14 = tmp128(tmp5(19482), obj32);
    const tmp5Result4 = tmp5(19482);
  }
  items67[2] = tmp128Result14;
  obj15.children = items67;
  obj14.children = onToggleChecklist(projectId(19144).ConjureCardTouchContext.Provider, obj15);
  items63[1] = c14(memo, obj14);
  const obj33 = { style: tmp.bottomStack, onLayout: callback3, children: null };
  const obj34 = {
    projectId,
    thinking: stateFromStores3,
    turnStartedAt: conjureTurnStartedAtResult,
    remixStartedAt: conjureRemixStartedAt,
    compacting: stateFromStores4,
    saving: stateFromStores5,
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
  let tmp146 = "loading" === chatEmptyStateResult;
  const tmp2Result27 = projectId(15190);
  if (tmp146) {
    tmp146 = 0 === memo.length;
  }
  obj34.recalling = tmp146;
  obj34.activity = stateFromStores6;
  obj34.projectUsage = stateFromStores7;
  obj34.connLabel = connectionLabelResult;
  obj34.controlling = conjureControlActive;
  obj34.connFailed = "failed" === stateFromStores8;
  obj34.thinkingOpen = tmp26;
  obj34.onToggleThinking = callback;
  obj34.queuedCount = conjureQueuedMessages.length;
  const tmp5Result5 = num(19483);
  obj34.queuedPreview = projectId(19280).queuedPreview(conjureQueuedMessages);
  const items68 = [c14(tmp5Result5, obj34), ,];
  if (null == visibleConjurePublishEval) {
    if (null == tmp8) {
      if (null == tmp6) {
        if (null == tmp7) {
          const obj35 = { style: tmp.notices, children: null };
          let tmp128Result15 = null;
          if (null != visibleConjurePublishEval) {
            const obj36 = { style: tmp.notice, children: null };
            const obj37 = { pending: visibleConjurePublishEval };
            obj36.children = tmp128(tmp5(19488), obj37, visibleConjurePublishEval.publishTurnId);
            tmp128Result15 = tmp128(tmp127, obj36);
          }
          const items69 = [tmp128Result15, , , , , ,];
          let tmp128Result16 = null;
          if (null != tmp8) {
            const obj38 = { style: tmp.notice, children: null };
            const obj39 = { type: "critical", role: "alert", message: tmp8.message, action: null };
            const obj40 = { text: tmp8.retry.text, onPress: tmp8.retry.onClick };
            obj39.action = obj40;
            obj38.children = tmp128(tmp2(8103).InlineNotice, obj39);
            tmp128Result16 = tmp128(tmp127, obj38);
          }
          items69[1] = tmp128Result16;
          let tmp128Result17 = null;
          if (null != tmp6) {
            const obj41 = { style: tmp.notice, children: null };
            ({ message: obj60.message, onDismiss: obj60.onDismiss } = tmp6);
            obj41.children = tmp128(tmp2(8103).InlineNotice, {
              type: "warning",
              role: "status",
              message: null,
              onDismiss: null,
            });
            tmp128Result17 = tmp128(tmp127, obj41);
            const obj42 = { type: "warning", role: "status", message: null, onDismiss: null };
          }
          items69[2] = tmp128Result17;
          let tmp128Result18 = null;
          if (null != tmp7) {
            const obj43 = { style: tmp.notice, children: null };
            let str3 = "warning";
            if (tmp7.blocked) {
              str3 = "critical";
            }
            const obj44 = { type: str3, role: null, message: null };
            let str4 = "status";
            if (tmp7.blocked) {
              str4 = "alert";
            }
            obj44.role = str4;
            obj44.message = tmp7.message;
            obj43.children = tmp128(tmp2(8103).InlineNotice, obj44);
            tmp128Result18 = tmp128(tmp127, obj43);
          }
          items69[3] = tmp128Result18;
          let tmp128Result19 = null;
          if (null != tmp46.request) {
            const obj45 = { style: tmp.notice, children: null };
            const obj46 = {
              projectId,
              request: tmp46.request,
              canSend: tmp50,
              onDismiss: tmp46.close,
              onSent: callback2,
            };
            obj45.children = tmp128(tmp5(19465), obj46, tmp46.request.id);
            tmp128Result19 = tmp128(tmp127, obj45);
          }
          items69[4] = tmp128Result19;
          const obj47 = { projectId };
          items69[5] = tmp128(tmp5(19490), obj47);
          let tmp128Result20 = null;
          if (null != conjureSetupAskBar.ask) {
            const obj48 = { style: tmp.notice, children: null };
            const obj49 = { projectId, ask: null, onDismiss: null };
            ({ ask: obj67.ask, dismiss: obj67.onDismiss } = conjureSetupAskBar);
            obj48.children = tmp128(tmp5(19491), obj49);
            tmp128Result20 = tmp128(tmp127, obj48);
          }
          items69[6] = tmp128Result20;
          obj35.children = items69;
          items68[1] = tmp126(tmp127, obj35);
          const obj50 = {
            projectId,
            canSend: tmp50,
            aiPaused: null,
            running: null,
            onSend: null,
            onInterrupt: null,
            onDraftHasTextChange: null,
            hidden: null,
            onSendToOtherProjects: null,
          };
          let blocked;
          if (tmp7 != null) {
            blocked = tmp7.blocked;
          }
          obj50.aiPaused = true === blocked;
          obj50.running = stateFromStores3;
          obj50.onSend = callback22;
          let tmp155;
          if (stateFromStores3) {
            tmp155 = callback23;
          }
          obj50.onInterrupt = tmp155;
          obj50.onDraftHasTextChange = tmp40;
          obj50.hidden = hidden;
          let open;
          if (null == tmp46.request) {
            open = tmp46.open;
          }
          obj50.onSendToOtherProjects = open;
          items68[2] = tmp128(tmp5(19492), obj50);
          obj33.children = items68;
          items63[2] = tmp126(tmp127, obj33);
          obj5.children = items63;
          return tmp126(tmp127, obj5);
        }
      }
    }
  }
  const tmp2Result32 = projectId(19280);
}
