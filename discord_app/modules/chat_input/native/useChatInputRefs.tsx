// discord_app/modules/chat_input/native/useChatInputRefs.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import ChatInputUtils from "../../../utils/native/ChatInputUtils.tsx";
import MessageActionCreatorsDefault from "../../../actions/MessageActionCreators.tsx";
import StickersUtils from "../../stickers/StickersUtils.tsx";
import RunAfterInteractionsUtils from "../../../utils/native/RunAfterInteractionsUtils.tsx";
import DraftActionCreatorsDefault from "../../../actions/DraftActionCreators.tsx";
import FakePlaceholderPrivateChannel from "../../channel/FakePlaceholderPrivateChannel.tsx";
import MessageParser from "../../messages/MessageParser.tsx";
import useMessageMaxLength from "../../messages/useMessageMaxLength.tsx";
import LongPressMessageActionSheetUtils from "../../messages/native/long_press/LongPressMessageActionSheetUtils.tsx";
import PendingReplyActionCreators from "../../replies/PendingReplyActionCreators.tsx";
import ChatInputSendUtils from "accessories/ChatInputSendUtils.tsx";
import ChatInputParser from "ChatInputParser.tsx";
import ChatInputContentLength from "accessories/ChatInputContentLength.tsx";
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands.tsx";
import CharacterLimitOverflowExperiment2 from "../../channel_text_area/experiments/CharacterLimitOverflowExperiment.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationCommandStore from "../../application_commands/ApplicationCommandStore.tsx";
import StickersStore from "../../stickers/StickersStore.tsx";
import DraftStore from "../../../stores/DraftStore.tsx";
import EditMessageStore from "../../../stores/EditMessageStore.tsx";
import SlowmodeStore from "../../../stores/SlowmodeStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const DraftType = fn(8362).DraftType;
let closure_11 = fn(10033).updateChatInputContainerHeight;
const AnalyticEvents = fn(1071).AnalyticEvents;
const COMMAND_SENTINEL = fn(6816).COMMAND_SENTINEL;
const MessageSendLocation = fn(5320).MessageSendLocation;
const createStyles = fn(5315);
let obj2 = { overflow: { color: nativeDefault.colors.TEXT_FEEDBACK_CRITICAL } };
let closure_15 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/chat_input/native/useChatInputRefs.tsx");

export default function useChatInputRefs(chatInputProps) {
  chatInputProps = chatInputProps.chatInputProps;
  const chatInputTextFieldHeight = chatInputProps.chatInputTextFieldHeight;
  noop = undefined;
  dependencyMap = noop.useRef(null);
  noop = noop.useRef(null);
  const chatInputAppCommandManager = noop.useRef(null);
  const chatInputAutocomplete = noop.useRef(null);
  const chatInputCharCounter = noop.useRef(null);
  const chatInputCover = noop.useRef(null);
  const chatInputEmojiSuggestions = noop.useRef(null);
  const chatInputNative = noop.useRef(null);
  const chatInputSendButton = noop.useRef(null);
  const chatInputTextFlushedResponses = noop.useRef(new Map());
  noop.useRef(null);
  closure_13 = noop.useRef(null);
  const tmp2 = chatInputTextFieldHeight(6804)(() =>
    ChatInputUtils.createInputRefTracker(chatInputProps.channel.id, chatInputProps.screenIndex),
  );
  closure_14 = tmp2;
  const propsPrev = noop.useRef(chatInputProps);
  const props = noop.useRef(chatInputProps);
  items = [chatInputProps];
  const effect = noop.useEffect(() => {
    if (props.current.channel.id !== chatInputProps.channel.id) {
      const current = chatInput.current;
      if (current != null) {
        const result = current.flushPendingDraftSave();
      }
    }
    closure_15.current = props.current;
    props.current = chatInputProps;
  }, items);
  let items1 = [chatInputProps.channel.id];
  const effect1 = noop.useEffect(() => {
    ref2.current.handledHereMention = false;
  }, items1);
  const items2 = [tmp2, chatInputProps.channel.id];
  const effect2 = noop.useEffect(() => {
    closure_14.handleRef(chatInput.current, chatInputProps.channel.id);
    return () => {
      closure_1_14.handleRef(null, channel.channel.id);
    };
  }, items2);
  state = noop.useRef(
    chatInputTextFieldHeight(6804)(() => ({
      editId: null,
      focused: false,
      selectionStart: 0,
      selectionEnd: 0,
      text: chatInputProps.defaultValue,
      textPrev: chatInputProps.defaultValue,
      textFieldContentSize: 0,
      textFieldHeight: chatInputTextFieldHeight,
    })),
  );
  noop.useRef({ handledHereMention: false, sending: false });
  const items3 = [tmp2];
  const memo = noop.useMemo(() => {
    function chatInputSetOverflowNode(current) {
      const current1 = ref2.current;
      ref2.current = current;
      let _location;
      if (current1 != null) {
        _location = current1.location;
      }
      let _location1;
      if (current != null) {
        _location1 = current.location;
      }
      if (_location !== _location1) {
        current = updateContentLength.current;
        let applicationCommandManager;
        if (current != null) {
          applicationCommandManager = current.getApplicationCommandManager();
        }
        let chatInputNodes;
        if (applicationCommandManager != null) {
          chatInputNodes = applicationCommandManager.chatInputNodes;
        }
        if (chatInputNodes == null) {
          chatInputNodes = [];
        }
        closure_2(chatInputNodes, closure_17.current.editId);
      }
    }
    function updateContentLength(text) {
      const channel = closure_16.current.channel;
      const current = updateContentLength.current;
      let applicationCommandManager;
      if (current != null) {
        applicationCommandManager = current.getApplicationCommandManager();
      }
      const maxMessageLength = useMessageMaxLength.getMaxMessageLength();
      if (_undefined == null) {
        _undefined = MessageParser.createParserStateCache();
        const tmp2Result = MessageParser;
      }
      let mentionGames;
      if (applicationCommandManager != null) {
        mentionGames = applicationCommandManager.getMentionGames();
      }
      const composerContentLengthAndOverflow = ChatInputContentLength.getComposerContentLengthAndOverflow(
        channel,
        text,
        applicationCommandManager,
        maxMessageLength,
        _undefined.get(channel, mentionGames),
      );
      const overflowStart = composerContentLengthAndOverflow.overflowStart;
      let tmp8 = null;
      if (null != overflowStart) {
        const current2 = ref3.current;
        tmp8 = null;
        if (null != current2) {
          const obj2 = {
            type: ChatInputParser.ChatInputNodeType.OVERFLOW,
            location: overflowStart,
            length: text.length - overflowStart,
            style: current2,
          };
          tmp8 = obj2;
        }
      }
      chatInputSetOverflowNode(tmp8);
      let tmp11 = null;
      if (null != tmp8) {
        const obj3 = { start: tmp8.location, end: text.length };
        tmp11 = obj3;
      }
      const current3 = closure_6.current;
      if (current3 != null) {
        const result = current3.onMessageLengthChanged(composerContentLengthAndOverflow.contentLength, tmp11);
      }
      return tmp11;
    }
    function updateCurrentContentLength() {
      c1 = undefined;
      const text = closure_17.current.text;
      const maxMessageLength = useMessageMaxLength.getMaxMessageLength();
      let enabled = null == ApplicationCommandStore.getActiveCommand(closure_16.current.channel.id);
      if (enabled) {
        enabled =
          text.length >= maxMessageLength - ChatInputContentLength.getCharCounterWarningThreshold(maxMessageLength);
        const tmpResult = ChatInputContentLength;
      }
      if (enabled) {
        enabled = text.length <= 20000;
      }
      if (enabled) {
        const CharacterLimitOverflowExperiment = CharacterLimitOverflowExperiment2.CharacterLimitOverflowExperiment;
        enabled = CharacterLimitOverflowExperiment.getConfig({ location: "ChatInput" }).enabled;
      }
      if (enabled) {
        updateContentLength(text);
      } else {
        chatInputSetOverflowNode(null);
        const current = closure_6.current;
        if (current != null) {
          const result = current.onMessageLengthChanged(text.length, null);
        }
      }
    }
    refreshContentLength = function refreshContentLength(arg0) {
      let flag = arg0;
      if (arg0 === undefined) {
        flag = false;
      }
      if (_undefined2 != null) {
        _undefined2.cancel();
      }
      _undefined2 = undefined;
      const text = closure_17.current.text;
      const maxMessageLength = useMessageMaxLength.getMaxMessageLength();
      let enabled = null == ApplicationCommandStore.getActiveCommand(closure_16.current.channel.id);
      if (enabled) {
        enabled =
          text.length >= maxMessageLength - ChatInputContentLength.getCharCounterWarningThreshold(maxMessageLength);
        const tmp2Result = ChatInputContentLength;
      }
      if (enabled) {
        enabled = text.length <= 20000;
      }
      if (enabled) {
        const CharacterLimitOverflowExperiment = CharacterLimitOverflowExperiment2.CharacterLimitOverflowExperiment;
        enabled = CharacterLimitOverflowExperiment.getConfig({ location: "ChatInput" }).enabled;
      }
      if (enabled) {
        if (flag) {
          closure_6.cancel();
          closure_2.flush();
          return updateContentLength(text);
        } else {
          closure_6();
        }
      } else {
        closure_6.cancel();
        chatInputSetOverflowNode(null);
        const current = closure_6.current;
        if (current != null) {
          const result = current.onMessageLengthChanged(text.length, null);
        }
        if (flag) {
          closure_2.flush();
        }
      }
      return null;
    };
    chatInputActions = chatInputTextFieldHeight(chatInputActions[15]).throttle((arg0, arg1) => {
      const current = ref2.current;
      let tmp = arg0;
      if (null != current) {
        items = [];
        items[HermesBuiltin.arraySpread(arg0, 0)] = current;
        tmp = items;
      }
      chatInputTextFieldHeight(closure_2[16]).updateTextBlocks(channelOnCooldown.current, tmp, arg1);
    }, 200);
    let obj = chatInputTextFieldHeight(chatInputActions[15]);
    closure_6 = chatInputTextFieldHeight(chatInputActions[15]).throttle(() => {
      if (closure_17.current.text.length > 10000) {
        c1 = RunAfterInteractionsUtils.runAfterInteractions(updateCurrentContentLength);
      } else {
        c1 = undefined;
        const text = tmp.current.text;
        const maxMessageLength = useMessageMaxLength.getMaxMessageLength();
        let enabled = null == ApplicationCommandStore.getActiveCommand(closure_16.current.channel.id);
        if (enabled) {
          enabled =
            text.length >= maxMessageLength - ChatInputContentLength.getCharCounterWarningThreshold(maxMessageLength);
        }
        if (enabled) {
          enabled = text.length <= 20000;
        }
        if (enabled) {
          const CharacterLimitOverflowExperiment = CharacterLimitOverflowExperiment2.CharacterLimitOverflowExperiment;
          enabled = CharacterLimitOverflowExperiment.getConfig({ location: "ChatInput" }).enabled;
        }
        if (enabled) {
          updateContentLength(text);
        } else {
          chatInputSetOverflowNode(null);
          const current = closure_6.current;
          if (current != null) {
            const result = current.onMessageLengthChanged(text.length, null);
          }
        }
      }
    }, 200);
    let obj2 = chatInputTextFieldHeight(chatInputActions[15]);
    closure_8 = chatInputTextFieldHeight(chatInputActions[15]).throttle((content) => {
      const current = props.current;
      const channel = current.channel;
      if (null == current.pendingEdit) {
        if (content.length > 0) {
          if (!content.startsWith(closure_13)) {
            chatInputTextFieldHeight(closure_2[23]).startTyping(channel.id);
            const obj = chatInputTextFieldHeight(closure_2[23]);
          }
          const current2 = updateContentLength.current;
          let applicationCommandManager;
          if (current2 != null) {
            applicationCommandManager = current2.getApplicationCommandManager();
          }
          let mentionGames;
          if (applicationCommandManager != null) {
            mentionGames = applicationCommandManager.getMentionGames();
          }
          let mentionTimestamps;
          if (applicationCommandManager != null) {
            mentionTimestamps = applicationCommandManager.getMentionTimestamps();
          }
          let result = content;
          if (null != mentionGames) {
            result = content;
            if (mentionGames.size > 0) {
              result = chatInputProps(closure_2[24]).serializeComposerGameMentions(content, mentionGames);
              const obj3 = chatInputProps(closure_2[24]);
            }
          }
          let result1 = result;
          if (tmp16) {
            result1 = chatInputProps(closure_2[24]).serializeComposerTimestampMentions(result, mentionTimestamps);
            const obj4 = chatInputProps(closure_2[24]);
          }
          const toDraftCommandResult = chatInputProps(closure_2[25]).toDraftCommand(
            updateContentLength.getActiveCommand(channel.id),
            result1,
          );
          if (null == tmp) {
            if (!ref4.current.handledHereMention) {
              const obj7 = chatInputProps(closure_2[26]);
              if (
                obj7.tryUpdateSubscriptionForHereMention(
                  content,
                  obj8.getMaxMessageLength(),
                  channel.guild_id,
                  channel.id,
                )
              ) {
                tmp31.current.handledHereMention = true;
              }
              obj8 = chatInputProps(closure_2[17]);
            }
            const obj9 = chatInputTextFieldHeight(closure_2[27]);
            obj9.saveDraft(channel.id, result1, closure_7.ChannelMessage, toDraftCommandResult);
          } else {
            const obj6 = chatInputTextFieldHeight(closure_2[27]);
            obj6.saveDraft(channel.id, result1, closure_7.FirstThreadMessage, toDraftCommandResult);
          }
          obj5 = chatInputProps(closure_2[25]);
          tmp16 = null != mentionTimestamps && mentionTimestamps.size > 0;
        }
        chatInputTextFieldHeight(closure_2[23]).stopTyping(channel.id);
        const obj2 = chatInputTextFieldHeight(closure_2[23]);
      }
    }, 500);
    let obj3 = chatInputTextFieldHeight(chatInputActions[15]);
    const channelOnCooldown = chatInputTextFieldHeight(chatInputActions[15]).debounce((arg0) => {
      ref(props.current.screenIndex, arg0);
    }, 32);
    let obj5 = {
      backspace() {
        chatInputTextFieldHeight(closure_2[16]).backspace(channelOnCooldown.current);
      },
      blur() {
        chatInputTextFieldHeight(closure_2[16]).blur(channelOnCooldown.current);
      },
      chatInputTrackerRegister() {
        closure_1_14.register();
      },
      chatInputTrackerUnregister() {
        closure_1_14.unregister();
      },
      clearText() {
        const current = chatInputRef.current;
        if (current != null) {
          current.setText("");
        }
      },
      closeCustomKeyboard() {
        const keyboardType = chatInputProps(closure_2[28]).getKeyboardType();
        if (keyboardType !== chatInputProps(closure_2[29]).KeyboardTypes.SYSTEM) {
          const obj2 = { type: chatInputProps(closure_2[29]).KeyboardTypes.SYSTEM };
          chatInputProps(closure_2[30]).setKeyboardType(obj2);
          const tmpResult = chatInputProps(closure_2[30]);
        }
        const obj = chatInputProps(closure_2[28]);
        if (!tmpResult3.isAndroid()) {
          chatInputTextFieldHeight(closure_2[16]).closeCustomKeyboard(channelOnCooldown.current);
          obj5 = chatInputTextFieldHeight(closure_2[16]);
        }
        tmpResult3 = chatInputProps(closure_2[31]);
        const result = chatInputProps(closure_2[32]).closePortalKeyboardRequest();
        const tmpResult4 = chatInputProps(closure_2[32]);
      },
      dismissKeyboard() {
        const result = chatInputProps(closure_2[33]).dismissGlobalKeyboard();
        const current = chatInputRef.current;
        if (current != null) {
          current.closeCustomKeyboard();
        }
      },
      flushPendingDraftSave() {
        closure_8.flush();
      },
      focus() {
        chatInputTextFieldHeight(closure_2[16]).focus(channelOnCooldown.current);
      },
      focusAccessibility(delay) {
        const result = chatInputProps(closure_2[34]).setAccessibilityFocus({ ref: channelOnCooldown, delay });
      },
      focusPhotosButton() {
        const current = closure_2.current;
        if (current != null) {
          current.focusPhotosButton();
        }
      },
      getApplicationCommandManager() {
        const current = updateContentLength.current;
        let applicationCommandManager;
        if (current != null) {
          applicationCommandManager = current.getApplicationCommandManager();
        }
        return applicationCommandManager;
      },
      getText() {
        return state.current.text;
      },
      handleCancelEditing() {
        const channel = closure_16.current.channel;
        closure_8.cancel();
        const editingMessage = EditMessageStore.getEditingMessage(channel.id);
        if (null != editingMessage) {
          const obj = {
            message_id: editingMessage.id,
            channel_id: null,
            guild_id: null,
            context_action: "edit",
            reason: null,
            is_own_message: null,
          };
          ({ id: obj3.channel_id, guild_id: obj3.guild_id } = channel);
          const obj2 = AnalyticsUtilsDefault;
          obj.reason = LongPressMessageActionSheetUtils.getContextBarCancelReason("edit", "cancel");
          const currentUser = UserStore.getCurrentUser();
          let id;
          if (currentUser != null) {
            id = currentUser.id;
          }
          obj.is_own_message = id === editingMessage.author.id;
          obj2.track(AnalyticEvents.CHAT_CONTEXT_BAR_ACTION_CANCELED, obj);
          MessageActionCreatorsDefault.endEditMessage(channel.id);
          const tmp6Result = MessageActionCreatorsDefault;
        }
      },
      handlePressKey(arg0) {
        const current = props.current;
        ({ pendingEdit, channel } = current);
        if ("\r" === arg0) {
          const current3 = chatInputRef.current;
          let str2;
          if (current3 != null) {
            str2 = current3.getText();
          }
          if (str2 == null) {
            str2 = "";
          }
          if (str2.trim().length > 0) {
            if (null != pendingEdit) {
              const current5 = chatInputRef.current;
              if (current5 != null) {
                current5.handleSaveEditing();
              }
            }
          }
          if (!tmp) {
            const current4 = chatInputRef.current;
            if (current4 != null) {
              current4.handleSend();
            }
          }
        } else if ("UIKeyInputEscape" === arg0) {
          if (null != pendingEdit) {
            const current2 = chatInputRef.current;
            if (current2 != null) {
              current2.handleCancelEditing();
            }
          } else if (null != current.pendingReply) {
            chatInputProps(closure_2[38]).deletePendingReply(channel.id);
            const obj = chatInputProps(closure_2[38]);
          }
        }
      },
      handleSaveEditing(text) {
        function handleSaveEditing(text) {
          const current = chatInputRef.current;
          let result;
          if (current != null) {
            const applicationCommandManager = current.getApplicationCommandManager();
            if (applicationCommandManager != null) {
              result = applicationCommandManager.flagUnresolvedMentionInputs(text);
            }
          }
          if (true !== result) {
            const channel = props.current.channel;
            closure_1_8.cancel();
            const editingMessage = closure_8.getEditingMessage(channel.id);
            if (null != editingMessage) {
              const obj = { channel, isEdit: true };
              const handleLegacyCommandsResult = chatInputProps(dependencyMap[39]).handleLegacyCommands(text, obj);
              let content1;
              if (handleLegacyCommandsResult != null) {
                content1 = handleLegacyCommandsResult.content;
              }
              let content = text;
              if (null != content1) {
                content = handleLegacyCommandsResult.content;
              }
              if (content !== closure_8.getEditingTextValue(channel.id)) {
                const current3 = chatInputRef.current;
                let applicationCommandManager1;
                if (current3 != null) {
                  applicationCommandManager1 = current3.getApplicationCommandManager();
                }
                let mentionGames;
                if (applicationCommandManager1 != null) {
                  mentionGames = applicationCommandManager1.getMentionGames();
                }
                let mentionTimestamps;
                if (applicationCommandManager1 != null) {
                  mentionTimestamps = applicationCommandManager1.getMentionTimestamps();
                }
                let result1 = content;
                if (null != mentionTimestamps) {
                  result1 = content;
                  if (mentionTimestamps.size > 0) {
                    result1 = chatInputProps(dependencyMap[24]).serializeComposerTimestampMentions(
                      content,
                      mentionTimestamps,
                    );
                    const tmp23Result = chatInputProps(dependencyMap[24]);
                  }
                }
                const obj3 = chatInputTextFieldHeight(dependencyMap[18]);
                const parsed = obj3.parse(channel, result1, undefined, mentionGames);
                if (parsed.content !== editingMessage.content) {
                  chatInputTextFieldHeight(dependencyMap[37]).editMessage(channel.id, editingMessage.id, parsed);
                  const tmp8Result = chatInputTextFieldHeight(dependencyMap[37]);
                }
                if (applicationCommandManager1 != null) {
                  const result2 = applicationCommandManager1.clearTimestampMentions();
                }
              }
              const obj7 = chatInputProps(dependencyMap[39]);
              chatInputTextFieldHeight(dependencyMap[37]).endEditMessage(channel.id);
              const current2 = chatInputRef.current;
              if (current2 != null) {
                current2.showSideActions();
              }
              obj5 = chatInputTextFieldHeight(dependencyMap[37]);
            }
          }
        }
        if (null == text) {
          text = ChatInputNativeCommandsDefault.getText(channelOnCooldown.current, ref.current, handleSaveEditing);
        } else {
          handleSaveEditing(text);
        }
      },
      handleSend() {
        if (!ref4.current.sending) {
          ref4.current.sending = true;
          dependencyMap.cancel();
          if (null != threadCreationCallback) {
            const text = chatInputTextFieldHeight(13210).getText(channelOnCooldown.current, ref.current, (text) => {
              const current = chatInputRef.current;
              let result;
              if (current != null) {
                const applicationCommandManager = current.getApplicationCommandManager();
                if (applicationCommandManager != null) {
                  result = applicationCommandManager.flagUnresolvedMentionInputs(text);
                }
              }
              if (true !== result) {
                const obj = { text, params: null };
                const obj2 = {};
                const merged = Object.assign(ref.current);
                obj2.chatInputRef = chatInputRef;
                obj.params = obj2;
                const result1 = ChatInputSendUtils.chatInputValidateContentLength(obj);
                if (null != result1) {
                  const obj3 = { text: result1.content, threadCreationCallback };
                  const result2 = ChatInputSendUtils.chatInputCreateThread(obj3);
                  const current2 = chatInputRef.current;
                  if (current2 != null) {
                    const applicationCommandManager1 = current2.getApplicationCommandManager();
                    if (applicationCommandManager1 != null) {
                      const result3 = applicationCommandManager1.clearTimestampMentions();
                    }
                  }
                  const tmp6Result = ChatInputSendUtils;
                }
              }
            });
            ref4.current.sending = false;
            let obj2 = chatInputTextFieldHeight(13210);
          } else {
            let current = chatInputRef.current;
            let applicationCommandManager = current.getApplicationCommandManager();
            let sendCommandResult;
            if (applicationCommandManager != null) {
              sendCommandResult = applicationCommandManager.sendCommand(
                state.current.text,
                tmp4.current.channel,
                (command, optionValues) => {
                  const obj2 = { applicationCommand: { command, optionValues }, params: null };
                  const obj4 = {};
                  const merged = Object.assign(ref.current);
                  obj4.chatInputRef = chatInputRef;
                  obj2.params = obj4;
                  const result = threadCreationCallback(12654).chatInputSendApplicationCommand(obj2);
                },
              );
            }
            if (!sendCommandResult) {
              const text1 = chatInputTextFieldHeight(13210).getText(channelOnCooldown.current, ref.current, (text) => {
                if (null != props.current.pendingEdit) {
                  closure_1_8.cancel();
                  const current = chatInputRef.current;
                  if (current != null) {
                    current.handleSaveEditing(text);
                  }
                } else {
                  const current3 = chatInputRef.current;
                  let result;
                  if (current3 != null) {
                    const applicationCommandManager = current3.getApplicationCommandManager();
                    if (applicationCommandManager != null) {
                      result = applicationCommandManager.flagUnresolvedMentionInputs(text);
                    }
                  }
                  if (true !== result) {
                    closure_1_8.cancel();
                    const obj = { text, params: null };
                    const obj4 = {};
                    const merged = Object.assign(tmp.current);
                    obj4.chatInputRef = chatInputRef;
                    obj.params = obj4;
                    const result1 = chatInputProps(12654).chatInputHandleSendText(obj);
                    const obj3 = chatInputProps(12654);
                  }
                }
                const keyboardType = chatInputProps(5914).getKeyboardType();
                if (keyboardType === chatInputProps(1634).KeyboardTypes.SYSTEM) {
                  const current2 = chatInputRef.current;
                  current2.focus();
                }
                const obj2 = chatInputProps(5914);
              });
              let obj = chatInputTextFieldHeight(13210);
            }
            ref4.current.sending = false;
          }
          threadCreationCallback = props.current.threadCreationCallback;
        }
      },
      handleSelectGIF(url) {
        url = url.url;
        const current = props.current;
        ({ channel, threadCreationCallback } = current);
        let isChannelOnCooldownResult = channelOnCooldown.isChannelOnCooldown(channel);
        if (!isChannelOnCooldownResult) {
          isChannelOnCooldownResult = 0 === url.length;
        }
        if (!isChannelOnCooldownResult) {
          if (null != threadCreationCallback) {
            const result = threadCreationCallback(url);
          } else {
            const obj2 = chatInputTextFieldHeight(closure_2[37]);
            const id = channel.id;
            const parsed = chatInputTextFieldHeight(closure_2[18]).parse(channel, url);
            const obj4 = {};
            const obj3 = chatInputTextFieldHeight(closure_2[18]);
            const merged = Object.assign(
              chatInputTextFieldHeight(closure_2[37]).getSendMessageOptionsForReply(current.pendingReply),
            );
            obj4.location = closure_14.GIF_REPLY;
            const scheduledMessage = closure_6.getScheduledMessage(channel.id);
            let scheduledTimestamp;
            if (scheduledMessage != null) {
              scheduledTimestamp = scheduledMessage.scheduledTimestamp;
            }
            obj4.scheduledTimestamp = scheduledTimestamp;
            obj2.sendMessage(id, parsed, true, obj4);
            obj5 = chatInputTextFieldHeight(closure_2[37]);
            chatInputProps(closure_2[38]).deletePendingReply(channel.id);
            const obj = chatInputProps(closure_2[38]);
          }
          chatInputRef.current.dismissKeyboard();
        }
      },
      handleSelectSticker(sticker, tokenStart) {
        const current = closure_16.current;
        ({ channel, threadCreationCallback } = current);
        if (!SlowmodeStore.isChannelOnCooldown(channel)) {
          let current2 = sticker;
          if (null != sticker) {
            if (obj8.isStandardSticker(current2)) {
              if (null == StickersStore.getStickerPack(current2.pack_id)) {
                return false;
              }
            }
            const current3 = closure_17.current;
            const text = current3.text;
            let dismissKeyboardResult = chatInputRef;
            const current4 = chatInputRef.current;
            let result;
            if (current4 != null) {
              const applicationCommandManager = current4.getApplicationCommandManager();
              if (applicationCommandManager != null) {
                result = applicationCommandManager.flagUnresolvedMentionInputs(text);
              }
            }
            if (true === result) {
              return false;
            } else {
              let sum = text;
              if (null != tokenStart) {
                const substr = text.slice(0, tokenStart);
                sum = substr + text.slice(current3.selectionEnd);
              }
              const obj = { text: sum, params: null };
              const obj2 = {};
              const merged = Object.assign(closure_16.current);
              obj2.chatInputRef = dismissKeyboardResult;
              obj.params = obj2;
              const result1 = ChatInputSendUtils.chatInputValidateContentLength(obj);
              if (null == result1) {
                return tmp12;
              } else {
                closure_8.cancel();
                if (null != threadCreationCallback) {
                  items = [current2.id];
                  const result2 = threadCreationCallback(sum, items);
                } else {
                  const obj9 = MessageActionCreatorsDefault;
                  const id = channel.id;
                  const items1 = [current2.id];
                  const obj3 = {};
                  const merged1 = Object.assign(
                    MessageActionCreatorsDefault.getSendMessageOptionsForReply(current.pendingReply),
                  );
                  obj3.location = MessageSendLocation.STICKER_REPLY;
                  const scheduledMessage = DraftStore.getScheduledMessage(channel.id);
                  let scheduledTimestamp;
                  if (scheduledMessage != null) {
                    scheduledTimestamp = scheduledMessage.scheduledTimestamp;
                  }
                  obj3.scheduledTimestamp = scheduledTimestamp;
                  obj9.sendStickers(id, items1, result1, obj3);
                  const current5 = dismissKeyboardResult.current;
                  if (current5 != null) {
                    const applicationCommandManager1 = current5.getApplicationCommandManager();
                    if (applicationCommandManager1 != null) {
                      const result3 = applicationCommandManager1.clearTimestampMentions();
                    }
                  }
                  PendingReplyActionCreators.deletePendingReply(channel.id);
                  const tmp29Result2 = PendingReplyActionCreators;
                  DraftActionCreatorsDefault.saveDraft(channel.id, "", DraftType.ChannelMessage);
                  const current6 = dismissKeyboardResult.current;
                  if (current6 != null) {
                    current6.clearText();
                  }
                  const current7 = dismissKeyboardResult.current;
                  if (current7 != null) {
                    current7.showSideActions();
                  }
                  const tmp32Result = DraftActionCreatorsDefault;
                }
                current2 = dismissKeyboardResult.current;
                dismissKeyboardResult = current2.dismissKeyboard();
              }
              const tmp29Result = ChatInputSendUtils;
            }
            obj8 = StickersUtils;
          }
        }
        return false;
      },
      hideSideActions() {
        const current = closure_2.current;
        if (current != null) {
          current.onDismissActions(state.current.focused);
        }
        const current2 = chatInputSetOverflowNode.current;
        if (current2 != null) {
          current2.onDismissActions(state.current.focused);
        }
      },
      handleTextChanged(text) {
        closure_8(text);
        refreshContentLength();
      },
      insertText(addTimestampMentionResult, tokenStart, flag, items1, selectionEnd) {
        let selectionStart = tokenStart;
        if (null == tokenStart) {
          selectionStart = state.current.selectionStart;
        }
        if (selectionEnd == null) {
          selectionEnd = state.current.selectionEnd;
        }
        const current = chatInputRef.current;
        const obj = {
          location: selectionStart,
          length: Math.max(0, selectionEnd - selectionStart),
          text: null,
          nodes: null,
          editId: null,
        };
        let text = addTimestampMentionResult;
        if (flag) {
          text = `${addTimestampMentionResult} `;
        }
        obj.text = text;
        obj.nodes = items1;
        const editId = state.current.editId;
        obj.editId = editId;
        current.replaceRange(obj);
      },
      isFocused() {
        return state.current.focused;
      },
      openCustomKeyboard(keyboardParams) {
        ({ channel, secondaryTextFieldRef } = props.current);
        chatInputTextFieldHeight(closure_2[42])({
          channelId: channel.id,
          chatInputRef,
          chatInputNativeRef: channelOnCooldown,
          keyboardParams,
          secondaryTextFieldRef,
        });
      },
      openSystemKeyboard() {
        const keyboardType = chatInputProps(closure_2[28]).getKeyboardType();
        let keyboardIsOpen = keyboardType === chatInputProps(closure_2[29]).KeyboardTypes.SYSTEM;
        if (keyboardIsOpen) {
          keyboardIsOpen = chatInputProps(closure_2[43]).getKeyboardIsOpen({ includeCustomKeyboard: false });
          const tmpResult = chatInputProps(closure_2[43]);
        }
        if (!keyboardIsOpen) {
          const obj2 = {
            type: chatInputProps(closure_2[29]).KeyboardTypes.SYSTEM,
            context: { keyboardWillOpen: true },
          };
          chatInputProps(closure_2[30]).setKeyboardType(obj2);
          const tmpResult2 = chatInputProps(closure_2[30]);
          chatInputTextFieldHeight(closure_2[16]).openSystemKeyboard(channelOnCooldown.current);
          obj5 = chatInputTextFieldHeight(closure_2[16]);
        }
        const obj = chatInputProps(closure_2[28]);
      },
      replaceRange(arg0) {
        chatInputTextFieldHeight(closure_2[16]).replaceRange(channelOnCooldown.current, arg0);
      },
      setSelectedRange(arg0, arg1) {
        chatInputTextFieldHeight(closure_2[16]).setSelectedRange(channelOnCooldown.current, arg0, arg1);
      },
      setText(text) {
        if (null != channelOnCooldown.current) {
          ChatInputNativeCommandsDefault.setText(tmp.current, text);
          closure_17.current.textPrev = closure_17.current.text;
          closure_17.current.text = text;
          const current = updateContentLength.current;
          if (current != null) {
            current.updateState();
          }
          refreshContentLength(true);
        }
      },
      showSideActions() {
        const current = closure_2.current;
        if (current != null) {
          current.onShowActions(state.current.focused);
        }
        const current2 = chatInputSetOverflowNode.current;
        if (current2 != null) {
          current2.onShowActions(state.current.focused);
        }
      },
      updateNativeTextBlocksThrottled(chatInputNodes, editId) {
        closure_2(chatInputNodes, editId);
      },
      updateChatInputContainerHeightDebounced(height) {
        channelOnCooldown(height);
      },
    };
    return {
      chatInputRefObject: obj5,
      chatInputRefObjectCallback() {
        return obj5;
      },
      refreshContentLength,
      selectOverflow() {
        const tmp = refreshContentLength(true);
        let composerOverflow = null != tmp;
        if (composerOverflow) {
          composerOverflow = ChatInputContentLength.selectComposerOverflow(closure_22, closure_17.current, tmp);
        }
        return composerOverflow;
      },
      disposeContentLength() {
        closure_6.cancel();
        if (_undefined2 != null) {
          _undefined2.cancel();
        }
        _undefined2 = undefined;
        closure_2.cancel();
        if (_undefined != null) {
          _undefined.dispose();
        }
        _undefined = undefined;
      },
    };
  }, items3);
  let refreshContentLength = memo.refreshContentLength;
  const selectOverflow = memo.selectOverflow;
  const disposeContentLength = memo.disposeContentLength;
  const chatInput = noop.useRef(memo.chatInputRefObject);
  const map = new Map();
  const tmp7 = chatInputTextFieldHeight(10073)();
  const items4 = [chatInputAppCommandManager];
  const items5 = [chatInputProps.channel.id];
  const stateFromStores = chatInputProps(504).useStateFromStores(
    items4,
    () => ApplicationCommandStore.getActiveCommand(chatInputProps.channel.id),
    items5,
  );
  const tmp9 = propsPrev();
  const overflow = tmp9;
  const items6 = [tmp9];
  const effect3 = noop.useEffect(() => {
    const convertToNativeStyleResult = ChatInputParser.convertToNativeStyle(overflow.overflow);
    closure_13.current = convertToNativeStyleResult;
    const current = ref.current;
    if (null != current) {
      const obj2 = {};
      const merged = Object.assign(current);
      obj2.style = convertToNativeStyleResult;
      tmp2.current = obj2;
      const current2 = chatInputAppCommandManager.current;
      let applicationCommandManager;
      if (current2 != null) {
        applicationCommandManager = current2.getApplicationCommandManager();
      }
      const current3 = chatInput.current;
      let chatInputNodes;
      if (applicationCommandManager != null) {
        chatInputNodes = applicationCommandManager.chatInputNodes;
      }
      if (chatInputNodes == null) {
        chatInputNodes = [];
      }
      const result = current3.updateNativeTextBlocksThrottled(chatInputNodes, state.current.editId);
    }
  }, items6);
  const items7 = [tmp7, stateFromStores, chatInputProps.channel.id, refreshContentLength];
  const effect4 = noop.useEffect(() => {
    const id = propsPrev.current.channel.id;
    let tmp = id !== chatInputProps.channel.id;
    if (tmp) {
      tmp = id !== FakePlaceholderPrivateChannel.FAKE_PLACEHOLDER_PRIVATE_CHANNEL_ID;
    }
    if (!tmp) {
      refreshContentLength(true);
    }
  }, items7);
  const items8 = [disposeContentLength];
  const effect5 = noop.useEffect(() => disposeContentLength, items8);
  const imperativeHandle = noop.useImperativeHandle(chatInputProps.ref, memo.chatInputRefObjectCallback);
  const items9 = [selectOverflow];
  return noop.useMemo(
    () => ({
      chatInput,
      chatInputCharCounter,
      chatInputCover,
      chatInputActions,
      chatInputRightActions,
      chatInputAutocomplete,
      chatInputEmojiSuggestions,
      chatInputAppCommandManager,
      chatInputNative,
      chatInputSendButton,
      chatInputTextFlushedResponses,
      props,
      propsPrev,
      state,
      selectOverflow,
    }),
    items9,
  );
}
