// discord_app/modules/conjure/chat/native/ConjureMessageRow.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import conjureChatTurns from "../conjureChatTurns.tsx";
import ConjureTimelineTree from "../../agent_activity/ConjureTimelineTree.tsx";
import ConjureVersionRestoreConfirm from "../../history/native/ConjureVersionRestoreConfirm.tsx";
import ConjureNativeMarkdown from "ConjureNativeMarkdown.tsx";
import ConjureDesignFeedback from "../../design_feedback/ConjureDesignFeedback.tsx";
import conjureQueuedMessage from "../conjureQueuedMessage.tsx";
import conjureAttachmentDrafts from "../conjureAttachmentDrafts.tsx";
import ConjureTodoAgents from "../../agent_activity/ConjureTodoAgents.tsx";
import ConjureMessageActionSheet from "ConjureMessageActionSheet.tsx";
import ConjureChatRestore from "../../history/ConjureChatRestore.tsx";
import ConjureActivityBox from "../../agent_activity/native/ConjureActivityBox.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

const ConjureActivityBoxDefault = ConjureActivityBox;

require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj = {
  row: {
    position: "relative",
    paddingLeft: fn(19667).MESSAGE_CONTENT_INSET,
    paddingRight: fn(19667).MESSAGE_EDGE_INSET,
    paddingVertical: fn(19674).ROW_PAD,
    gap: fn(19674).BLOCK_GAP,
  },
  rowGroupStart: null,
  rowReplying: null,
  avatar: null,
  avatarUserReplying: null,
  spoken: null,
  avatarSpoken: null,
  avatarSpokenReplying: null,
  header: null,
  activityBox: null,
};
let obj3 = {
  position: "relative",
  paddingLeft: fn(19667).MESSAGE_CONTENT_INSET,
  paddingRight: fn(19667).MESSAGE_EDGE_INSET,
  paddingVertical: fn(19674).ROW_PAD,
  gap: fn(19674).BLOCK_GAP,
};
obj.rowGroupStart = { marginTop: fn(19674).GROUP_GAP };
let obj4 = { marginTop: fn(19674).GROUP_GAP };
obj.rowReplying = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
const rect = { position: "absolute", left: fn(19667).MESSAGE_EDGE_INSET, top: fn(19674).ROW_PAD };
obj.avatar = rect;
let obj6 = { top: null };
const sum = fn(19674).ROW_PAD + fn(19675).REPLY_PREVIEW_HEIGHT;
obj6.top = sum + fn(19674).BLOCK_GAP;
obj.avatarUserReplying = obj6;
let obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj.spoken = { position: "relative", gap: fn(19674).BLOCK_GAP };
const rect1 = { left: fn(19667).MESSAGE_EDGE_INSET - fn(19667).MESSAGE_CONTENT_INSET, top: 0 };
obj.avatarSpoken = rect1;
let obj7 = { position: "relative", gap: fn(19674).BLOCK_GAP };
obj.avatarSpokenReplying = { top: fn(19675).REPLY_PREVIEW_HEIGHT + fn(19674).BLOCK_GAP };
let obj8 = { top: fn(19675).REPLY_PREVIEW_HEIGHT + fn(19674).BLOCK_GAP };
obj.header = { marginBottom: -nativeDefault.space.PX_4 };
let obj9 = { marginBottom: -nativeDefault.space.PX_4 };
obj.activityBox = { marginLeft: -fn(19674).RAIL_INDENT };
let closure_10 = createStyles.createStyles(obj);
let obj10 = { marginLeft: -fn(19674).RAIL_INDENT };
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageRow.tsx");

export default noop.memo(function ConjureMessageRow(projectId) {
  projectId = projectId.projectId;
  let direct1 = projectId;
  const message = projectId.message;
  const groupStart = projectId.groupStart;
  ({ isNewest, checklistSuperseded } = projectId);
  ({ secretRequestStatus, onToggleChecklist } = projectId);
  const planSuperseded = projectId.planSuperseded;
  const onTogglePlan = projectId.onTogglePlan;
  const replies = projectId.replies;
  const onJumpToReplied = projectId.onJumpToReplied;
  const onReply = projectId.onReply;
  let flag = projectId.isReplyTarget;
  ({ first, checklistExpanded, planVersion, planExpanded } = projectId);
  if (flag === undefined) {
    flag = false;
  }
  ({
    onDismissClarification: closure_10,
    onCardInputFocusChange,
    canSend,
    onDismissAppBuildRequest: closure_11,
    onRestoreVersion,
  } = projectId);
  let trimmed;
  let user_id;
  let stateFromStores;
  let memo5;
  closure_20 = undefined;
  let result1;
  let restoreProposal;
  let clarification;
  let appBuildRequest;
  replyKey = undefined;
  c26 = undefined;
  let index;
  closure_28 = undefined;
  let open;
  function attribution(direct) {
    let avatarSpokenReplying = null != direct;
    let tmp4Result = null;
    if (avatarSpokenReplying) {
      const obj = { replied: direct, onJump: null };
      let fn;
      if (null != onJumpToReplied) {
        fn = () => onJumpToReplied(direct.id);
      }
      obj.onJump = fn;
      tmp4Result = replies(message(groupStart[8]), obj);
      const tmp7 = message(groupStart[8]);
    }
    items = [tmp4Result, ,];
    const items1 = [, ,];
    ({ avatar: arr2[0], avatarSpoken: arr2[1] } = spoken);
    if (avatarSpokenReplying) {
      avatarSpokenReplying = spoken.avatarSpokenReplying;
    }
    const obj2 = { children: null };
    items1[2] = avatarSpokenReplying;
    items[1] = replies(planSuperseded, { style: items1, children: replies(direct1(groupStart[24]).ConjureAvatar, {}) });
    const obj4 = {
      style: spoken.header,
      children: replies(direct1(groupStart[24]).ConjureHeader, { at: message.created_at }),
    };
    items[2] = replies(planSuperseded, obj4);
    obj2.children = items;
    return onJumpToReplied(onReply, obj2);
  }
  ({
    onApprovePlan,
    onPickIdea,
    onAnswerClarification,
    clarificationLive,
    clarificationDismissed,
    appBuildRequestDismissed,
  } = projectId);
  const tmp = closure_10();
  const spoken = tmp;
  items = [message];
  const memo = checklistSuperseded.useMemo(() => {
    const obj2 = { turnActive: null };
    const obj = ConjureTimelineTree;
    obj2.turnActive = !conjureChatTurns.turnSettled(message);
    return obj.buildTimelineTree(message.steps, obj2);
  }, items);
  let items1 = [message];
  const memo1 = checklistSuperseded.useMemo(() => {
    const obj2 = { turnActive: null };
    const obj = ConjureTimelineTree;
    obj2.turnActive = !conjureChatTurns.turnSettled(message);
    return obj.turnSegments(message.steps, obj2);
  }, items1);
  const items2 = [message];
  const memo2 = checklistSuperseded.useMemo(() => ConjureTimelineTree.latestTodos(message.steps), items2);
  const items3 = [memo];
  const items4 = [onToggleChecklist, message.render_id, checklistSuperseded];
  const memo3 = checklistSuperseded.useMemo(() => ConjureTodoAgents.runningTodoAgents(memo.tasks), items3);
  const items5 = [onTogglePlan, message.render_id, planSuperseded];
  const callback = checklistSuperseded.useCallback(
    () => onToggleChecklist(message.render_id, checklistSuperseded),
    items4,
  );
  const items6 = [message.content];
  const callback1 = checklistSuperseded.useCallback(() => onTogglePlan(message.render_id, planSuperseded), items5);
  const memo4 = checklistSuperseded.useMemo(
    () => ConjureDesignFeedback.parseConjureDesignRemark(message.content),
    items6,
  );
  let body;
  if (memo4 != null) {
    body = memo4.body;
  }
  if (body == null) {
    body = message.content;
  }
  trimmed = body.trim();
  const tmp12 = groupStart;
  const conjureMentionNames = direct1(groupStart[13]).useConjureMentionNames(trimmed);
  if ("user" === message.role) {
    let result = tmp11(tmp12[14]).withoutInlineFileMentions(message.attachments, message.content);
    const tmp11Result = tmp11(tmp12[14]);
  } else {
    result = message.attachments;
  }
  let tmp14 = null;
  if (null != result) {
    tmp14 = null;
    if (result.length > 0) {
      tmp14 = result;
    }
  }
  const items7 = [tmp.row, ,];
  let rowGroupStart = groupStart;
  if (groupStart) {
    rowGroupStart = !first;
  }
  if (rowGroupStart) {
    rowGroupStart = tmp.rowGroupStart;
  }
  items7[1] = rowGroupStart;
  if (flag) {
    flag = tmp.rowReplying;
  }
  items7[2] = flag;
  user_id = undefined;
  if ("user" === message.role) {
    user_id = message.user_id;
  }
  let obj2 = direct1(groupStart[13]);
  const items8 = [onTogglePlan];
  stateFromStores = direct1(tmp12[15]).useStateFromStores(items8, () => {
    const currentUser = onTogglePlan.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items9 = [message, onRestoreVersion];
  memo5 = checklistSuperseded.useMemo(() => {
    let turnRestoreEntryResult = null;
    if (null != onRestoreVersion) {
      turnRestoreEntryResult = ConjureChatRestore.turnRestoreEntry(message);
    }
    return turnRestoreEntryResult;
  }, items9);
  const tmp19 = message(tmp12[17])(projectId, message);
  closure_20 = tmp19;
  result1 = null != onReply;
  const tmp11Result11 = direct1(tmp12[15]);
  if (result1) {
    result1 = tmp11(tmp12[19]).canReplyToConjureMessage(message);
    const tmp11Result12 = tmp11(tmp12[19]);
  }
  const items10 = [
    trimmed,
    user_id,
    result1,
    onReply,
    projectId,
    message,
    stateFromStores,
    memo5,
    onRestoreVersion,
    tmp19,
  ];
  const callback2 = checklistSuperseded.useCallback(() => {
    const obj2 = {
      content: trimmed,
      userId: user_id,
      onReply: null,
      onQueuedAction: null,
      onRestoreVersion: null,
      onViewTrace: null,
    };
    let fn;
    if (result1) {
      fn = () => onReply(direct1(groupStart[19]).repliedMessageFromChatMessage(message));
    }
    obj2.onReply = fn;
    const obj = ConjureMessageActionSheet;
    obj2.onQueuedAction = conjureQueuedMessage.queuedMessageActionHandler(direct1, message, stateFromStores);
    let fn2;
    if (null != memo5) {
      if (null != onRestoreVersion) {
        fn2 = () =>
          direct1(groupStart[22]).confirmRestoreVersion({
            onConfirm() {
              return closure_1_12(closure_1_19);
            },
          });
      }
    }
    obj2.onRestoreVersion = fn2;
    let fn3;
    if (null != closure_20) {
      fn3 = () => direct1(groupStart[23]).requestConjureTrace(closure_1_0, closure_1_20);
    }
    obj2.onViewTrace = fn3;
    return obj.showConjureMessageActions(obj2);
  }, items10);
  if (!result1) {
    if ("" === trimmed) {
      if (null == user_id) {
        if ("user" === message.role) {
          if ("" === trimmed) {
            if (null == memo4) {
              if (null == tmp14) {
                return null;
              }
            }
          }
          direct1 = undefined;
          if (replies != null) {
            direct1 = replies.direct;
          }
          let obj3 = { style: items7, onLongPress: tmp23, accessible: false, children: null };
          let tmp112Result = null;
          if (null != direct1) {
            let obj4 = { replied: direct1, onJump: null };
            let fn4;
            if (null != onJumpToReplied) {
              fn4 = () => onJumpToReplied(direct.id);
            }
            obj4.onJump = fn4;
            tmp112Result = replies(tmp18(tmp12[8]), obj4);
            const tmp18Result = tmp18(tmp12[8]);
          }
          const items11 = [tmp112Result, , , , ,];
          if (groupStart) {
            const items12 = [tmp.avatar];
            let avatarUserReplying = tmp108;
            if (tmp108) {
              avatarUserReplying = tmp.avatarUserReplying;
            }
            const obj5 = { style: null, children: null };
            items12[1] = avatarUserReplying;
            obj5.style = items12;
            const obj6 = { userId: message.user_id };
            obj5.children = replies(tmp11(tmp12[24]).ConjureUserAvatar, obj6);
            let tmp115Result = tmp115(planSuperseded, obj5);
          } else {
            tmp115Result = null;
          }
          items11[1] = tmp115Result;
          if (groupStart) {
            const obj7 = { style: tmp.header, children: null };
            ({ user_id: obj51.userId, created_at: obj51.at } = message);
            obj7.children = replies(tmp11(tmp12[24]).ConjureUserHeader, { userId: null, at: null });
            let tmp117 = replies(planSuperseded, obj7);
            const obj8 = { userId: null, at: null };
          } else {
            tmp117 = null;
          }
          items11[2] = tmp117;
          if ("" !== trimmed) {
            let combined;
            if (!groupStart) {
              const intl3 = tmp11(tmp12[26]).intl;
              const _HermesInternal = HermesInternal;
              combined = "" + intl3.string(tmp11(tmp12[26]).t.KD6OJJ) + ": " + conjureMentionNames;
            }
            const obj9 = {
              variant: "body-md/normal",
              color: "text-default",
              accessibilityLabel: combined,
              children: null,
            };
            let tmp124 = null;
            if (null != memo4) {
              const obj10 = { label: memo4.label, variant: "body-md/medium" };
              tmp124 = replies(tmp18(tmp12[27]), obj10);
            }
            const items13 = [tmp124, ,];
            let str9 = null;
            if (null != memo4) {
              str9 = null;
              if (tmp120) {
                str9 = " ";
              }
            }
            items13[1] = str9;
            const obj11 = { text: trimmed, variant: "body-md/normal" };
            items13[2] = replies(tmp18(tmp12[28]), obj11);
            obj9.children = items13;
            let tmp109Result = tmp109(tmp11(tmp12[25]).Text, obj9);
          } else {
            tmp109Result = null;
          }
          items11[3] = tmp109Result;
          let tmp127 = null;
          if (null != tmp14) {
            const obj12 = { projectId, attachments: tmp14 };
            tmp127 = replies(tmp18(tmp12[29]), obj12);
          }
          items11[4] = tmp127;
          let tmp129 = null;
          if (null != message.agentReaction) {
            const obj13 = { reaction: message.agentReaction };
            tmp129 = replies(tmp18(tmp12[30]), obj13);
          }
          items11[5] = tmp129;
          obj3.children = items11;
          return onJumpToReplied(onToggleChecklist, obj3);
        } else {
          if ("project_event" === message.kind) {
            if (null != message.projectEvent) {
              const obj14 = { style: items7, children: null };
              const obj15 = { projectId, askId: null, event: null, canSend: null, onInputFocusChange: null };
              ({ id: obj45.askId, projectEvent: obj45.event } = message);
              obj15.canSend = canSend;
              obj15.onInputFocusChange = onCardInputFocusChange;
              obj14.children = replies(tmp18(tmp12[31]), obj15);
              return replies(planSuperseded, obj14);
            }
          }
          if ("publish_notice" === message.kind) {
            if (null != message.publishNotice) {
              const obj16 = { style: items7, children: null };
              const obj17 = { projectId, notice: message.publishNotice };
              obj16.children = replies(tmp18(tmp12[32]), obj17);
              return replies(planSuperseded, obj16);
            }
          }
          if (true === message.interrupted) {
            const obj18 = { style: items7, children: null };
            const obj19 = { style: tmp.activityBox, children: null };
            const obj20 = { line: null, live: false, settled: true, inGutter: true, glyph: null };
            const intl2 = tmp11(tmp12[26]).intl;
            obj20.line = intl2.string(tmp18(tmp12[33]).oOmBdX);
            const obj21 = { size: "refresh_sm", color: tmp18(tmp12[7]).colors.TEXT_MUTED };
            obj20.glyph = replies(tmp11(tmp12[34]).StopIcon, obj21);
            obj19.children = replies(tmp18(tmp12[5]), obj20);
            obj18.children = replies(planSuperseded, obj19);
            return replies(planSuperseded, obj18);
          } else {
            let proposal;
            if ("proposal" === message.kind) {
              proposal = message.proposal;
            }
            const turnSettledResult = tmp11(tmp12[10]).turnSettled(message);
            let ideas = null;
            if (turnSettledResult) {
              ideas = null;
              if (null != message.ideas) {
                ideas = null;
                if (message.ideas.length > 0) {
                  ideas = message.ideas;
                }
              }
            }
            let tmp27 = null;
            if (turnSettledResult) {
              let publishCta = message.publishCta;
              if (publishCta == null) {
                publishCta = null;
              }
              tmp27 = publishCta;
            }
            let tmp29 = null;
            if (turnSettledResult) {
              let secretRequest = message.secretRequest;
              if (secretRequest == null) {
                secretRequest = null;
              }
              tmp29 = secretRequest;
            }
            if ("open" === secretRequestStatus) {
              const tmp11Result14 = tmp11(tmp12[35]);
              const tmp31 = tmp11(tmp12[35]).activeAwaitingUser(message, isNewest);
              const activeAwaitingUserResult = tmp11(tmp12[35]).activeAwaitingUser(message, isNewest);
            }
            let tmp33 = null;
            if (turnSettledResult) {
              tmp33 = null;
              if (tmp20) {
                let settingsRequest = message.settingsRequest;
                if (settingsRequest == null) {
                  settingsRequest = null;
                }
                tmp33 = settingsRequest;
              }
            }
            restoreProposal = message.restoreProposal;
            if (restoreProposal == null) {
              restoreProposal = null;
            }
            let prop = message.publishScheduleProposal;
            if (prop == null) {
              prop = null;
            }
            let tmp37 = null;
            if (turnSettledResult) {
              let serverChange = message.serverChange;
              if (serverChange == null) {
                serverChange = null;
              }
              tmp37 = serverChange;
            }
            let tmp39 = null;
            if (turnSettledResult) {
              let discordAccessRequest = message.discordAccessRequest;
              if (discordAccessRequest == null) {
                discordAccessRequest = null;
              }
              tmp39 = discordAccessRequest;
            }
            clarification = null;
            if (clarificationLive) {
              clarification = null;
              if (!clarificationDismissed) {
                clarification = null;
                if (null != message.clarification) {
                  clarification = message.clarification;
                }
              }
            }
            let tmp42 = null;
            if (isNewest) {
              tmp42 = null;
              if (turnSettledResult) {
                tmp42 = null;
                if (!appBuildRequestDismissed) {
                  appBuildRequest = message.appBuildRequest;
                  if (appBuildRequest == null) {
                    appBuildRequest = null;
                  }
                  tmp42 = appBuildRequest;
                }
              }
            }
            appBuildRequest = tmp42;
            let items16 = memo2;
            if (memo2 == null) {
              let todos = null;
              if (null != message.todos) {
                todos = null;
                if (message.todos.length > 0) {
                  todos = message.todos;
                }
              }
              items16 = todos;
            }
            if (null == items16) {
              if (null != message.provisionalTodo) {
                if ("" !== message.provisionalTodo) {
                  const provisionalTodo = message.provisionalTodo;
                }
              }
            }
            const tmp11Result13 = tmp11(tmp12[10]);
            const obj22 = {
              steps: message.steps,
              content: trimmed,
              hasProposal: null != proposal,
              hasLiveClarification: null != clarification,
              hasAttachments: null != tmp14,
            };
            const turnPresentation = tmp11(tmp12[36]).resolveTurnPresentation(obj22);
            ({ showsClosingMessage, replyKey } = turnPresentation);
            let tmp46 = memo.steps.length > 0;
            if (!tmp46) {
              tmp46 = memo.tasks.length > 0;
            }
            if (!tmp46) {
              if (0 === turnPresentation.streamed.length) {
                if ("" === trimmed) {
                  if (null == proposal) {
                    if (null == ideas) {
                      if (null == items16) {
                        if (null == provisionalTodo) {
                          if (null == tmp29) {
                            if (null == tmp33) {
                              if (null == tmp14) {
                                if (null == clarification) {
                                  if (null == restoreProposal) {
                                    if (null == prop) {
                                      if (null == tmp37) {
                                        if (null == tmp39) {
                                          if (null == tmp42) {
                                            if (null == tmp27) {
                                              return null;
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            const tmp11Result15 = tmp11(tmp12[36]);
            const turnLeadsWithStretchResult = tmp11(tmp12[36]).turnLeadsWithStretch(tmp46, turnPresentation);
            c26 = turnLeadsWithStretchResult;
            const found = memo1.filter((hasWork) => hasWork.hasWork);
            const atResult = found.at(-1);
            index = undefined;
            if (atResult != null) {
              index = atResult.index;
            }
            const tmp11Result16 = tmp11(tmp12[36]);
            const tmp50 = !tmp11(tmp12[10]).turnSettled(message);
            closure_28 = tmp50;
            const tmp11Result17 = tmp11(tmp12[10]);
            const obj23 = { turnActive: tmp50 };
            open = tmp11(tmp12[9]).turnLifecycle(memo1, obj23).open;
            if (null != replyKey) {
              value = undefined;
              if (replies != null) {
                let prose = replies.prose;
                if (prose != null) {
                  value = prose.get(replyKey);
                }
              }
              let direct = value;
            } else if (replies != null) {
              direct = replies.direct;
            }
            const obj24 = { style: items7, onLongPress: tmp23, accessible: false, children: null };
            let tmp54 = null;
            if (turnLeadsWithStretchResult) {
              tmp54 = null;
              if (groupStart) {
                const first1 = memo1[0];
                let prose1;
                if (first1 != null) {
                  prose1 = first1.prose;
                }
                if (null == prose1) {
                  const obj25 = { style: tmp.spoken, children: attribution() };
                  tmp54 = replies(planSuperseded, obj25);
                } else {
                  tmp54 = null;
                }
              }
            }
            const items14 = [
              tmp54,
              memo1.map((key, index) => {
                if (replies != null) {
                  const prose = replies.prose;
                  if (prose != null) {
                    value = prose.get(key.key);
                  }
                }
                let tmp2Result = null;
                if (null != key.prose) {
                  tmp2Result = null;
                  if (key.prose.key !== replyKey) {
                    const obj2 = { style: spoken.spoken, children: null };
                    if (0 !== index) {
                      let tmp6 = null;
                      items = [tmp6];
                      const obj = { source: key.prose.content, streaming: null };
                      let tmp11 = closure_28;
                      if (closure_28) {
                        tmp11 = index === memo1.length - 1;
                      }
                      if (tmp11) {
                        tmp11 = !key.hasWork;
                      }
                      obj.streaming = tmp11;
                      items[1] = metroImportDefault(ConjureNativeMarkdown.ConjureRevealedMarkdown, obj);
                      obj2.children = items;
                      tmp2Result = React5(tmp26, obj2);
                    }
                    tmp6 = attribution(value);
                  }
                }
                const children = [tmp2Result];
                let tmp14Result = null;
                if (key.hasWork) {
                  const obj4 = { projectId: direct1, tree: null, turnActive: null, besideAvatar: null };
                  const tmp17 = ConjureActivityBoxDefault;
                  obj4.tree = ConjureActivityBox.stretchOf(memo, key.index, key.index === index);
                  obj4.turnActive = key.index === open;
                  let tmp23 = c26;
                  if (c26) {
                    tmp23 = groupStart;
                  }
                  if (tmp23) {
                    tmp23 = 0 === index;
                  }
                  if (tmp23) {
                    let tmp24 = null == key.prose;
                    if (!tmp24) {
                      tmp24 = key.prose.key === replyKey;
                    }
                    tmp23 = tmp24;
                  }
                  obj4.besideAvatar = tmp23;
                  tmp14Result = metroImportDefault(tmp17, obj4);
                }
                children[1] = tmp14Result;
                return React5(noop.Fragment, { children }, key.key);
              }),
              ,
            ];
            if (!showsClosingMessage) {
              if (null == proposal) {
                if (null == clarification) {
                  if (null == restoreProposal) {
                    if (null == prop) {
                      if (null == tmp37) {
                        if (null == tmp39) {
                          if (null == tmp42) {
                            if (null == ideas) {
                              if (null == tmp29) {
                                if (null == tmp33) {
                                  if (null == tmp14) {
                                    if (null == items16) {
                                      if (null == provisionalTodo) {
                                        let tmp52Result = null;
                                      }
                                      items14[2] = tmp52Result;
                                      let tmp97 = null;
                                      if (null != tmp31) {
                                        const obj26 = { style: tmp.spoken, children: null };
                                        const obj27 = {
                                          variant: "body-xs/normal",
                                          color: "text-muted",
                                          children: null,
                                        };
                                        const intl = tmp11(tmp12[26]).intl;
                                        obj27.children = intl.string(tmp18(tmp12[33]).YR8A2v);
                                        obj26.children = replies(tmp11(tmp12[25]).Text, obj27);
                                        tmp97 = replies(planSuperseded, obj26);
                                      }
                                      items14[3] = tmp97;
                                      obj24.children = items14;
                                      return tmp52(onToggleChecklist, obj24);
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            const obj28 = { style: tmp.spoken, children: null };
            if (!groupStart) {
              let attributionResult = null;
              const items15 = [attributionResult, , , , , , , , , , , , , , ,];
              let tmp62 = null;
              if (showsClosingMessage) {
                const obj29 = { source: turnPresentation.closingContent };
                tmp62 = replies(tmp18(tmp12[37]), obj29);
              }
              items15[1] = tmp62;
              let tmp64 = null;
              if ("side_reply" === message.kind) {
                tmp64 = null;
                if (null == message.in_reply_to) {
                  const obj30 = {
                    variant: "body-xs/normal",
                    color: "text-muted",
                    children: tmp11(tmp12[39]).midTurnCaption(message.acknowledges),
                  };
                  tmp64 = replies(tmp11(tmp12[25]).Text, obj30);
                  const tmp11Result19 = tmp11(tmp12[39]);
                }
              }
              items15[2] = tmp64;
              let tmp66 = null;
              if (null != tmp14) {
                const obj31 = { projectId, attachments: tmp14 };
                tmp66 = replies(tmp18(tmp12[29]), obj31);
              }
              items15[3] = tmp66;
              if (null != items16) {
                const tmp18Result8 = tmp18(tmp12[40]);
                if (items16 == null) {
                  items16 = [];
                }
                const obj32 = { children: null };
                const obj33 = {
                  todos: items16,
                  provisional: provisionalTodo,
                  agents: memo3,
                  live: null,
                  superseded: null,
                  expanded: null,
                  onToggleExpanded: null,
                };
                const tmp18Result9 = tmp18(tmp12[41]);
                obj33.live = tmp11(tmp12[42]).checklistLive(message);
                obj33.superseded = checklistSuperseded;
                obj33.expanded = checklistExpanded;
                obj33.onToggleExpanded = callback;
                obj32.children = replies(tmp18Result9, obj33);
                let tmp69Result = tmp69(tmp18Result8, obj32);
                const tmp11Result20 = tmp11(tmp12[42]);
              } else {
                tmp69Result = null;
              }
              items15[4] = tmp69Result;
              let tmp72 = null;
              if (null != proposal) {
                const obj34 = {
                  projectId,
                  proposal,
                  version: planVersion,
                  superseded: planSuperseded,
                  expanded: planExpanded,
                  onToggleExpanded: callback1,
                  onApprove: onApprovePlan,
                };
                tmp72 = replies(tmp18(tmp12[43]), obj34);
              }
              items15[5] = tmp72;
              let tmp74 = null;
              if (null != clarification) {
                const obj35 = {
                  projectId,
                  clarification,
                  onSubmit: onAnswerClarification,
                  onDismiss() {
                    return closure_1_10(clarification.id);
                  },
                  onInputFocusChange: onCardInputFocusChange,
                };
                tmp74 = replies(tmp18(tmp12[44]), obj35);
              }
              items15[6] = tmp74;
              let tmp76 = null;
              if (null != tmp42) {
                const obj36 = {
                  projectId,
                  request: tmp42,
                  canSend,
                  onDismiss() {
                    return closure_1_11(appBuildRequest.id);
                  },
                  onInputFocusChange: onCardInputFocusChange,
                };
                tmp76 = replies(tmp18(tmp12[45]), obj36);
              }
              items15[7] = tmp76;
              let tmp78 = null;
              if (null != tmp29) {
                const obj37 = {
                  projectId,
                  kind: "keys",
                  cardId: message.render_id,
                  request: tmp29,
                  status: secretRequestStatus,
                  awaiting: tmp31,
                };
                tmp78 = replies(tmp18(tmp12[46]), obj37);
              }
              items15[8] = tmp78;
              let tmp80 = null;
              if (null != tmp33) {
                const obj38 = {
                  projectId,
                  kind: "settings",
                  request: tmp33,
                  askId: message.id,
                  onInputFocusChange: onCardInputFocusChange,
                };
                tmp80 = replies(tmp18(tmp12[46]), obj38);
              }
              items15[9] = tmp80;
              let tmp82 = null;
              if (null != tmp27) {
                const obj39 = { projectId, cta: tmp27 };
                tmp82 = replies(tmp18(tmp12[47]), obj39);
              }
              items15[10] = tmp82;
              let tmp84 = null;
              if (null != ideas) {
                const obj40 = { ideas, onPick: onPickIdea };
                tmp84 = replies(tmp18(tmp12[48]), obj40);
              }
              items15[11] = tmp84;
              let tmp87Result = null;
              if (null != restoreProposal) {
                const obj41 = { proposal: restoreProposal, onRestore: null };
                let fn;
                if (isNewest) {
                  if (null != onRestoreVersion) {
                    fn = () =>
                      ConjureVersionRestoreConfirm.confirmRestoreVersion({
                        onConfirm() {
                          return onRestoreVersion(direct1(groupStart[16]).proposalRestoreEntry(restoreProposal));
                        },
                      });
                  }
                }
                obj41.onRestore = fn;
                tmp87Result = replies(tmp18(tmp12[49]), obj41);
                const tmp18Result10 = tmp18(tmp12[49]);
              }
              items15[12] = tmp87Result;
              let tmp89 = null;
              if (null != prop) {
                const obj42 = { projectId, proposal: prop, current: isNewest };
                tmp89 = replies(tmp18(tmp12[50]), obj42);
              }
              items15[13] = tmp89;
              let tmp92Result = null;
              if (null != tmp37) {
                const obj43 = { projectId, change: tmp37, current: isNewest, onReply: null };
                let fn2;
                if (canSend) {
                  fn2 = (implementation_prompt) =>
                    conjureAttachmentDrafts.sendConjureCardReply(direct1, implementation_prompt);
                }
                obj43.onReply = fn2;
                tmp92Result = replies(tmp18(tmp12[51]), obj43);
                const tmp18Result11 = tmp18(tmp12[51]);
              }
              items15[14] = tmp92Result;
              let tmp95Result = null;
              if (null != tmp39) {
                const obj44 = { projectId, request: tmp39, current: isNewest, onReply: null };
                let fn3;
                if (canSend) {
                  fn3 = (implementation_prompt) =>
                    conjureAttachmentDrafts.sendConjureCardReply(direct1, implementation_prompt);
                }
                obj44.onReply = fn3;
                tmp95Result = replies(tmp18(tmp12[53]), obj44);
                const tmp18Result12 = tmp18(tmp12[53]);
              }
              items15[15] = tmp95Result;
              obj28.children = items15;
              tmp52Result = tmp52(tmp60, obj28);
            }
            attributionResult = attribution(direct);
            const tmp11Result18 = tmp11(tmp12[9]);
          }
        }
      }
    }
  }
  tmp20 = message(tmp12[18])(projectId);
});
