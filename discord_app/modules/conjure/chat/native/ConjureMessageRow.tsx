// discord_app/modules/conjure/chat/native/ConjureMessageRow.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import conjureChatTurns from "../conjureChatTurns.tsx";
import ConjureVersionRestoreConfirm from "../../history/native/ConjureVersionRestoreConfirm.tsx";
import ConjureNativeMarkdown from "ConjureNativeMarkdown.tsx";
import ConjureDesignFeedback from "../../design_feedback/ConjureDesignFeedback.tsx";
import ConjureTimelineTree from "../../agent_activity/ConjureTimelineTree.tsx";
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
const createStyles = fn(5299);
let obj = {
  row: {
    position: "relative",
    paddingLeft: fn(19530).MESSAGE_CONTENT_INSET,
    paddingRight: fn(19530).MESSAGE_EDGE_INSET,
    paddingVertical: fn(19537).ROW_PAD,
    gap: fn(19537).BLOCK_GAP,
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
  paddingLeft: fn(19530).MESSAGE_CONTENT_INSET,
  paddingRight: fn(19530).MESSAGE_EDGE_INSET,
  paddingVertical: fn(19537).ROW_PAD,
  gap: fn(19537).BLOCK_GAP,
};
obj.rowGroupStart = { marginTop: fn(19537).GROUP_GAP };
let obj4 = { marginTop: fn(19537).GROUP_GAP };
obj.rowReplying = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
const rect = { position: "absolute", left: fn(19530).MESSAGE_EDGE_INSET, top: fn(19537).ROW_PAD };
obj.avatar = rect;
let obj6 = { top: null };
const sum = fn(19537).ROW_PAD + fn(19538).REPLY_PREVIEW_HEIGHT;
obj6.top = sum + fn(19537).BLOCK_GAP;
obj.avatarUserReplying = obj6;
let obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj.spoken = { position: "relative", gap: fn(19537).BLOCK_GAP };
const rect1 = { left: fn(19530).MESSAGE_EDGE_INSET - fn(19530).MESSAGE_CONTENT_INSET, top: 0 };
obj.avatarSpoken = rect1;
let obj7 = { position: "relative", gap: fn(19537).BLOCK_GAP };
obj.avatarSpokenReplying = { top: fn(19538).REPLY_PREVIEW_HEIGHT + fn(19537).BLOCK_GAP };
let obj8 = { top: fn(19538).REPLY_PREVIEW_HEIGHT + fn(19537).BLOCK_GAP };
obj.header = { marginBottom: -nativeDefault.space.PX_4 };
let obj9 = { marginBottom: -nativeDefault.space.PX_4 };
obj.activityBox = { marginLeft: -fn(19537).RAIL_INDENT };
let closure_10 = createStyles.createStyles(obj);
let obj10 = { marginLeft: -fn(19537).RAIL_INDENT };
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageRow.tsx");

export default noop.memo(function ConjureMessageRow(projectId) {
  projectId = projectId.projectId;
  const message = projectId.message;
  const groupStart = projectId.groupStart;
  ({ isNewest, checklistSuperseded } = projectId);
  ({ secretRequestStatus, onToggleChecklist } = projectId);
  const planSuperseded = projectId.planSuperseded;
  const onTogglePlan = projectId.onTogglePlan;
  const replied = projectId.replied;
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
  c25 = undefined;
  c26 = undefined;
  let index;
  closure_28 = undefined;
  let open;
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
  const items1 = [message];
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
  const items6 = [onJumpToReplied, replied];
  const callback1 = checklistSuperseded.useCallback(() => onTogglePlan(message.render_id, planSuperseded), items5);
  const callback2 = checklistSuperseded.useCallback(() => {
    if (null != replied) {
      if (onJumpToReplied != null) {
        tmp2(tmp.id);
      }
    }
  }, items6);
  const items7 = [message.content];
  const memo4 = checklistSuperseded.useMemo(
    () => ConjureDesignFeedback.parseConjureDesignRemark(message.content),
    items7,
  );
  let body;
  if (memo4 != null) {
    body = memo4.body;
  }
  if (body == null) {
    body = message.content;
  }
  trimmed = body.trim();
  const tmp13 = groupStart;
  const conjureMentionNames = projectId(groupStart[13]).useConjureMentionNames(trimmed);
  if ("user" === message.role) {
    let result = tmp12(tmp13[14]).withoutInlineFileMentions(message.attachments, message.content);
    const tmp12Result = tmp12(tmp13[14]);
  } else {
    result = message.attachments;
  }
  let tmp15 = null;
  if (null != result) {
    tmp15 = null;
    if (result.length > 0) {
      tmp15 = result;
    }
  }
  const items8 = [tmp.row, ,];
  let rowGroupStart = groupStart;
  if (groupStart) {
    rowGroupStart = !first;
  }
  if (rowGroupStart) {
    rowGroupStart = tmp.rowGroupStart;
  }
  items8[1] = rowGroupStart;
  if (flag) {
    flag = tmp.rowReplying;
  }
  items8[2] = flag;
  user_id = undefined;
  if ("user" === message.role) {
    user_id = message.user_id;
  }
  let obj2 = projectId(groupStart[13]);
  const items9 = [onTogglePlan];
  stateFromStores = projectId(tmp13[15]).useStateFromStores(items9, () => {
    const currentUser = onTogglePlan.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items10 = [message, onRestoreVersion];
  memo5 = checklistSuperseded.useMemo(() => {
    let turnRestoreEntryResult = null;
    if (null != onRestoreVersion) {
      turnRestoreEntryResult = ConjureChatRestore.turnRestoreEntry(message);
    }
    return turnRestoreEntryResult;
  }, items10);
  const tmp20 = message(tmp13[17])(projectId, message);
  closure_20 = tmp20;
  result1 = null != onReply;
  const tmp12Result11 = projectId(tmp13[15]);
  if (result1) {
    result1 = tmp12(tmp13[19]).canReplyToConjureMessage(message);
    const tmp12Result12 = tmp12(tmp13[19]);
  }
  const items11 = [
    trimmed,
    user_id,
    result1,
    onReply,
    projectId,
    message,
    stateFromStores,
    memo5,
    onRestoreVersion,
    tmp20,
  ];
  const callback3 = checklistSuperseded.useCallback(() => {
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
      fn = () => onReply(projectId(groupStart[19]).repliedMessageFromChatMessage(message));
    }
    obj2.onReply = fn;
    const obj = ConjureMessageActionSheet;
    obj2.onQueuedAction = conjureQueuedMessage.queuedMessageActionHandler(projectId, message, stateFromStores);
    let fn2;
    if (null != memo5) {
      if (null != onRestoreVersion) {
        fn2 = () =>
          projectId(groupStart[22]).confirmRestoreVersion({
            onConfirm() {
              return closure_1_12(closure_1_19);
            },
          });
      }
    }
    obj2.onRestoreVersion = fn2;
    let fn3;
    if (null != closure_20) {
      fn3 = () => projectId(groupStart[23]).requestConjureTrace(closure_1_0, closure_1_20);
    }
    obj2.onViewTrace = fn3;
    return obj.showConjureMessageActions(obj2);
  }, items11);
  if (!result1) {
    if ("" === trimmed) {
      if (null == user_id) {
        if ("user" === message.role) {
          if ("" === trimmed) {
            if (null == memo4) {
              if (null == tmp15) {
                return null;
              }
            }
          }
          let obj3 = { style: items8, onLongPress: tmp24, accessible: false, children: null };
          let tmp97Result = null;
          if (null != replied) {
            let obj4 = { replied, onJump: null };
            let tmp99;
            if (null != onJumpToReplied) {
              tmp99 = callback2;
            }
            obj4.onJump = tmp99;
            tmp97Result = replied(tmp19(tmp13[8]), obj4);
            let tmp19Result = tmp19(tmp13[8]);
          }
          const items12 = [tmp97Result, , , , ,];
          if (groupStart) {
            const items13 = [tmp.avatar];
            let avatarUserReplying = tmp93;
            if (tmp93) {
              avatarUserReplying = tmp.avatarUserReplying;
            }
            const obj5 = { style: null, children: null };
            items13[1] = avatarUserReplying;
            obj5.style = items13;
            const obj6 = { userId: message.user_id };
            obj5.children = replied(tmp12(tmp13[24]).ConjureUserAvatar, obj6);
            let tmp101Result = tmp101(planSuperseded, obj5);
          } else {
            tmp101Result = null;
          }
          items12[1] = tmp101Result;
          if (groupStart) {
            const obj7 = { style: tmp.header, children: null };
            ({ user_id: obj56.userId, created_at: obj56.at } = message);
            obj7.children = replied(tmp12(tmp13[24]).ConjureUserHeader, { userId: null, at: null });
            let tmp103 = replied(planSuperseded, obj7);
            const obj8 = { userId: null, at: null };
          } else {
            tmp103 = null;
          }
          items12[2] = tmp103;
          if ("" !== trimmed) {
            let combined;
            if (!groupStart) {
              const intl3 = tmp12(tmp13[26]).intl;
              const _HermesInternal = HermesInternal;
              combined = "" + intl3.string(tmp12(tmp13[26]).t.KD6OJJ) + ": " + conjureMentionNames;
            }
            const obj9 = {
              variant: "body-md/normal",
              color: "text-default",
              accessibilityLabel: combined,
              children: null,
            };
            let tmp110 = null;
            if (null != memo4) {
              const obj10 = { label: memo4.label, variant: "body-md/medium" };
              tmp110 = replied(tmp19(tmp13[27]), obj10);
            }
            const items14 = [tmp110, ,];
            let str9 = null;
            if (null != memo4) {
              str9 = null;
              if (tmp106) {
                str9 = " ";
              }
            }
            items14[1] = str9;
            const obj11 = { text: trimmed, variant: "body-md/normal" };
            items14[2] = replied(tmp19(tmp13[28]), obj11);
            obj9.children = items14;
            let tmp94Result = tmp94(tmp12(tmp13[25]).Text, obj9);
          } else {
            tmp94Result = null;
          }
          items12[3] = tmp94Result;
          let tmp113 = null;
          if (null != tmp15) {
            const obj12 = { projectId, attachments: tmp15 };
            tmp113 = replied(tmp19(tmp13[29]), obj12);
          }
          items12[4] = tmp113;
          let tmp115 = null;
          if (null != message.agentReaction) {
            const obj13 = { reaction: message.agentReaction };
            tmp115 = replied(tmp19(tmp13[30]), obj13);
          }
          items12[5] = tmp115;
          obj3.children = items12;
          return onJumpToReplied(onToggleChecklist, obj3);
        } else {
          if ("project_event" === message.kind) {
            if (null != message.projectEvent) {
              const obj14 = { style: items8, children: null };
              const obj15 = { projectId, askId: null, event: null, onInputFocusChange: null };
              ({ id: obj50.askId, projectEvent: obj50.event } = message);
              obj15.onInputFocusChange = onCardInputFocusChange;
              obj14.children = replied(tmp19(tmp13[31]), obj15);
              return replied(planSuperseded, obj14);
            }
          }
          if ("publish_notice" === message.kind) {
            if (null != message.publishNotice) {
              const obj16 = { style: items8, children: null };
              const obj17 = { projectId, notice: message.publishNotice };
              obj16.children = replied(tmp19(tmp13[32]), obj17);
              return replied(planSuperseded, obj16);
            }
          }
          if (true === message.interrupted) {
            const obj18 = { style: items8, children: null };
            const obj19 = { style: tmp.activityBox, children: null };
            const obj20 = { line: null, live: false, settled: true, inGutter: true, glyph: null };
            const intl2 = tmp12(tmp13[26]).intl;
            obj20.line = intl2.string(tmp19(tmp13[33]).oOmBdX);
            const obj21 = { size: "refresh_sm", color: tmp19(tmp13[7]).colors.TEXT_MUTED };
            obj20.glyph = replied(tmp12(tmp13[34]).StopIcon, obj21);
            obj19.children = replied(tmp19(tmp13[5]), obj20);
            obj18.children = replied(planSuperseded, obj19);
            return replied(planSuperseded, obj18);
          } else {
            let proposal;
            if ("proposal" === message.kind) {
              proposal = message.proposal;
            }
            const turnSettledResult = tmp12(tmp13[10]).turnSettled(message);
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
            let tmp28 = null;
            if (turnSettledResult) {
              let publishCta = message.publishCta;
              if (publishCta == null) {
                publishCta = null;
              }
              tmp28 = publishCta;
            }
            let tmp30 = null;
            if (turnSettledResult) {
              let secretRequest = message.secretRequest;
              if (secretRequest == null) {
                secretRequest = null;
              }
              tmp30 = secretRequest;
            }
            if ("open" === secretRequestStatus) {
              const tmp12Result14 = tmp12(tmp13[35]);
              const tmp32 = tmp12(tmp13[35]).activeAwaitingUser(message, isNewest);
              const activeAwaitingUserResult = tmp12(tmp13[35]).activeAwaitingUser(message, isNewest);
            }
            let tmp34 = null;
            if (turnSettledResult) {
              tmp34 = null;
              if (tmp21) {
                let settingsRequest = message.settingsRequest;
                if (settingsRequest == null) {
                  settingsRequest = null;
                }
                tmp34 = settingsRequest;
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
            let tmp38 = null;
            if (turnSettledResult) {
              let serverChange = message.serverChange;
              if (serverChange == null) {
                serverChange = null;
              }
              tmp38 = serverChange;
            }
            let tmp40 = null;
            if (turnSettledResult) {
              let discordAccessRequest = message.discordAccessRequest;
              if (discordAccessRequest == null) {
                discordAccessRequest = null;
              }
              tmp40 = discordAccessRequest;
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
            let tmp43 = null;
            if (isNewest) {
              tmp43 = null;
              if (turnSettledResult) {
                tmp43 = null;
                if (!appBuildRequestDismissed) {
                  appBuildRequest = message.appBuildRequest;
                  if (appBuildRequest == null) {
                    appBuildRequest = null;
                  }
                  tmp43 = appBuildRequest;
                }
              }
            }
            appBuildRequest = tmp43;
            let items19 = memo2;
            if (memo2 == null) {
              let todos = null;
              if (null != message.todos) {
                todos = null;
                if (message.todos.length > 0) {
                  todos = message.todos;
                }
              }
              items19 = todos;
            }
            if (null == items19) {
              if (null != message.provisionalTodo) {
                if ("" !== message.provisionalTodo) {
                  const provisionalTodo = message.provisionalTodo;
                }
              }
            }
            const tmp12Result13 = tmp12(tmp13[10]);
            const obj22 = {
              steps: message.steps,
              content: trimmed,
              hasProposal: null != proposal,
              hasLiveClarification: null != clarification,
              hasAttachments: null != tmp15,
            };
            const turnPresentation = tmp12(tmp13[36]).resolveTurnPresentation(obj22);
            ({ showsClosingMessage, replyKey: c25 } = turnPresentation);
            let tmp47 = memo.steps.length > 0;
            if (!tmp47) {
              tmp47 = memo.tasks.length > 0;
            }
            if (!tmp47) {
              if (0 === turnPresentation.streamed.length) {
                if ("" === trimmed) {
                  if (null == proposal) {
                    if (null == ideas) {
                      if (null == items19) {
                        if (null == provisionalTodo) {
                          if (null == tmp30) {
                            if (null == tmp34) {
                              if (null == tmp15) {
                                if (null == clarification) {
                                  if (null == restoreProposal) {
                                    if (null == prop) {
                                      if (null == tmp38) {
                                        if (null == tmp40) {
                                          if (null == tmp43) {
                                            if (null == tmp28) {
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
            const tmp12Result15 = tmp12(tmp13[36]);
            const turnLeadsWithStretchResult = tmp12(tmp13[36]).turnLeadsWithStretch(tmp47, turnPresentation);
            c26 = turnLeadsWithStretchResult;
            const found = memo1.filter((hasWork) => hasWork.hasWork);
            const atResult = found.at(-1);
            index = undefined;
            if (atResult != null) {
              index = atResult.index;
            }
            const tmp12Result16 = tmp12(tmp13[36]);
            const tmp51 = !tmp12(tmp13[10]).turnSettled(message);
            closure_28 = tmp51;
            const tmp12Result17 = tmp12(tmp13[10]);
            const obj23 = { turnActive: tmp51 };
            open = tmp12(tmp13[9]).turnLifecycle(memo1, obj23).open;
            let avatarSpokenReplying = groupStart;
            if (groupStart) {
              avatarSpokenReplying = null != replied;
            }
            let tmp55Result = null;
            if (avatarSpokenReplying) {
              const obj24 = { replied, onJump: null };
              let tmp57;
              if (null != onJumpToReplied) {
                tmp57 = callback2;
              }
              obj24.onJump = tmp57;
              tmp55Result = replied(tmp19(tmp13[8]), obj24);
              const tmp19Result9 = tmp19(tmp13[8]);
            }
            const items15 = [tmp55Result, ,];
            const items16 = [, ,];
            ({ avatar: arr17[0], avatarSpoken: arr17[1] } = tmp);
            if (avatarSpokenReplying) {
              avatarSpokenReplying = tmp.avatarSpokenReplying;
            }
            const obj25 = { children: null };
            const obj26 = { style: null, children: null };
            items16[2] = avatarSpokenReplying;
            obj26.style = items16;
            obj26.children = replied(tmp12(tmp13[24]).ConjureAvatar, {});
            items15[1] = replied(planSuperseded, obj26);
            const obj27 = { style: tmp.header, children: null };
            const obj28 = { at: message.created_at };
            obj27.children = replied(tmp12(tmp13[24]).ConjureHeader, obj28);
            items15[2] = replied(planSuperseded, obj27);
            obj25.children = items15;
            const tmp52Result = onJumpToReplied(onReply, obj25);
            const obj29 = { style: items8, onLongPress: tmp24, accessible: false, children: null };
            let tmp58Result = null;
            if (turnLeadsWithStretchResult) {
              tmp58Result = null;
              if (groupStart) {
                const obj30 = { style: tmp.spoken, children: tmp52Result };
                tmp58Result = tmp58(tmp59, obj30);
              }
            }
            const items17 = [
              tmp58Result,
              memo1.map((prose, index) => {
                let tmp19Result = null;
                if (null != prose.prose) {
                  tmp19Result = null;
                  if (prose.prose.key !== c25) {
                    const obj3 = { style: spoken.spoken, children: null };
                    const obj4 = { source: prose.prose.content, streaming: null };
                    let tmp5 = closure_28;
                    if (closure_28) {
                      tmp5 = index === memo1.length - 1;
                    }
                    if (tmp5) {
                      tmp5 = !prose.hasWork;
                    }
                    obj4.streaming = tmp5;
                    obj3.children = metroImportDefault(ConjureNativeMarkdown.ConjureRevealedMarkdown, obj4);
                    tmp19Result = metroImportDefault(hasOwnProperty, obj3);
                  }
                }
                const children = [tmp19Result];
                let tmp7Result = null;
                if (prose.hasWork) {
                  const obj = { projectId, tree: null, turnActive: null, besideAvatar: null };
                  const tmp10 = ConjureActivityBoxDefault;
                  obj.tree = ConjureActivityBox.stretchOf(memo, prose.index, prose.index === index);
                  obj.turnActive = prose.index === open;
                  let tmp16 = c26;
                  if (c26) {
                    tmp16 = groupStart;
                  }
                  if (tmp16) {
                    tmp16 = 0 === index;
                  }
                  if (tmp16) {
                    let tmp17 = null == prose.prose;
                    if (!tmp17) {
                      tmp17 = prose.prose.key === c25;
                    }
                    tmp16 = tmp17;
                  }
                  obj.besideAvatar = tmp16;
                  tmp7Result = metroImportDefault(tmp10, obj);
                }
                children[1] = tmp7Result;
                return React5(noop.Fragment, { children }, prose.key);
              }),
              ,
            ];
            if (!showsClosingMessage) {
              if (null == proposal) {
                if (null == clarification) {
                  if (null == restoreProposal) {
                    if (null == prop) {
                      if (null == tmp38) {
                        if (null == tmp40) {
                          if (null == tmp43) {
                            if (null == ideas) {
                              if (null == tmp30) {
                                if (null == tmp34) {
                                  if (null == tmp15) {
                                    if (null == items19) {
                                      if (null == provisionalTodo) {
                                        let tmp52Result2 = null;
                                      }
                                      items17[2] = tmp52Result2;
                                      let tmp58Result17 = null;
                                      if (null != tmp32) {
                                        const obj31 = { style: tmp.spoken, children: null };
                                        const obj32 = {
                                          variant: "body-xs/normal",
                                          color: "text-muted",
                                          children: null,
                                        };
                                        const intl = tmp12(tmp13[26]).intl;
                                        obj32.children = intl.string(tmp19(tmp13[33]).YR8A2v);
                                        obj31.children = tmp58(tmp12(tmp13[25]).Text, obj32);
                                        tmp58Result17 = tmp58(tmp59, obj31);
                                      }
                                      items17[3] = tmp58Result17;
                                      obj29.children = items17;
                                      return tmp52(onToggleChecklist, obj29);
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
            const obj33 = { style: tmp.spoken, children: null };
            let tmp64 = null;
            if (groupStart) {
              tmp64 = null;
              if (!turnLeadsWithStretchResult) {
                tmp64 = tmp52Result;
              }
            }
            const items18 = [tmp64, , , , , , , , , , , , , , ,];
            let tmp58Result18 = null;
            if (showsClosingMessage) {
              const obj34 = { source: turnPresentation.closingContent };
              tmp58Result18 = tmp58(tmp19(tmp13[37]), obj34);
            }
            items18[1] = tmp58Result18;
            let tmp58Result19 = null;
            if ("side_reply" === message.kind) {
              const obj35 = {
                variant: "body-xs/normal",
                color: "text-muted",
                children: tmp12(tmp13[39]).midTurnCaption(message.acknowledges),
              };
              tmp58Result19 = tmp58(tmp12(tmp13[25]).Text, obj35);
              const tmp12Result19 = tmp12(tmp13[39]);
            }
            items18[2] = tmp58Result19;
            let tmp58Result20 = null;
            if (null != tmp15) {
              const obj36 = { projectId, attachments: tmp15 };
              tmp58Result20 = tmp58(tmp19(tmp13[29]), obj36);
            }
            items18[3] = tmp58Result20;
            if (null != items19) {
              const tmp19Result10 = tmp19(tmp13[40]);
              if (items19 == null) {
                items19 = [];
              }
              const obj37 = { children: null };
              const obj38 = {
                todos: items19,
                provisional: provisionalTodo,
                agents: memo3,
                live: null,
                superseded: null,
                expanded: null,
                onToggleExpanded: null,
              };
              const tmp19Result11 = tmp19(tmp13[41]);
              obj38.live = tmp12(tmp13[42]).checklistLive(message);
              obj38.superseded = checklistSuperseded;
              obj38.expanded = checklistExpanded;
              obj38.onToggleExpanded = callback;
              obj37.children = tmp58(tmp19Result11, obj38);
              let tmp58Result21 = tmp58(tmp19Result10, obj37);
              const tmp12Result20 = tmp12(tmp13[42]);
            } else {
              tmp58Result21 = null;
            }
            items18[4] = tmp58Result21;
            let tmp58Result22 = null;
            if (null != proposal) {
              const obj39 = {
                projectId,
                proposal,
                version: planVersion,
                superseded: planSuperseded,
                expanded: planExpanded,
                onToggleExpanded: callback1,
                onApprove: onApprovePlan,
              };
              tmp58Result22 = tmp58(tmp19(tmp13[43]), obj39);
            }
            items18[5] = tmp58Result22;
            let tmp58Result23 = null;
            if (null != clarification) {
              const obj40 = {
                projectId,
                clarification,
                onSubmit: onAnswerClarification,
                onDismiss() {
                  return closure_1_10(clarification.id);
                },
                onInputFocusChange: onCardInputFocusChange,
              };
              tmp58Result23 = tmp58(tmp19(tmp13[44]), obj40);
            }
            items18[6] = tmp58Result23;
            let tmp58Result24 = null;
            if (null != tmp43) {
              const obj41 = {
                projectId,
                request: tmp43,
                canSend,
                onDismiss() {
                  return closure_1_11(appBuildRequest.id);
                },
                onInputFocusChange: onCardInputFocusChange,
              };
              tmp58Result24 = tmp58(tmp19(tmp13[45]), obj41);
            }
            items18[7] = tmp58Result24;
            let tmp58Result25 = null;
            if (null != tmp30) {
              const obj42 = {
                projectId,
                kind: "keys",
                cardId: message.render_id,
                request: tmp30,
                status: secretRequestStatus,
                awaiting: tmp32,
              };
              tmp58Result25 = tmp58(tmp19(tmp13[46]), obj42);
            }
            items18[8] = tmp58Result25;
            let tmp58Result26 = null;
            if (null != tmp34) {
              const obj43 = {
                projectId,
                kind: "settings",
                request: tmp34,
                askId: message.id,
                onInputFocusChange: onCardInputFocusChange,
              };
              tmp58Result26 = tmp58(tmp19(tmp13[46]), obj43);
            }
            items18[9] = tmp58Result26;
            let tmp58Result27 = null;
            if (null != tmp28) {
              const obj44 = { projectId, cta: tmp28 };
              tmp58Result27 = tmp58(tmp19(tmp13[47]), obj44);
            }
            items18[10] = tmp58Result27;
            let tmp58Result28 = null;
            if (null != ideas) {
              const obj45 = { ideas, onPick: onPickIdea };
              tmp58Result28 = tmp58(tmp19(tmp13[48]), obj45);
            }
            items18[11] = tmp58Result28;
            let tmp58Result29 = null;
            if (null != restoreProposal) {
              const obj46 = { proposal: restoreProposal, onRestore: null };
              let fn;
              if (isNewest) {
                if (null != onRestoreVersion) {
                  fn = () =>
                    ConjureVersionRestoreConfirm.confirmRestoreVersion({
                      onConfirm() {
                        return onRestoreVersion(projectId(groupStart[16]).proposalRestoreEntry(restoreProposal));
                      },
                    });
                }
              }
              obj46.onRestore = fn;
              tmp58Result29 = tmp58(tmp19(tmp13[49]), obj46);
              const tmp19Result12 = tmp19(tmp13[49]);
            }
            items18[12] = tmp58Result29;
            let tmp58Result30 = null;
            if (null != prop) {
              const obj47 = { projectId, proposal: prop, current: isNewest };
              tmp58Result30 = tmp58(tmp19(tmp13[50]), obj47);
            }
            items18[13] = tmp58Result30;
            let tmp58Result31 = null;
            if (null != tmp38) {
              const obj48 = { projectId, change: tmp38, current: isNewest, onReply: null };
              let fn2;
              if (canSend) {
                fn2 = (implementation_prompt) =>
                  conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt);
              }
              obj48.onReply = fn2;
              tmp58Result31 = tmp58(tmp19(tmp13[51]), obj48);
              const tmp19Result13 = tmp19(tmp13[51]);
            }
            items18[14] = tmp58Result31;
            let tmp58Result32 = null;
            if (null != tmp40) {
              const obj49 = { projectId, request: tmp40, current: isNewest, onReply: null };
              let fn3;
              if (canSend) {
                fn3 = (implementation_prompt) =>
                  conjureAttachmentDrafts.sendConjureCardReply(projectId, implementation_prompt);
              }
              obj49.onReply = fn3;
              tmp58Result32 = tmp58(tmp19(tmp13[53]), obj49);
              const tmp19Result14 = tmp19(tmp13[53]);
            }
            items18[15] = tmp58Result32;
            obj33.children = items18;
            tmp52Result2 = tmp52(tmp59, obj33);
            const tmp12Result18 = tmp12(tmp13[9]);
          }
        }
      }
    }
  }
  tmp21 = message(tmp13[18])(projectId);
});
