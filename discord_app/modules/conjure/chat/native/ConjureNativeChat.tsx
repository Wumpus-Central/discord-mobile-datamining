// discord_app/modules/conjure/chat/native/ConjureNativeChat.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef671 from "../../../../../_runtime/metro/00671__.js";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import LinearGradientDefault from "../../../../../_runtime/05789_LinearGradient.js";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import _modDef6924 from "../../../../../_runtime/metro/06924__.js";
import useKeyboardIsOpen from "../../../keyboard/native/useKeyboardIsOpen.tsx";
import conjureChatTurns from "../conjureChatTurns.tsx";
import conjurePublishCard from "../../publish/conjurePublishCard.tsx";
import conjureQueuedMessage from "../conjureQueuedMessage.tsx";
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
    tmp3 = gesture(_modDef6924, obj2);
  }
  return tmp3;
}
const View = fn(17).View;
let ConjureConnectionStore = fn(7858);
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
const createStyles = fn(5242);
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
  let memo2;
  set = undefined;
  let stateFromStores11;
  let memo3;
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
  let memo4;
  closure_35 = undefined;
  let joined;
  let memo6;
  let memo7;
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
  const tmp6 = num(19213)(projectId);
  let tmp7 = num(19214)(projectId);
  let tmp8 = num(19215)(projectId);
  let obj = projectId(504);
  const conjureRemixStartedAt = projectId(19215).useConjureRemixStartedAt(projectId);
  let obj2 = projectId(19215);
  const ackConjureProjectWhileViewing = projectId(7818).useAckConjureProjectWhileViewing(projectId, stateFromStores);
  let obj3 = projectId(7818);
  const items1 = [memo3];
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
  const items6 = [stateFromStores1];
  const memo1 = stateFromStores2.useMemo(() => conjureQueuedMessage.queuedUserMessages(stateFromStores1), items6);
  const obj6 = projectId(504);
  const items7 = [memo3];
  const items8 = [projectId];
  stateFromStores3 = projectId(504).useStateFromStores(items7, () => ConjureChatStore.isThinking(projectId), items8);
  const obj8 = projectId(504);
  const items9 = [memo3];
  const items10 = [projectId];
  const stateFromStores4 = projectId(504).useStateFromStores(
    items9,
    () => ConjureChatStore.isCompacting(projectId),
    items10,
  );
  const obj9 = projectId(504);
  const items11 = [memo3];
  const items12 = [projectId];
  const stateFromStores5 = projectId(504).useStateFromStores(
    items11,
    () => ConjureChatStore.isSaving(projectId),
    items12,
  );
  const obj10 = projectId(504);
  const items13 = [memo3];
  const items14 = [projectId];
  const stateFromStores6 = projectId(504).useStateFromStores(
    items13,
    () => ConjureChatStore.getThinkingActivity(projectId),
    items14,
  );
  const obj11 = projectId(504);
  const items15 = [memo3];
  const items16 = [projectId];
  const stateFromStores7 = projectId(504).useStateFromStores(
    items15,
    () => ConjureChatStore.getProjectUsage(projectId),
    items16,
  );
  const obj12 = projectId(504);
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
  const items17 = [projectId];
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
    items17,
  );
  if (stateFromStores3) {
    tmp26 = tmp20 === projectId;
  }
  let tmp19 = stateFromStores1(stateFromStores2.useState(null), 2);
  const items18 = [memo2];
  const items19 = [projectId];
  const stateFromStores8 = projectId(504).useStateFromStores(
    items18,
    () => ConjureConnectionStore.getConnState(projectId),
    items19,
  );
  const tmp2Result = projectId(504);
  const items20 = [memo3];
  const items21 = [projectId];
  stateFromStores9 = projectId(504).useStateFromStores(
    items20,
    () => ConjureChatStore.hasLoadedHistory(projectId),
    items21,
  );
  const tmp2Result16 = projectId(504);
  const items22 = [memo3];
  const items23 = [projectId];
  stateFromStores10 = projectId(504).useStateFromStores(
    items22,
    () => ConjureChatStore.isHistoryUnavailable(projectId),
    items23,
  );
  const tmp2Result17 = projectId(504);
  const chatEmptyStateResult = projectId(19218).chatEmptyState({
    historyLoaded: stateFromStores9,
    historyUnavailable: stateFromStores10,
    connState: stateFromStores8,
  });
  render_id = null;
  if (memo.length > 0) {
    render_id = memo[memo.length - 1].render_id;
  }
  const items24 = [memo];
  memo2 = obj7.useMemo(() => {
    const liveClarificationResult = ConjureClarification.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items24);
  const items25 = [memo];
  set = obj7.useMemo(() => ConjureTodoState.supersededChecklists(memo), items25);
  const tmp2Result18 = projectId(19218);
  const items26 = [stateFromStores11];
  const items27 = [projectId];
  stateFromStores11 = projectId(504).useStateFromStores(
    items26,
    () => {
      const settings = ConjureSettingsStore.getSettings(projectId);
      let secrets;
      if (settings != null) {
        secrets = settings.secrets;
      }
      return secrets;
    },
    items27,
  );
  const items28 = [memo, stateFromStores11];
  memo3 = obj7.useMemo(() => ConjureSecretRequestState.secretRequestStatuses(memo, stateFromStores11), items28);
  const tmp2Result19 = projectId(504);
  const conjureSetupAskBar = projectId(19224).useConjureSetupAskBar(projectId, memo);
  const tmp2Result20 = projectId(19224);
  [c14, c15] = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    _undefined2((get) => projectId(19228).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items29 = [memo];
  closure_17 = obj7.useMemo(() => conjurePendingPlan.planVersions(memo), items29);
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
    _undefined3((get) => projectId(19228).toggleConjureCard(get, closure_0, closure_1));
  }, []);
  const items30 = [memo];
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
    items30,
  );
  const items31 = [projectId];
  closure_22 = obj7.useCallback((implementation_prompt) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items31);
  const tmp18Result11 = stateFromStores1(
    obj7.useState(() => new Map()),
    2,
  );
  [tmp39, tmp40] = stateFromStores1(num(19232)(projectId), 2);
  const tmp18Result12 = stateFromStores1(num(19232)(projectId), 2);
  const visibleConjurePublishEval = projectId(10858).useVisibleConjurePublishEval(
    projectId,
    !hidden,
    stateFromStores3,
    tmp39,
  );
  const items32 = [projectId];
  const items33 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = util.intl;
    React6(projectId, intl.string(_modDef4381["t5CN3+"]));
  }, items32);
  closure_23 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt, {
      clarificationAnswers,
      attachments,
    });
  }, items33);
  const tmp2Result21 = projectId(10858);
  [c24, c25] = stateFromStores1(obj7.useState(null), 2);
  const tmp18Result14 = stateFromStores1(obj7.useState(null), 2);
  dismissedAppBuildRequestId = tmp18Result14[0];
  onDismissAppBuildRequest = tmp18Result14[1];
  const tmp46 = num(19234)(projectId);
  sent = tmp46.sent;
  const request = tmp46.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items34 = [id, sent];
  let tmp50 = tmp49;
  const callback2 = obj7.useCallback((arr) => {
    if (null != id) {
      sent(tmp);
    }
    const obj2 = { text: null, variant: "success" };
    const obj = ToastActionCreatorsDefault;
    obj2.text = ConjureAppBuildRequest.appBuildRequestSentToast(arr);
    obj.open("CONJURE_APP_BUILD_REQUEST_SENT", obj2);
  }, items34);
  if ("open" !== stateFromStores8) {
    tmp50 = "connecting" === stateFromStores8;
  }
  canSend = tmp50;
  const items35 = [memo];
  memo4 = obj7.useMemo(() => conjurePendingPlan.pendingPlanRenderId(memo), items35);
  ref = obj7.useRef(true);
  const effect = obj7.useEffect(() => {
    closure_32.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  obj7.useRef(null);
  const items36 = [projectId];
  const effect1 = obj7.useEffect(() => {
    closure_33.current = null;
  }, items36);
  const items37 = [tmp50, memo4];
  const effect2 = obj7.useEffect(() => {
    let tmp = closure_30;
    if (closure_30) {
      tmp = null != memo4;
    }
    if (!tmp) {
      closure_33.current = null;
    }
  }, items37);
  obj7.useRef({ canSend: tmp50, pendingPlanId: memo4, lastMessageKey: render_id, projectId });
  const items38 = [tmp50, memo4, render_id, projectId];
  const layoutEffect = obj7.useLayoutEffect(() => {
    closure_34.current = { canSend, pendingPlanId: memo4, lastMessageKey: render_id, projectId };
  }, items38);
  const items39 = [projectId];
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
  }, items39);
  const tmp18Result13 = stateFromStores1(obj7.useState(null), 2);
  joined = Array.from(memo3, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  }).join(",");
  const items40 = [tmp50, memo4, joined, dismissedAppBuildRequestId, memo2];
  const items41 = [memo];
  const memo5 = obj7.useMemo(
    () => ({
      canSend,
      pendingPlanId: memo4,
      secretStatusesKey: joined,
      dismissedAppBuildRequestId,
      liveClarificationId: memo2,
    }),
    items40,
  );
  memo6 = obj7.useMemo(() => {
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
  }, items41);
  const items42 = [memo, memo6];
  memo7 = obj7.useMemo(() => {
    let tmp2;
    if (null != memo6) {
      tmp2 = memo[tmp];
    }
    let timelineTree = null;
    if (null != tmp2) {
      timelineTree = ConjureTimelineTree.buildTimelineTree(tmp2.steps, { turnActive: true });
    }
    return timelineTree;
  }, items42);
  let tmp60 = null != memo7;
  if (tmp60) {
    tmp60 = memo7.steps.length > 0 || memo7.tasks.length > 0;
    const tmp61 = memo7.steps.length > 0 || memo7.tasks.length > 0;
  }
  const items43 = [memo7];
  let memo8 = obj7.useMemo(() => {
    let currentStepResult;
    if (null != memo7) {
      currentStepResult = ConjureTimelineTree.currentStep(tmp.steps);
    }
    let describeNodeResult = null;
    if (null != currentStepResult) {
      describeNodeResult = ConjureTimelineTree.describeNode(currentStepResult);
    }
    return describeNodeResult;
  }, items43);
  const arr = Array.from(memo3, (arg0) => {
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  [obj21, c39] = stateFromStores1(obj7.useState(null), 2);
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
  if (!tmp2Result22.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp65, 52);
  }
  ref = obj7.useRef(null);
  closure_45 = obj7.useRef(null);
  obj7.useRef(false);
  obj7.useRef(true);
  obj7.useRef(0);
  obj7.useRef(0);
  tmp2Result22 = projectId(1381);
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
  const items44 = [callback5, callback4];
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
  }, items44);
  let tmp76 = stateFromStores9;
  if (!stateFromStores9) {
    tmp76 = stateFromStores10;
  }
  stateFromStores10 = tmp76;
  const items45 = [memo.length, tmp76, callback6];
  const layoutEffect1 = obj7.useLayoutEffect(() => {
    closure_54.current = { rowCount: memo.length, historySettled: stateFromStores10 };
    closure_0 = requestAnimationFrame(callback6);
    return () => cancelAnimationFrame(closure_0);
  }, items45);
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
  const items46 = [projectId, callback8];
  const effect3 = obj7.useEffect(() => {
    closure_47.current = true;
    callback8();
  }, items46);
  const items47 = [stateFromStores9, callback8];
  const effect4 = obj7.useEffect(() => {
    if (stateFromStores9) {
      callback8();
    }
  }, items47);
  obj7.useRef(null);
  const items48 = [callback6];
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
  }, items48);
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
  const items49 = [projectId, stateFromStores1, memo, callback10];
  const effect5 = obj7.useEffect(() => {
    const takeArrivedPlanResult = projectId(19229).takeArrivedPlan(closure_61, projectId, stateFromStores1);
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
        tmp(19237);
      }
    }
    let obj = projectId(19229);
    tmp = projectId;
    tmp3 = projectId;
  }, items49);
  obj7.useRef(false);
  const items50 = [first1, callback4];
  const effect6 = obj7.useEffect(() => {
    if (first1) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback4, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items50);
  const items51 = [projectId];
  const callback11 = obj7.useCallback(() => {
    React5(projectId);
  }, items51);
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
  const items52 = [callback5, callback4, callback7, callback10, callback13];
  const items53 = [callback6, callback7, callback8, callback13];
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
  }, items52);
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
  }, items53);
  const items54 = [callback13];
  const memo9 = obj7.useMemo(() => ({ itemVisiblePercentThreshold: projectId(19238).MIN_VISIBLE_PERCENT }), []);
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
  }, items54);
  if (stateFromStores5) {
    const intl3 = tmp2(1113).intl;
    memo8 = intl3.string(tmp5(4381).mKK6wB);
  } else if (stateFromStores4) {
    const intl2 = tmp2(1113).intl;
    memo8 = intl2.string(tmp5(4381).xnCAaP);
  } else if (memo8 == null) {
    let intl = tmp2(1113).intl;
    memo8 = intl.string(tmp5(4381).L9EDub);
  }
  const items55 = [memo, memo6];
  let tmp105;
  const memo10 = obj7.useMemo(() => {
    if (null == memo6) {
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
  }, items55);
  if (null != memo6) {
    tmp105 = memo[memo6];
  }
  let checklistLiveResult = null == tmp105;
  if (!checklistLiveResult) {
    checklistLiveResult = tmp2(19221).checklistLive(tmp105);
    const tmp2Result23 = tmp2(19221);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp105) {
    conjureTurnStartedAtResult = tmp2(14612).conjureTurnStartedAt(tmp105);
    const tmp2Result24 = tmp2(14612);
  }
  const items56 = [memo7];
  let tmp109;
  const memo11 = obj7.useMemo(() => {
    if (null != memo7) {
      let runningTodoAgentsResult = ConjureTodoAgents.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items56);
  if (null != memo6) {
    let render_id2;
    if (memo[memo6] != null) {
      render_id2 = tmp110.render_id;
    }
    tmp109 = render_id2;
  }
  let tmp112 = null != tmp109;
  if (tmp112) {
    tmp112 = (null != obj21 && !obj21.has(tmp109)) || tmp98;
    const tmp113 = (null != obj21 && !obj21.has(tmp109)) || tmp98;
  }
  let tmp114 = null;
  if (stateFromStores3) {
    tmp114 = null;
    if (tmp60) {
      tmp114 = null;
      if (tmp112) {
        tmp114 = memo8;
      }
    }
  }
  const items57 = [bound, memo6, callback13];
  const effect7 = obj7.useEffect(() => {
    closure_68.current = memo6;
    closure_69.current = bound;
    closure_0 = requestAnimationFrame(callback13);
    return () => cancelAnimationFrame(closure_0);
  }, items57);
  const items58 = [memo];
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
  }, items58);
  const items59 = [memo];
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
  }, items59);
  const items60 = [bound, memo6];
  const callback17 = obj7.useCallback(() => {
    if (null != memo6) {
      closure_47.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items60);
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
  const items61 = [num];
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
  }, items61);
  obj7.useRef(false);
  const callback19 = obj7.useCallback(() => {
    closure_76.current = true;
  }, []);
  const callback20 = obj7.useCallback(() => {
    closure_76.current = false;
  }, []);
  const items62 = [projectId];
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
  const items63 = [projectId];
  const callback22 = obj7.useCallback((arg0, arg1) => {
    closure_46.current = true;
    React6(projectId, arg0, arg1);
  }, items62);
  let connectionLabelResult = null;
  const callback23 = obj7.useCallback(() => {
    metroImportDefault(projectId);
  }, items63);
  if ("open" !== stateFromStores8) {
    connectionLabelResult = tmp2(19241).connectionLabel(stateFromStores8);
    const tmp2Result25 = tmp2(19241);
  }
  const tmp18Result20 = stateFromStores1(obj7.useState(false), 2);
  const obj5 = { style: tmp.container, children: null };
  const conjureControlActive = projectId(15167).useConjureControlActive(projectId);
  const items64 = [c14(num(19242), { thinking: stateFromStores3, bleedBottom: num(1634)().bottom }), ,];
  const obj13 = { style: tmp.transcriptArea, onTouchEnd: callback21, onTouchCancel: callback20, children: null };
  const obj14 = { value: callback19, children: null };
  if (first1) {
    const obj15 = { clearance: tmp65, children: null };
    const obj16 = {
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
    const tmp2Result27 = tmp2(1381);
    obj16.removeClippedSubviews = tmp2(1381).isIOS() && undefined;
    obj16.viewabilityConfig = memo9;
    obj16.onViewableItemsChanged = callback16;
    obj16.onScroll = callback14;
    obj16.onLayout = callback9;
    obj16.onScrollBeginDrag = callback12;
    obj16.onContentSizeChange = callback15;
    obj16.onStartReached = callback11;
    const tmp131 = tmp2(1381).isIOS() && undefined;
    let tmp132;
    if (tmp2Result28.isIOS()) {
      const obj17 = { top: num };
      tmp132 = obj17;
    }
    obj16.contentInset = tmp132;
    tmp2Result28 = tmp2(1381);
    let tmp128Result = null;
    if (!tmp2Result29.isIOS()) {
      tmp128Result = null;
      if (num > 0) {
        const obj18 = { style: null };
        const obj19 = { height: num };
        obj18.style = obj19;
        tmp128Result = tmp128(tmp127, obj18);
      }
    }
    obj16.ListHeaderComponent = tmp128Result;
    const items65 = [tmp.transcript, ,];
    tmp2Result29 = tmp2(1381);
    const isIOSResult = tmp2(1381).isIOS();
    let tmp135 = !isIOSResult;
    if (!isIOSResult) {
      const obj20 = { marginBottom: tmp65 - bound };
      tmp135 = obj20;
    }
    items65[1] = tmp135;
    let transcriptHidden = !tmp72;
    if (!tmp72) {
      transcriptHidden = tmp.transcriptHidden;
    }
    items65[2] = transcriptHidden;
    obj16.style = items65;
    const items66 = [tmp.transcriptContent];
    const obj22 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    items66[1] = obj22;
    obj16.contentContainerStyle = items66;
    obj16.data = memo;
    obj16.extraData = memo5;
    let AUTOSCROLL_THRESHOLD;
    if (!tmp90) {
      AUTOSCROLL_THRESHOLD = tmp2(19237).AUTOSCROLL_THRESHOLD;
    }
    const obj23 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    obj16.maintainVisibleContentPosition = obj23;
    obj16.keyExtractor = function keyExtractor(render_id) {
      return render_id.render_id;
    };
    const obj24 = { projectId, messages: memo, draftHasText: tmp39, onAskForIdeas: null, onShow: null };
    let tmp139;
    const tmp137 = c15;
    const tmp2Result30 = tmp2(1381);
    if (tmp50) {
      tmp139 = callback1;
    }
    const obj25 = { children: null };
    obj24.onAskForIdeas = tmp139;
    obj24.onShow = callback18;
    const items67 = [tmp128(tmp5(19245), obj24, projectId)];
    const obj26 = { projectId };
    items67[1] = tmp128(tmp2(19089).ConjureHostApprovalCards, obj26);
    obj25.children = items67;
    obj16.ListFooterComponent = tmp126(tmp137, obj25);
    if ("loading" === chatEmptyStateResult) {
      obj16.ListEmptyComponent = null;
      obj16.renderItem = function renderItem(arg0) {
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
        let str = memo3.get(item.render_id);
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
          if (item.render_id === memo4) {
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
          tmp17 = item.clarification.id === memo2;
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
      obj15.children = tmp128(tmp2(7626).FlashList, obj16);
      let tmp128Result11 = tmp128(tmp130, obj15);
    } else {
      const obj27 = { style: tmp.placeholder, children: null };
      const intl4 = tmp2(1113).intl;
      if ("unavailable" === chatEmptyStateResult) {
        let AyiQEp = tmp5(4381).Td4Sf4;
      } else {
        AyiQEp = tmp5(4381).AyiQEp;
      }
      const obj28 = { variant: "body-sm/normal", color: "text-muted", children: intl4.string(AyiQEp) };
      obj27.children = tmp128(tmp2(5762).Text, obj28);
      tmp128(tmp127, obj27);
    }
    const tmp5Result = tmp5(19245);
  } else {
    const obj29 = { style: tmp.transcript };
    tmp128Result11 = tmp128(tmp127, obj29);
  }
  const items68 = [tmp128Result11, ,];
  let tmp128Result13 = null;
  if (tmp26) {
    const obj30 = { projectId };
    tmp128Result13 = tmp128(tmp5(19416), obj30);
  }
  items68[1] = tmp128Result13;
  let tmp128Result14 = null;
  if (null != tmp114) {
    const obj31 = {
      line: tmp114,
      onJumpToActivity: callback17,
      bottom: tmp5(575).space.PX_12 + tmp65,
      todos: memo10,
      todosLive: checklistLiveResult,
      agents: memo11,
    };
    tmp128Result14 = tmp128(tmp5(19418), obj31);
    const tmp5Result4 = tmp5(19418);
  }
  items68[2] = tmp128Result14;
  obj14.children = items68;
  obj13.children = onToggleChecklist(projectId(19090).ConjureCardTouchContext.Provider, obj14);
  items64[1] = c14(memo, obj13);
  const obj32 = { style: tmp.bottomStack, onLayout: callback3, children: null };
  const obj33 = {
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
  };
  let tmp146 = "loading" === chatEmptyStateResult;
  const tmp2Result26 = projectId(15167);
  if (tmp146) {
    tmp146 = 0 === memo.length;
  }
  obj33.recalling = tmp146;
  obj33.activity = stateFromStores6;
  obj33.projectUsage = stateFromStores7;
  obj33.connLabel = connectionLabelResult;
  obj33.controlling = conjureControlActive;
  obj33.connFailed = "failed" === stateFromStores8;
  obj33.thinkingOpen = tmp26;
  obj33.onToggleThinking = callback;
  obj33.queuedCount = memo1.length;
  const items69 = [c14(num(19419), obj33), ,];
  if (null == visibleConjurePublishEval) {
    if (null == tmp8) {
      if (null == tmp6) {
        if (null == tmp7) {
          const obj34 = { style: tmp.notices, children: null };
          let tmp128Result15 = null;
          if (null != visibleConjurePublishEval) {
            const obj35 = { style: tmp.notice, children: null };
            const obj36 = { pending: visibleConjurePublishEval };
            obj35.children = tmp128(tmp5(19424), obj36, visibleConjurePublishEval.publishTurnId);
            tmp128Result15 = tmp128(tmp127, obj35);
          }
          const items70 = [tmp128Result15, , , , ,];
          let tmp128Result16 = null;
          if (null != tmp8) {
            const obj37 = { style: tmp.notice, children: null };
            const obj38 = { type: "critical", role: "alert", message: tmp8.message, action: null };
            const obj39 = { text: tmp8.retry.text, onPress: tmp8.retry.onClick };
            obj38.action = obj39;
            obj37.children = tmp128(tmp2(8097).InlineNotice, obj38);
            tmp128Result16 = tmp128(tmp127, obj37);
          }
          items70[1] = tmp128Result16;
          let tmp128Result17 = null;
          if (null != tmp6) {
            const obj40 = { style: tmp.notice, children: null };
            ({ message: obj58.message, onDismiss: obj58.onDismiss } = tmp6);
            obj40.children = tmp128(tmp2(8097).InlineNotice, {
              type: "warning",
              role: "status",
              message: null,
              onDismiss: null,
            });
            tmp128Result17 = tmp128(tmp127, obj40);
            const obj41 = { type: "warning", role: "status", message: null, onDismiss: null };
          }
          items70[2] = tmp128Result17;
          let tmp128Result18 = null;
          if (null != tmp7) {
            const obj42 = { style: tmp.notice, children: null };
            let str3 = "warning";
            if (tmp7.blocked) {
              str3 = "critical";
            }
            const obj43 = { type: str3, role: null, message: null };
            let str4 = "status";
            if (tmp7.blocked) {
              str4 = "alert";
            }
            obj43.role = str4;
            obj43.message = tmp7.message;
            obj42.children = tmp128(tmp2(8097).InlineNotice, obj43);
            tmp128Result18 = tmp128(tmp127, obj42);
          }
          items70[3] = tmp128Result18;
          let tmp128Result19 = null;
          if (null != tmp46.request) {
            const obj44 = { style: tmp.notice, children: null };
            const obj45 = {
              projectId,
              request: tmp46.request,
              canSend: tmp50,
              onDismiss: tmp46.close,
              onSent: callback2,
            };
            obj44.children = tmp128(tmp5(19401), obj45, tmp46.request.id);
            tmp128Result19 = tmp128(tmp127, obj44);
          }
          items70[4] = tmp128Result19;
          let tmp128Result20 = null;
          if (null != conjureSetupAskBar.ask) {
            const obj46 = { style: tmp.notice, children: null };
            const obj47 = { projectId, ask: null, onDismiss: null };
            ({ ask: obj64.ask, dismiss: obj64.onDismiss } = conjureSetupAskBar);
            obj46.children = tmp128(tmp5(19426), obj47);
            tmp128Result20 = tmp128(tmp127, obj46);
          }
          items70[5] = tmp128Result20;
          obj34.children = items70;
          items69[1] = tmp126(tmp127, obj34);
          const obj48 = {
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
          obj48.aiPaused = true === blocked;
          obj48.running = stateFromStores3;
          obj48.onSend = callback22;
          let tmp155;
          if (stateFromStores3) {
            tmp155 = callback23;
          }
          obj48.onInterrupt = tmp155;
          obj48.onDraftHasTextChange = tmp40;
          obj48.hidden = hidden;
          let open;
          if (null == tmp46.request) {
            open = tmp46.open;
          }
          obj48.onSendToOtherProjects = open;
          items69[2] = tmp128(tmp5(19427), obj48);
          obj32.children = items69;
          items64[2] = tmp126(tmp127, obj32);
          obj5.children = items64;
          return tmp126(tmp127, obj5);
        }
      }
    }
  }
  const tmp5Result5 = num(19419);
}
