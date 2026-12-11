// discord_app/modules/chat_input/native/accessories/ChatInputSendUtils.tsx
import util from "../../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import PremiumUtilsDefault from "../../../../utils/PremiumUtils.tsx";
import AlertActionCreatorsDefault from "../../../../actions/AlertActionCreators.tsx";
import FileUtils from "../../../../utils/FileUtils.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import DraftActionCreatorsDefault from "../../../../actions/DraftActionCreators.tsx";
import MessageParserDefault from "../../../messages/MessageParser.tsx";
import ForumPostMediaUtils from "../../../forums/ForumPostMediaUtils.tsx";
import useMessageMaxLength from "../../../messages/useMessageMaxLength.tsx";
import UploadAttachmentActionCreatorsDefault from "../../../../actions/UploadAttachmentActionCreators.tsx";
import handleUploadAttachmentErrors from "../../../media_uploads/handleUploadAttachmentErrors.native.tsx";
import PremiumUpsellUtilsDefault from "../../../../utils/native/PremiumUpsellUtils.tsx";
import ChatRestrictions from "../../../../utils/ChatRestrictions.tsx";
import ChatInputCommandOptionParser from "../ChatInputCommandOptionParser.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import DraftStore from "../../../../stores/DraftStore.tsx";
import SlowmodeStore from "../../../../stores/SlowmodeStore.tsx";
import UploadAttachmentStore from "../../../../stores/UploadAttachmentStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function recoverDraft(chatInputRef) {
  ({ channel, content, attachmentsToUpload } = chatInputRef);
  let tmp = attachmentsToUpload.length > 0;
  if (tmp) {
    tmp = 0 === UploadAttachmentStore.getUploadCount(channel.id, DraftType.ChannelMessage);
  }
  if (tmp) {
    const obj2 = {
      channelId: channel.id,
      uploads: attachmentsToUpload,
      draftType: DraftType.ChannelMessage,
      resetState: true,
    };
    UploadAttachmentActionCreatorsDefault.setUploads(obj2);
  }
  let tmp8 = "" !== content;
  if (tmp8) {
    tmp8 = "" === DraftStore.getDraft(channel.id, DraftType.ChannelMessage);
  }
  if (tmp8) {
    DraftActionCreatorsDefault.saveDraft(channel.id, content, DraftType.ChannelMessage);
    const current = chatInputRef.chatInputRef.current;
    if (current != null) {
      current.setText(content);
    }
  }
}
function chatInputSendMessage(params) {
  ({ text, parsedMessage, tts } = params);
  if (tts === undefined) {
    tts = false;
  }
  params = params.params;
  const channel = params.channel;
  const chatInputRef = params.chatInputRef;
  ({ hasAttachmentsToUpload, analyticsLocations: dependencyMap } = params);
  let parsed;
  items = undefined;
  let scheduledTimestamp;
  if ("" === text) {
    let obj2 = { message: null };
    const _HermesInternal = HermesInternal;
    obj2.message = "Empty text from " + tmp;
    chatInputRef(1244).addBreadcrumb(obj2);
    let obj = chatInputRef(1244);
  }
  chatInputRef(8294).saveDraft(channel.id, "", scheduledTimestamp.ChannelMessage);
  const current = chatInputRef.current;
  if (current != null) {
    current.clearText();
  }
  const current2 = chatInputRef.current;
  if (current2 != null) {
    current2.showSideActions();
  }
  let obj3 = chatInputRef(8294);
  const handleLegacyCommandsResult = channel(12424).handleLegacyCommands(text, { channel, isEdit: false });
  let tmp14 = tts;
  parsed = parsedMessage;
  let tmp16 = text;
  if (null != handleLegacyCommandsResult) {
    if (null != handleLegacyCommandsResult.content) {
      text = handleLegacyCommandsResult.content;
    }
    if (null != handleLegacyCommandsResult.tts) {
      tts = handleLegacyCommandsResult.tts;
    }
    tmp14 = tts;
    parsed = parsedMessage;
    tmp16 = text;
  }
  const current3 = chatInputRef.current;
  let applicationCommandManager;
  if (current3 != null) {
    applicationCommandManager = current3.getApplicationCommandManager();
  }
  if (applicationCommandManager != null) {
    const mentionGames = applicationCommandManager.getMentionGames();
  }
  let mentionTimestamps;
  if (applicationCommandManager != null) {
    mentionTimestamps = applicationCommandManager.getMentionTimestamps();
  }
  let result = tmp16;
  if (null != mentionTimestamps) {
    result = tmp16;
    if (mentionTimestamps.size > 0) {
      result = tmp12(12425).serializeComposerTimestampMentions(tmp16, mentionTimestamps);
      const tmp12Result = tmp12(12425);
    }
  }
  if (parsed == null) {
    const tmp6Result = tmp6(8633);
    parsed = tmp6Result.parse(channel, result, undefined, mentionGames);
  }
  parsed.tts = tmp14;
  const obj5 = {};
  const obj4 = channel(12424);
  const merged = Object.assign(chatInputRef(6060).getSendMessageOptionsForReply(params.pendingReply));
  obj5.location = MessageSendLocation.CHAT_INPUT;
  const id = channel.id;
  if (hasAttachmentsToUpload) {
    let uploads = UploadAttachmentStore.getUploads(id, tmp8.ChannelMessage);
    if (null == uploads) {
      uploads = [];
    } else {
      tmp6(9970).clearAll(id, tmp8.ChannelMessage);
      const tmp6Result6 = tmp6(9970);
    }
  } else {
    items = [];
    if (!hasAttachmentsToUpload) {
      hasAttachmentsToUpload = "" !== parsed.content;
    }
    if (!hasAttachmentsToUpload) {
      const obj6 = { message: "Parsed empty message content from text", data: null };
      const obj7 = { text: tmp16 };
      obj6.data = obj7;
      tmp6(1244).addBreadcrumb(obj6);
      const tmp6Result7 = tmp6(1244);
    }
    const scheduledMessage = items.getScheduledMessage(channel.id);
    scheduledTimestamp = undefined;
    if (scheduledMessage != null) {
      scheduledTimestamp = scheduledMessage.scheduledTimestamp;
    }
    tmp12(12069).deletePendingReply(channel.id);
    if (applicationCommandManager != null) {
      const result1 = applicationCommandManager.clearTimestampMentions();
    }
    const tmp6Result8 = tmp6(6060);
    const id2 = channel.id;
    const obj8 = {};
    const merged1 = Object.assign(obj5);
    obj8.scheduledTimestamp = scheduledTimestamp;
    obj8.attachmentsToUpload = items;
    obj8.onAttachmentUploadError = function onAttachmentUploadError(file, code, reason) {
      const obj = handleUploadAttachmentErrors;
      if (obj.handleUploadMessageAttachmentsErrors(obj2)) {
        const obj3 = { channel, chatInputRef, content: parsed.content, attachmentsToUpload: items };
        recoverDraft(obj3);
      }
      obj2 = { file, guildId: channel.getGuildId(), analyticsLocations, code, reason };
    };
    const tmp12Result2 = tmp12(12069);
    tmp6Result8.sendMessage(id2, parsed, undefined, obj8).catch((error) => {
      if (null != scheduledTimestamp) {
        const obj = { channel, chatInputRef, content: parsed.content, attachmentsToUpload: items };
        recoverDraft(obj);
      }
      throw error;
    });
    const sendMessageResult = tmp6Result8.sendMessage(id2, parsed, undefined, obj8);
  }
  const tmp6Result5 = chatInputRef(6060);
}
function chatInputValidateContentLength(arg0) {
  ({ text, params } = arg0);
  const current = params.chatInputRef.current;
  let applicationCommandManager;
  if (current != null) {
    applicationCommandManager = current.getApplicationCommandManager();
  }
  let mentionGames;
  if (applicationCommandManager != null) {
    mentionGames = applicationCommandManager.getMentionGames();
  }
  let mentionTimestamps;
  if (applicationCommandManager != null) {
    mentionTimestamps = applicationCommandManager.getMentionTimestamps();
  }
  let result = text;
  if (null != mentionTimestamps) {
    result = text;
    if (mentionTimestamps.size > 0) {
      result = ChatInputCommandOptionParser.serializeComposerTimestampMentions(text, mentionTimestamps);
    }
  }
  const parsed = MessageParserDefault.parse(params.channel, result, undefined, mentionGames);
  if (parsed.content.length <= obj3.getMaxMessageLength()) {
    return parsed;
  } else {
    if (tmp7Result.canUseIncreasedMessageLength(UserStore.getCurrentUser())) {
      const obj4 = { title: null, body: null };
      const intl = util.intl;
      obj4.title = intl.string(util.t.l8rYLt);
      const intl2 = util.intl;
      const obj5 = { currentLength: length, maxLength: null };
      const tmp7Result4 = AlertActionCreatorsDefault;
      obj5.maxLength = useMessageMaxLength.getMaxMessageLength();
      obj4.body = intl2.formatToPlainString(util.t.FfjF15, obj5);
      tmp7Result4.show(obj4);
      const tmp10Result = useMessageMaxLength;
      const obj6 = { type: "Message Too Long Alert iOS", message_content_length: length };
      AnalyticsUtilsDefault.track(constants.OPEN_MODAL, obj6);
      const tmp7Result5 = AnalyticsUtilsDefault;
    } else {
      const obj7 = {
        initialUpsellKey: constants3.LONGER_MESSAGE,
        analyticsLocation: {},
        analyticsLocations: params.analyticsLocations,
        analyticsProperties: null,
      };
      const obj8 = { type: PremiumUpsellTypes.MESSAGE_LENGTH_UPSELL };
      obj7.analyticsProperties = obj8;
      const result1 = PremiumUpsellUtilsDefault.handleShowUpsellAlert(obj7);
      const tmp7Result6 = PremiumUpsellUtilsDefault;
    }
    tmp7Result = PremiumUtilsDefault;
  }
  obj3 = useMessageMaxLength;
}
function showFileSizeExceededAlert(c8, largestFileSize) {
  const currentUser = UserStore.getCurrentUser();
  if (obj.canUploadLargeFiles(currentUser)) {
    const obj2 = { title: null, body: null };
    const intl = util.intl;
    obj2.title = intl.string(util.t["/tGlcj"]);
    const intl2 = util.intl;
    const obj3 = { maxSize: null };
    const tmp2Result = AlertActionCreatorsDefault;
    obj3.maxSize = FileUtils.sizeString(c8);
    obj2.body = intl2.formatToPlainString(util.t.fxEKdS, obj3);
    tmp2Result.show(obj2);
  } else {
    const obj4 = {
      initialUpsellKey: constants3.UPLOAD,
      analyticsLocation: null,
      analyticsLocations: null,
      analyticsProperties: null,
      largestFileSize: null,
    };
    const obj5 = { section: constants2.FILE_UPLOAD_POPOUT };
    obj4.analyticsLocation = obj5;
    items = [AnalyticsLocationDefault.FILE_UPLOAD_POPOUT];
    obj4.analyticsLocations = items;
    const obj6 = { type: PremiumUpsellTypes.UPLOAD_ERROR_UPSELL };
    obj4.analyticsProperties = obj6;
    obj4.largestFileSize = largestFileSize;
    const result = PremiumUpsellUtilsDefault.handleShowUpsellAlert(obj4);
    const tmp2Result2 = PremiumUpsellUtilsDefault;
  }
  obj = PremiumUtilsDefault;
}
let closure_18 = async function _chatInputSendApplicationCommand(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          let params;
          ({ command: closure_129_0, optionValues: closure_129_1 } = _require.applicationCommand);
          params = _require.params;
          let channel;
          let chatInputRef;
          closure_129_5 = undefined;
          c3 = 1;
          c4 = 1;
          return { value: "formatToPlainString", done: null };
        }
      } else if (1 === tmp5) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          channel = params.channel;
          chatInputRef = params.chatInputRef;
          const current = chatInputRef.current;
          if (current != null) {
            current.clearText();
          }
          const obj6 = {
            applicationId: closure_129_0.applicationId,
            channel: params.channel,
            commandIntegrationTypes: closure_129_0.integration_types,
          };
          c3 = 3;
          c4 = 1;
          const obj7 = {
            value: closure_130_0(closure_130_2[30]).installApplicationOnDemandIfNeeded(obj6),
            done: false,
          };
          return obj7;
        }
      } else {
        if (2 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj9 = { value, done: true };
            return obj9;
          } else {
            closure_129_5 = value;
            let tmp20 =
              closure_129_0.inputType === closure_130_0(closure_130_2[33]).ApplicationCommandInputType.BUILT_IN_TEXT;
            if (tmp20) {
              tmp20 = null != closure_129_5;
            }
            if (tmp20) {
              const obj10 = {
                text: closure_129_5.content,
                parsedMessage: "t",
                tts: closure_129_5.tts,
                source: null,
                params,
              };
              closure_130_15(obj10);
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj11 = { value, done: true };
          return obj11;
        } else if (value.isAuthorized) {
          const obj = { command: closure_129_0, optionValues: closure_129_1, context: null, maxSizeCallback: null };
          const tmp10 = closure_130_1(closure_130_2[31]);
          const obj12 = { channel, type: "channel" };
          obj.context = closure_130_0(closure_130_2[32]).getCommandContext(obj12);
          obj.maxSizeCallback = closure_130_17;
          c3 = 2;
          c4 = 1;
          const obj13 = { value: tmp10(obj), done: false };
          return obj13;
        }
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp37) {
      c4 = tmp;
      throw tmp37;
    }
  }
};
const DraftType = fn(8271).DraftType;
const Constants = fn(1071);
({ AnalyticEvents: closure_9, AnalyticsSections: closure_10, UpsellTypes: closure_11 } = Constants);
const MessageSendLocation = fn(5243).MessageSendLocation;
const PremiumUpsellTypes = fn(1391).PremiumUpsellTypes;
const size = fn(2);
let result = size.fileFinishedImporting("modules/chat_input/native/accessories/ChatInputSendUtils.tsx");

export { chatInputValidateContentLength };
export function chatInputHandleSendText(text) {
  text = text.text;
  const require = text;
  const params = text.params;
  dependencyMap = undefined;
  const channel = params.channel;
  if (!SlowmodeStore.isChannelOnCooldown(channel)) {
    if (0 !== text.length) {
      let obj = { text, params };
      const tmp2 = chatInputValidateContentLength(obj);
      dependencyMap = tmp2;
      if (null != tmp2) {
        const RESTRICTIONS = ChatRestrictions.RESTRICTIONS;
        const iter = RESTRICTIONS[Symbol.iterator]();
        while (iter !== undefined) {
          let checkResult = iter.next().check(text, channel, null != channel.getGuildId());
          if (false !== checkResult) {
            let obj2 = params(5666);
            let obj3 = { title: null, body: null, confirmText: null, onConfirm: null, cancelText: null };
            let intl = util.intl;
            obj3.title = intl.string(util.t.mY3Y38);
            obj3.body = checkResult.body;
            let intl2 = util.intl;
            obj3.confirmText = intl2.string(util.t.KJnHq3);
            obj3.onConfirm = function onConfirm() {
              chatInputSendMessage({ text, parsedMessage, tts: "backgroundColor", source: null, params });
            };
            let intl3 = util.intl;
            obj3.cancelText = intl3.string(util.t.fsBWmS);
            let showResult = obj2.show(obj3);
            iter.return();
          }
        }
        const uploads = UploadAttachmentStore.getUploads(channel.id, DraftType.ChannelMessage);
        if (null != uploads) {
          if (obj4.shouldShowAddMediaToOriginalPostModal(uploads, channel.id)) {
            const obj5 = {
              threadId: channel.id,
              attachments: uploads,
              sendMessage() {
                const obj = {
                  text,
                  parsedMessage,
                  tts: "backgroundColor",
                  source: 0.0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000013135953593476075,
                  params,
                };
                chatInputSendMessage(obj);
              },
            };
            params(5668).openLazy(tmp19(2125)(12428, tmp20.paths), "add-media-to-original-forum-post", obj5);
            const obj6 = params(5668);
          }
          obj4 = ForumPostMediaUtils;
          tmp19 = require;
          tmp20 = dependencyMap;
        }
        const obj7 = { text, parsedMessage: tmp2, tts: "backgroundColor", source: "t", params };
        chatInputSendMessage(obj7);
      }
    }
  }
}
export function chatInputCreateThread(text) {
  text = text.text;
  if (text.length > obj.getMaxMessageLength()) {
    if (!obj2.canUseIncreasedMessageLength(UserStore.getCurrentUser())) {
      const obj3 = { initialUpsellKey: constants3.LONGER_MESSAGE, analyticsProperties: null };
      const obj4 = { type: PremiumUpsellTypes.MESSAGE_LENGTH_UPSELL };
      obj3.analyticsProperties = obj4;
      const result = PremiumUpsellUtilsDefault.handleShowUpsellAlert(obj3);
      const tmp2Result = PremiumUpsellUtilsDefault;
    }
    obj2 = PremiumUtilsDefault;
  }
  const result1 = text.threadCreationCallback(text);
  obj = useMessageMaxLength;
}
export { showFileSizeExceededAlert };
export function chatInputSendApplicationCommand() {
  const self = this;
  const apply = closure_18.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
