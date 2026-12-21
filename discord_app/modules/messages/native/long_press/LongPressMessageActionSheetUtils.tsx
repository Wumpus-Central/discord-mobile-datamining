// discord_app/modules/messages/native/long_press/LongPressMessageActionSheetUtils.tsx
import SnowflakeUtilsDefault from "../../../../utils/SnowflakeUtils.tsx";
import router_utils from "../../../routing/router_utils.tsx";
import ComponentDispatchUtils from "../../../../utils/ComponentDispatchUtils.tsx";
import util from "../../../../intl/index.native.tsx";
import AnalyticsUtilsDefault from "../../../../utils/AnalyticsUtils.tsx";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import AlertActionCreatorsDefault from "../../../../actions/AlertActionCreators.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ChannelUtils from "../../../../utils/ChannelUtils.tsx";
import ToastUtils from "../../../toast/native/ToastUtils.tsx";
import MessageActionCreatorsDefault from "../../../../actions/MessageActionCreators.tsx";
import AnalyticsLocationDefault from "../../../app_analytics/AnalyticsLocation.tsx";
import ClipboardUtils from "../../../../utils/ClipboardUtils.native.tsx";
import ChannelActionCreatorsDefault from "../../../../actions/ChannelActionCreators.tsx";
import ThreadActionCreatorsDefault from "../../../threads/ThreadActionCreators.tsx";
import MediaSourceUtil from "../../../media_viewer/native/MediaSourceUtil.tsx";
import ForumComposerModalActionCreators from "../../../forums/native/composer/ForumComposerModalActionCreators.tsx";
import SavedMessageHelpers from "../../../saved_messages/SavedMessageHelpers.native.tsx";
import SavedMessageSources from "../../../saved_messages/SavedMessageSources.tsx";
import showLongPressMessageActionSheet from "showLongPressMessageActionSheet.tsx";
import PendingReplyActionCreators from "../../../replies/PendingReplyActionCreators.tsx";
import ChannelPinActionCreatorsDefault from "../../../../actions/ChannelPinActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import PendingReplyStore from "../../../replies/PendingReplyStore.tsx";
import EditMessageStore from "../../../../stores/EditMessageStore.tsx";
import UploadStore from "../../../../stores/UploadStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import SendMessageOptionsStore from "../../SendMessageOptionsStore.tsx";

require = fn;
function handleEdit(id, isForumPost, current, source) {
  let flag = arg4;
  if (arg4 === undefined) {
    flag = false;
  }
  if (isForumPost.isForumPost()) {
    if (isForumPost.id === obj.castMessageIdAsChannelId(id.id)) {
      if (null != isForumPost.parent_id) {
        PendingReplyActionCreators.deletePendingReply(isForumPost.id);
        const obj6 = {
          guildId: null,
          parentChannelId: null,
          threadId: null,
          messageId: null,
          isEdit: true,
          analyticsLocations: null,
          analyticsLocationObject: null,
        };
        ({ guild_id: obj9.guildId, parent_id: obj9.parentChannelId, id: obj9.threadId } = isForumPost);
        obj6.messageId = id.id;
        items = [AnalyticsLocationDefault.FORUM_CHANNEL, AnalyticsLocationDefault.GUILD_CHANNEL];
        obj6.analyticsLocations = items;
        const obj10 = {
          page: constants3.GUILD_CHANNEL,
          section: constants4.FORUM_POST_HEADER,
          object: constants2.CONTEXT_MENU,
        };
        obj6.analyticsLocationObject = obj10;
        const result = ForumComposerModalActionCreators.openCreateForumPostModal(obj6);
      }
    }
    obj = SnowflakeUtilsDefault;
  }
  if (flag) {
    if ("message_swipe" === source) {
      if (EditMessageStore.isEditing(isForumPost.id, id.id)) {
        const currentUser = UserStore.getCurrentUser();
        const obj16 = {
          message_id: id.id,
          channel_id: null,
          guild_id: null,
          context_action: "edit",
          reason: "swipe_edit_undo",
          is_own_message: null,
        };
        ({ id: obj5.channel_id, guild_id: obj5.guild_id } = isForumPost);
        let tmp15 = null != currentUser;
        if (tmp15) {
          tmp15 = currentUser.id === id.author.id;
        }
        obj16.is_own_message = tmp15;
        AnalyticsUtilsDefault.track(constants.CHAT_CONTEXT_BAR_ACTION_CANCELED, obj16);
        MessageActionCreatorsDefault.endEditMessage(isForumPost.id);
        if (current != null) {
          const current2 = current.current;
          if (current2 != null) {
            current2.dismissKeyboard();
          }
        }
        const tmp11Result = MessageActionCreatorsDefault;
      }
    }
  }
  const pendingReply = PendingReplyStore.getPendingReply(isForumPost.id);
  if (null != pendingReply) {
    const currentUser1 = UserStore.getCurrentUser();
    const obj17 = {
      message_id: id.id,
      channel_id: null,
      guild_id: null,
      context_action: "reply",
      reason: null,
      is_own_message: null,
    };
    ({ id: obj12.channel_id, guild_id: obj12.guild_id } = isForumPost);
    if ("message_swipe" === source) {
      let str3 = "swipe_edit";
    } else if ("action_sheet" === source) {
      str3 = "action_sheet_edit";
    } else {
      str3 = "pressed_cancel";
    }
    obj17.reason = str3;
    obj17.is_own_message = null != currentUser1 && currentUser1.id === pendingReply.message.author.id;
    AnalyticsUtilsDefault.track(constants.CHAT_CONTEXT_BAR_ACTION_CANCELED, obj17);
  }
  PendingReplyActionCreators.deletePendingReply(isForumPost.id);
  const result1 = MessageActionCreatorsDefault.startEditMessageRecord(isForumPost.id, id, source);
  if (current != null) {
    current = current.current;
    if (current != null) {
      current.openSystemKeyboard();
    }
  }
}
function handleCopyMessageLink(channel, id2, announceAsyncCompletion) {
  AnalyticsUtilsDefault.track(constants.MESSAGE_LINK_COPIED, { message_id: id2, channel: channel.id });
  const obj2 = { message_id: id2, channel: channel.id };
  const channelPermalink = ChannelUtils.getChannelPermalink(channel.guild_id, channel.id, id2);
  if (null != channelPermalink) {
    ClipboardUtils.copy(channelPermalink);
    const intl = util.intl;
    let stringResult = intl.string(util.t["+5kSoW"]);
    if (null != announceAsyncCompletion) {
      stringResult = announceAsyncCompletion(stringResult, "assertive");
      const nextPromise = stringResult.then(() =>
        id(fileSize[12]).hideActionSheet(channel(fileSize[13]).ACTION_SHEET_KEY),
      );
    } else {
      tmp9();
    }
    const tmp4Result = ClipboardUtils;
  } else if (null != announceAsyncCompletion) {
    ActionSheetActionCreatorsDefault.hideActionSheet(showLongPressMessageActionSheet.ACTION_SHEET_KEY);
    const tmpResult = ActionSheetActionCreatorsDefault;
  }
}
let closure_25 = async function _handleSendDM() {
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0) => {
    closure_2 = tmp3;
    await ChannelActionCreatorsDefault.openPrivateChannel({ recipientIds });
    if (1 === tmp7) {
      c4 = 0;
      closure_129_0 = closure_3;
      const result = closure_130_0(closure_130_3[34]).presentPrivateChannelOpenFailed(closure_129_0);
      c6 = 3;
      closure_130_0(closure_130_3[34]);
    } else if (arg0 === 1) {
      c6 = 3;
      throw value;
    } else if (arg0 !== 2) {
      c4 = 0;
    }
    return value;
  })();
};
const isMessageComponentsV2 = fn(5242).isMessageComponentsV2;
const Constants = fn(1071);
({
  AnalyticEvents: closure_11,
  AnalyticsObjects: closure_12,
  AnalyticsPages: map1,
  AnalyticsSections: closure_14,
  ComponentActions: closure_15,
  GIF_RE_IOS: closure_16,
  MediaType: closure_17,
  MessageStates: closure_18,
  MessageTypes: closure_19,
} = Constants);
const isStaticChannelRoute = fn(5157).isStaticChannelRoute;
let closure_21 = fn(6630).EXPLICIT_MEDIA_FALSE_POSITIVE_ACTION_SHEET_KEY;
const jsx = fn(21).jsx;
let size = fn(2);
let result = size.fileFinishedImporting("modules/messages/native/long_press/LongPressMessageActionSheetUtils.tsx");

export function getContextBarCancelReason(edit, cancel) {
  if ("message_swipe" === cancel) {
    let str6 = "swipe_reply";
    if ("reply" === edit) {
      str6 = "swipe_edit";
    }
    return str6;
  } else if ("action_sheet" === cancel) {
    let str4 = "action_sheet_reply";
    if ("reply" === edit) {
      str4 = "action_sheet_edit";
    }
    return str4;
  } else if ("cancel" === cancel) {
    return "pressed_cancel";
  }
}
export { handleEdit };
export function handleCreateThread(guild_id, id) {
  let str = Message;
  if (Message === undefined) {
    str = "Message";
  }
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  const result = ThreadActionCreatorsDefault.openThreadCreationForMobile(guild_id, id, str);
  let result1 = null == id;
  if (!result1) {
    const obj2 = NavigationRouteUtils;
    result1 = obj2.navigateToCreateThread(guild_id.guild_id, SnowflakeUtilsDefault.castMessageIdAsChannelId(id.id));
    const tmpResult = SnowflakeUtilsDefault;
  }
  if (!result1) {
    const obj4 = router_utils;
    obj4.transitionToGuild(guild_id.guild_id, SnowflakeUtilsDefault.castMessageIdAsChannelId(id.id));
    const tmpResult2 = SnowflakeUtilsDefault;
  }
}
export { handleCopyMessageLink };
export function handleCopyId(id, fn) {
  ClipboardUtils.copy(id);
  const intl = util.intl;
  if (null != fn) {
    const promise = fn(stringResult, "assertive");
    const nextPromise = fn(stringResult, "assertive").then(() =>
      id(fileSize[12]).hideActionSheet(channel(fileSize[13]).ACTION_SHEET_KEY),
    );
  } else {
    tmp3();
  }
  return nextPromise;
}
export function longPressMessageOptionHandler(arg0) {
  ({ label, message, channel } = arg0);
  ({ chatInputRef, selectedMedia, actionSheetSource, onActionExecuted, onBack, disabled } = arg0);
  ({ analyticsLocations, announceAsyncCompletion } = arg0);
  if (disabled === undefined) {
    disabled = false;
  }
  id = undefined;
  ({ guild_id, id } = channel);
  const id2 = message.id;
  if (!disabled) {
    if (obj.isIOS()) {
      if (tmpResult.getIsScreenReaderEnabled()) {
        let intl = channel(1114).intl;
        if (intl.string(channel(1114).t.JrGD7E) !== label) {
          const intl32 = channel(1114).intl;
          if (intl32.string(channel(1114).t.Xrt5Po) !== label) {
            const intl33 = channel(1114).intl;
            if (intl33.string(channel(1114).t["92CPQ+"]) !== label) {
              let intl2 = channel(1114).intl;
              if (intl2.string(channel(1114).t["8xHmxo"]) !== label) {
                const intl3 = channel(1114).intl;
              }
            }
          }
        }
      }
      tmpResult = channel(5810);
    }
    const intl4 = channel(1114).intl;
    let tmp4 = label !== intl4.string(channel(1114).t.PHjkRE);
    if (tmp4) {
      tmp4 = null == announceAsyncCompletion;
    }
    if (tmp4) {
      id(5736).hideActionSheet();
      let obj3 = id(5736);
    }
    const intl5 = channel(1114).intl;
    if (intl5.string(channel(1114).t["+78Pfm"]) !== label) {
      const intl34 = channel(1114).intl;
      if (intl34.string(channel(1114).t.n5EBAJ) !== label) {
        const intl35 = channel(1114).intl;
        if (intl35.string(id(3136)["1D+vqy"]) === label) {
          if (tmpResult29.canReportMessageToMods(message)) {
            let result = channel(8392).showReportToModMessageModal(message);
            const tmpResult30 = channel(8392);
          }
          tmpResult29 = channel(11388);
        } else {
          const intl36 = channel(1114).intl;
          if (intl36.string(channel(1114).t.k5WiPf) === label) {
            if (message.type === constants8.THREAD_STARTER_MESSAGE) {
              if (null != message.messageReference) {
                const guild_id2 = message.messageReference.guild_id;
                if (null != guild_id2) {
                  channel(1100).transitionToGuild(guild_id2, tmp146, tmp145);
                  const tmpResult31 = channel(1100);
                }
              }
            }
          } else {
            const intl37 = channel(1114).intl;
            if (intl37.string(channel(1114).t["+TSRGD"]) === label) {
              channel(5867).transitionToMessage(id, id2, { navigationReplace: true });
              const tmpResult32 = channel(5867);
            } else {
              const intl38 = channel(1114).intl;
              if (intl38.string(channel(1114).t.zBoHlf) === label) {
                channel(7768).copy(id2);
                const intl31 = channel(1114).intl;
                const tmpResult33 = channel(7768);
                if (null != announceAsyncCompletion) {
                  const tmp3Result = announceAsyncCompletion(stringResult, "assertive");
                  const nextPromise = announceAsyncCompletion(stringResult, "assertive").then(() =>
                    id(fileSize[12]).hideActionSheet(channel(fileSize[13]).ACTION_SHEET_KEY),
                  );
                } else {
                  tmp139();
                }
                let tmp9 = nextPromise;
                stringResult = intl31.string(channel(1114).t.svRBmK);
              } else {
                const intl39 = channel(1114).intl;
                if (intl39.string(channel(1114).t.P8tvKG) === label) {
                  const user = UserStore.getUser(message.author.id);
                  if (null != user) {
                    if (chatInputRef != null) {
                      const current7 = chatInputRef.current;
                      if (current7 != null) {
                        const _HermesInternal = HermesInternal;
                        current7.insertText("@" + tmp152(5499).getUserTag(user, { decoration: "never" }), null, true);
                        const tmp152Result = tmp152(5499);
                      }
                    }
                    if (chatInputRef != null) {
                      const current8 = chatInputRef.current;
                      if (current8 != null) {
                        current8.focus();
                      }
                    }
                    if (chatInputRef != null) {
                      const current9 = chatInputRef.current;
                      if (current9 != null) {
                        current9.openSystemKeyboard();
                      }
                    }
                  }
                } else {
                  const intl40 = channel(1114).intl;
                  if (intl40.string(channel(1114).t.cduTBL) === label) {
                    let obj2 = {
                      userId: message.author.id,
                      channelId: id,
                      messageId: message.id,
                      sourceAnalyticsLocations: analyticsLocations,
                    };
                    tmp152(5879)(obj2);
                  } else {
                    const intl41 = channel(1114).intl;
                    if (intl41.string(channel(1114).t.fsBWmS) === label) {
                      handleEdit(message, channel, chatInputRef, "action_sheet");
                    } else {
                      const intl42 = channel(1114).intl;
                      if (intl42.string(channel(1114).t.Y8ujqr) === label) {
                        let sourceType;
                        if (selectedMedia != null) {
                          sourceType = selectedMedia.sourceType;
                        }
                        if ("attachment" === sourceType) {
                          let obj4 = { message, attachment: selectedMedia.source };
                          tmp152(5736).openLazy(
                            channel(2127)(12456, dependencyMap.paths),
                            "EditAttachmentActionSheet",
                            obj4,
                          );
                          const tmp152Result29 = tmp152(5736);
                        }
                      } else {
                        const intl43 = channel(1114).intl;
                        if (intl43.string(channel(1114).t.MFGE51) === label) {
                          closure_135_0 = id;
                          closure_135_1 = id2;
                          if (chatInputRef != null) {
                            const current6 = chatInputRef.current;
                            if (current6 != null) {
                              current6.dismissKeyboard();
                            }
                          }
                          let obj5 = {
                            title: null,
                            children: null,
                            cancelText: null,
                            confirmText: null,
                            onConfirm: null,
                          };
                          const intl28 = channel(1114).intl;
                          obj5.title = intl28.string(channel(1114).t.aIz1oV);
                          const obj6 = { channelId: id };
                          obj5.children = jsx(tmp152(12444), { channelId: id });
                          const intl29 = channel(1114).intl;
                          obj5.cancelText = intl29.string(channel(1114).t["ETE/oC"]);
                          const intl30 = channel(1114).intl;
                          obj5.confirmText = intl30.string(channel(1114).t["cY+Oob"]);
                          obj5.onConfirm = function onConfirm() {
                            return MessageActionCreatorsDefault.crosspostMessage(channel, id);
                          };
                          tmp152(5734).show(obj5);
                          const tmp152Result30 = tmp152(5734);
                        } else {
                          const intl44 = channel(1114).intl;
                          if (intl44.string(channel(1114).t.CvQ18w) === label) {
                            closure_134_0 = channel;
                            closure_134_1 = message;
                            if (chatInputRef != null) {
                              const current5 = chatInputRef.current;
                              if (current5 != null) {
                                current5.dismissKeyboard();
                              }
                            }
                            const obj7 = {
                              title: null,
                              body: null,
                              children: null,
                              cancelText: null,
                              confirmText: null,
                              onConfirm: null,
                            };
                            const intl24 = channel(1114).intl;
                            obj7.title = intl24.string(channel(1114).t.CvQ18w);
                            const intl25 = channel(1114).intl;
                            obj7.body = intl25.string(channel(1114).t.WG5dyo);
                            const obj8 = { message };
                            obj7.children = jsx(tmp152(12447), { message });
                            const intl26 = channel(1114).intl;
                            obj7.cancelText = intl26.string(channel(1114).t.gm1Vej);
                            const intl27 = channel(1114).intl;
                            obj7.confirmText = intl27.string(channel(1114).t.p89ACt);
                            obj7.onConfirm = function onConfirm() {
                              ChannelPinActionCreatorsDefault.pinMessage(channel, id.id);
                              const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
                              const intl = util.intl;
                              AccessibilityAnnouncer.announce(intl.string(util.t.sCfDDl));
                            };
                            tmp152(5734).show(obj7);
                            const tmp152Result31 = tmp152(5734);
                          } else {
                            const intl45 = channel(1114).intl;
                            if (intl45.string(channel(1114).t["Bse+F/"]) === label) {
                              closure_133_0 = channel;
                              closure_133_1 = message;
                              if (chatInputRef != null) {
                                const current4 = chatInputRef.current;
                                if (current4 != null) {
                                  current4.dismissKeyboard();
                                }
                              }
                              const obj9 = {
                                title: null,
                                body: null,
                                children: null,
                                cancelText: null,
                                confirmText: null,
                                onConfirm: null,
                              };
                              const intl20 = channel(1114).intl;
                              obj9.title = intl20.string(channel(1114).t["Bse+F/"]);
                              const intl21 = channel(1114).intl;
                              obj9.body = intl21.string(channel(1114).t.NjEPp7);
                              const obj10 = { message };
                              obj9.children = jsx(tmp152(12447), { message });
                              const intl22 = channel(1114).intl;
                              obj9.cancelText = intl22.string(channel(1114).t.gm1Vej);
                              const intl23 = channel(1114).intl;
                              obj9.confirmText = intl23.string(channel(1114).t.p89ACt);
                              obj9.onConfirm = function onConfirm() {
                                return ChannelPinActionCreatorsDefault.unpinMessage(channel, id.id);
                              };
                              tmp152(5734).show(obj9);
                              const tmp152Result32 = tmp152(5734);
                            } else {
                              const intl46 = channel(1114).intl;
                              if (intl46.string(channel(1114).t["lE/PG3"]) === label) {
                                const result1 = tmp152(6130).patchMessageGuildOfficial(id, id2, true);
                                const tmp152Result33 = tmp152(6130);
                              } else {
                                const intl47 = channel(1114).intl;
                                if (intl47.string(channel(1114).t["2km5Gf"]) === label) {
                                  const result2 = tmp152(6130).patchMessageGuildOfficial(id, id2, false);
                                  const tmp152Result34 = tmp152(6130);
                                } else {
                                  const intl48 = channel(1114).intl;
                                  if (intl48.string(channel(1114).t.xwMqD7) === label) {
                                    if (message.state === constants7.SENDING) {
                                      tmp152(6632).cancelRequest(id2);
                                      const tmp152Result35 = tmp152(6632);
                                      tmp152(6130).deleteMessage(id, id2, true);
                                      const tmp152Result36 = tmp152(6130);
                                    } else if (message.state === tmp99.SEND_FAILED) {
                                      tmp152(6130).deleteMessage(id, id2, true);
                                      const tmp152Result37 = tmp152(6130);
                                    } else {
                                      closure_132_0 = id;
                                      closure_132_1 = message;
                                      if (chatInputRef != null) {
                                        const current3 = chatInputRef.current;
                                        if (current3 != null) {
                                          current3.dismissKeyboard();
                                        }
                                      }
                                      const obj12 = {
                                        title: null,
                                        body: null,
                                        children: null,
                                        cancelText: null,
                                        confirmText: null,
                                        onConfirm: null,
                                      };
                                      const intl16 = channel(1114).intl;
                                      obj12.title = intl16.string(channel(1114).t.MWMcg7);
                                      const intl17 = channel(1114).intl;
                                      obj12.body = intl17.string(channel(1114).t.AMvpS4);
                                      const obj13 = { message };
                                      obj12.children = jsx(tmp152(12447), { message });
                                      const intl18 = channel(1114).intl;
                                      obj12.cancelText = intl18.string(channel(1114).t.gm1Vej);
                                      const intl19 = channel(1114).intl;
                                      obj12.confirmText = intl19.string(channel(1114).t.p89ACt);
                                      obj12.onConfirm = function onConfirm() {
                                        MessageActionCreatorsDefault.deleteMessage(channel, id.id, false);
                                      };
                                      tmp152(5734).show(obj12);
                                      const tmp152Result38 = tmp152(5734);
                                    }
                                    const obj15 = {
                                      channel_id: id,
                                      guild_id,
                                      action_sheet_option: "delete",
                                      message_state: message.state,
                                    };
                                    tmp152(5687).trackWithMetadata(
                                      constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED,
                                      obj15,
                                    );
                                    const tmp152Result39 = tmp152(5687);
                                  } else {
                                    const intl49 = channel(1114).intl;
                                    if (intl49.string(channel(1114).t["5911Lb"]) === label) {
                                      const uploaderFileForMessageId = UploadStore.getUploaderFileForMessageId(
                                        message.id,
                                      );
                                      items = undefined;
                                      if (uploaderFileForMessageId != null) {
                                        items = uploaderFileForMessageId.items;
                                      }
                                      tmp152(12450)(
                                        channel,
                                        message,
                                        items,
                                        SendMessageOptionsStore.getOptions(message.id),
                                      );
                                      const tmp152Result40 = tmp152(12450);
                                      const obj17 = {
                                        channel_id: id,
                                        guild_id,
                                        action_sheet_option: "retry",
                                        message_state: message.state,
                                      };
                                      tmp152(5687).trackWithMetadata(
                                        constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED,
                                        obj17,
                                      );
                                      const tmp152Result41 = tmp152(5687);
                                    } else {
                                      const intl50 = channel(1114).intl;
                                      if (intl50.string(channel(1114).t.JrGD7E) === label) {
                                        const contentMessage = message.getContentMessage();
                                        if (isMessageComponentsV2(contentMessage)) {
                                          const allTextDisplayContent = channel(6239).getAllTextDisplayContent(
                                            contentMessage.components,
                                          );
                                          if (null != allTextDisplayContent) {
                                            channel(7768).copy(allTextDisplayContent);
                                            const tmpResult35 = channel(7768);
                                          }
                                          const tmpResult34 = channel(6239);
                                        } else {
                                          channel(7768).copy(contentMessage.content);
                                          const tmpResult36 = channel(7768);
                                        }
                                        const intl15 = channel(1114).intl;
                                        if (null != announceAsyncCompletion) {
                                          const tmp3Result3 = announceAsyncCompletion(stringResult1, "assertive");
                                          const nextPromise1 = announceAsyncCompletion(stringResult1, "assertive").then(
                                            () =>
                                              id(fileSize[12]).hideActionSheet(channel(fileSize[13]).ACTION_SHEET_KEY),
                                          );
                                        } else {
                                          tmp83();
                                        }
                                        tmp9 = nextPromise1;
                                        stringResult1 = intl15.string(channel(1114).t.R3o53R);
                                      } else {
                                        const intl51 = channel(1114).intl;
                                        if (intl51.string(channel(1114).t.lfIHs4) === label) {
                                          const result3 = channel(11847).handleAddNewReactions(channel, id2);
                                          const tmpResult37 = channel(11847);
                                        } else {
                                          const intl52 = channel(1114).intl;
                                          if (intl52.string(channel(1114).t.gHp0C4) === label) {
                                            if ("Preview" === actionSheetSource) {
                                              const result4 = channel(11847).handleViewPreviewReactions(id2, id);
                                              const tmpResult38 = channel(11847);
                                            } else {
                                              const obj19 = { messageId: id2, channelId: id, location: null };
                                              const obj20 = { object: constants2.MESSAGE_ACTION_SHEET };
                                              obj19.location = obj20;
                                              channel(11847).handleViewReactions(obj19);
                                              const tmpResult39 = channel(11847);
                                            }
                                          } else {
                                            const intl53 = channel(1114).intl;
                                            if (intl53.string(channel(1114).t.ZbtGBm) === label) {
                                              const result5 = channel(11847).handleRemoveAllReactions(id, id2);
                                              const tmpResult40 = channel(11847);
                                            } else {
                                              const intl54 = channel(1114).intl;
                                              if (intl54.string(channel(1114).t["g33r/P"]) === label) {
                                                !(function handleSendDM() {
                                                  const self = this;
                                                  const apply = closure_1_25.apply;
                                                  if (typeof apply === "unknown") {
                                                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                                                  } else {
                                                    applyArgumentsResult = apply(self, arguments);
                                                  }
                                                  return applyArgumentsResult;
                                                })(message.author.id);
                                              } else {
                                                const intl55 = channel(1114).intl;
                                                if (intl55.string(channel(1114).t.Xrt5Po) === label) {
                                                  tmp9 = handleCopyMessageLink(channel, id2, announceAsyncCompletion);
                                                } else {
                                                  const intl56 = channel(1114).intl;
                                                  if (intl56.string(channel(1114).t.RpE9k7) === label) {
                                                    tmp152(11232)(id, id2);
                                                  } else {
                                                    const intl57 = channel(1114).intl;
                                                    if (intl57.string(channel(1114).t["S/xNKV"]) === label) {
                                                      closure_131_0 = selectedMedia;
                                                      closure_131_1 = id;
                                                      let mediaUrl;
                                                      if (selectedMedia != null) {
                                                        mediaUrl = selectedMedia.mediaUrl;
                                                      }
                                                      if (null != mediaUrl) {
                                                        closure_131_2 = channel(5920).urlMatchesFileExtension(
                                                          selectedMedia.mediaUrl,
                                                          closure_16,
                                                        );
                                                        let size;
                                                        if ("attachment" === selectedMedia.sourceType) {
                                                          size = selectedMedia.source.size;
                                                        }
                                                        closure_131_3 = size;
                                                        const tmpResult41 = channel(5920);
                                                        const toURLSafeResult = tmp152(1383).toURLSafe(
                                                          selectedMedia.mediaUrl,
                                                        );
                                                        if (null != toURLSafeResult) {
                                                          if (obj45.isRefreshableAttachmentUrl(toURLSafeResult)) {
                                                            let result6 = tmp65(9158).maybeRefreshAttachmentUrl(
                                                              selectedMedia.mediaUrl,
                                                            );
                                                            const tmp65Result = tmp65(9158);
                                                          }
                                                          obj45 = id2(9158);
                                                          tmp65 = id2;
                                                          result6
                                                            .then((uri) => {
                                                              const obj2 = {
                                                                uri,
                                                                mediaType: id2 ? constants6.GIF : constants6.IMAGE,
                                                                contentType: channel.contentType,
                                                                fileSize,
                                                              };
                                                              return MediaSourceUtil.downloadMediaAssetWithContentType(
                                                                obj2,
                                                              );
                                                            })
                                                            .then(
                                                              () => {
                                                                const obj = ToastUtils;
                                                                if (id2) {
                                                                  obj.presentGifSaved();
                                                                } else {
                                                                  obj.presentImageSaved();
                                                                }
                                                                const tmp4 = isStaticChannelRoute(id);
                                                                let tmp5;
                                                                if (!tmp4) {
                                                                  tmp5 = id;
                                                                }
                                                                const obj3 = {
                                                                  channel_id: tmp5,
                                                                  channel_static_route: null,
                                                                };
                                                                let tmp6;
                                                                if (tmp4) {
                                                                  tmp6 = id;
                                                                }
                                                                obj3.channel_static_route = tmp6;
                                                                const merged = Object.assign(obj3);
                                                                AnalyticsUtilsDefault.track(
                                                                  constants.CONTEXT_MENU_IMAGE_SAVED,
                                                                  {},
                                                                );
                                                                const obj4 = {};
                                                              },
                                                              () => {
                                                                const obj2 = {
                                                                  title: null,
                                                                  body: null,
                                                                  isDismissable: true,
                                                                };
                                                                const intl = util.intl;
                                                                obj2.title = intl.string(util.t.cV3alD);
                                                                const intl2 = util.intl;
                                                                obj2.body = intl2.string(util.t.r4Zjzv);
                                                                AlertActionCreatorsDefault.show(obj2);
                                                                const tmp3 = isStaticChannelRoute(id);
                                                                let tmp4;
                                                                if (!tmp3) {
                                                                  tmp4 = id;
                                                                }
                                                                const obj4 = {
                                                                  channel_id: tmp4,
                                                                  channel_static_route: null,
                                                                };
                                                                let tmp5;
                                                                if (tmp3) {
                                                                  tmp5 = id;
                                                                }
                                                                obj4.channel_static_route = tmp5;
                                                                const merged = Object.assign(obj4);
                                                                AnalyticsUtilsDefault.track(
                                                                  constants.CONTEXT_MENU_IMAGE_SAVE_FAILED,
                                                                  {},
                                                                );
                                                                const obj5 = {};
                                                              },
                                                            );
                                                          const nextPromise2 = result6.then((uri) => {
                                                            const obj2 = {
                                                              uri,
                                                              mediaType: id2 ? constants6.GIF : constants6.IMAGE,
                                                              contentType: channel.contentType,
                                                              fileSize,
                                                            };
                                                            return MediaSourceUtil.downloadMediaAssetWithContentType(
                                                              obj2,
                                                            );
                                                          });
                                                        }
                                                        result6 = Promise.resolve(selectedMedia.mediaUrl);
                                                        const tmp152Result42 = tmp152(1383);
                                                      }
                                                    } else {
                                                      const intl58 = channel(1114).intl;
                                                      if (intl58.string(channel(1114).t.JVuuz3) === label) {
                                                        let mediaUrl1;
                                                        if (selectedMedia != null) {
                                                          mediaUrl1 = selectedMedia.mediaUrl;
                                                        }
                                                        if (null != mediaUrl1) {
                                                          let size1;
                                                          if ("attachment" === selectedMedia.sourceType) {
                                                            size1 = selectedMedia.source.size;
                                                          }
                                                          const obj21 = {
                                                            uri: selectedMedia.mediaUrl,
                                                            mediaType: constants6.VIDEO,
                                                            contentType: selectedMedia.contentType,
                                                            fileSize: size1,
                                                          };
                                                          const result7 =
                                                            channel(8993).downloadMediaAssetWithContentType(obj21);
                                                          result7.then(
                                                            () => {
                                                              channel(fileSize[34]).presentVideoSaved();
                                                            },
                                                            () => {
                                                              const obj2 = {
                                                                title: null,
                                                                body: null,
                                                                isDismissable: true,
                                                              };
                                                              const intl = channel(fileSize[22]).intl;
                                                              obj2.title = intl.string(channel(fileSize[22]).t.cV3alD);
                                                              const intl2 = channel(fileSize[22]).intl;
                                                              obj2.body = intl2.string(channel(fileSize[22]).t.r4Zjzv);
                                                              id(fileSize[21]).show(obj2);
                                                            },
                                                          );
                                                          const tmpResult42 = channel(8993);
                                                        }
                                                      } else {
                                                        const intl59 = channel(1114).intl;
                                                        if (intl59.string(channel(1114).t.vbAEaA) === label) {
                                                          let mediaUrl2;
                                                          if (selectedMedia != null) {
                                                            mediaUrl2 = selectedMedia.mediaUrl;
                                                          }
                                                          if (null != mediaUrl2) {
                                                            const obj22 = { href: mediaUrl2 };
                                                            channel(8054).handleClick(obj22);
                                                            const tmpResult43 = channel(8054);
                                                          }
                                                        } else {
                                                          const intl60 = channel(1114).intl;
                                                          if (intl60.string(channel(1114).t["92CPQ+"]) !== label) {
                                                            const intl61 = channel(1114).intl;
                                                            if (intl61.string(channel(1114).t["8xHmxo"]) !== label) {
                                                              const intl62 = channel(1114).intl;
                                                              if (intl62.string(channel(1114).t["5IEsGx"]) === label) {
                                                                const obj23 = {
                                                                  message,
                                                                  channel,
                                                                  chatInputRef,
                                                                  actionSource: "action_sheet",
                                                                };
                                                                tmp152(12457)(obj23);
                                                                if ("Preview" === actionSheetSource) {
                                                                  channel(5867).transitionToMessage(
                                                                    channel.id,
                                                                    message.id,
                                                                  );
                                                                  const _setTimeout = setTimeout;
                                                                  const timerId = setTimeout(() => {
                                                                    const ComponentDispatch =
                                                                      ComponentDispatchUtils.ComponentDispatch;
                                                                    return ComponentDispatch.dispatch(
                                                                      constants5.TEXTAREA_FOCUS,
                                                                      { channelId: channel.id },
                                                                    );
                                                                  }, 500);
                                                                  const tmpResult44 = channel(5867);
                                                                }
                                                              } else {
                                                                const intl63 = channel(1114).intl;
                                                                if (intl63.string(channel(1114).t.I3ltXO) === label) {
                                                                  const obj24 = { message, source: "long-press-sheet" };
                                                                  channel(9099).openForwardModal(obj24);
                                                                  const tmpResult45 = channel(9099);
                                                                } else {
                                                                  const intl64 = channel(1114).intl;
                                                                  if (intl64.string(channel(1114).t.rBIGBL) === label) {
                                                                    let id1;
                                                                    if (message != null) {
                                                                      id1 = message.id;
                                                                    }
                                                                    const result8 = tmp152(
                                                                      8346,
                                                                    ).openThreadCreationForMobile(
                                                                      channel,
                                                                      id1,
                                                                      "Message",
                                                                    );
                                                                    let result9 = null == message;
                                                                    if (!result9) {
                                                                      const tmpResult46 = channel(5444);
                                                                      result9 = tmpResult46.navigateToCreateThread(
                                                                        channel.guild_id,
                                                                        tmp152(11).castMessageIdAsChannelId(message.id),
                                                                      );
                                                                      const tmp152Result44 = tmp152(11);
                                                                    }
                                                                    if (!result9) {
                                                                      const tmpResult47 = channel(1100);
                                                                      tmpResult47.transitionToGuild(
                                                                        channel.guild_id,
                                                                        tmp152(11).castMessageIdAsChannelId(message.id),
                                                                      );
                                                                      const tmp152Result45 = tmp152(11);
                                                                    }
                                                                    const tmp152Result43 = tmp152(8346);
                                                                  } else {
                                                                    const intl65 = channel(1114).intl;
                                                                    if (
                                                                      intl65.string(channel(1114).t["39d0Wj"]) === label
                                                                    ) {
                                                                      const tmpResult48 = channel(1100);
                                                                      tmpResult48.transitionToGuild(
                                                                        channel.guild_id,
                                                                        tmp152(11).castMessageIdAsChannelId(message.id),
                                                                      );
                                                                      const tmp152Result46 = tmp152(11);
                                                                    } else {
                                                                      const intl66 = channel(1114).intl;
                                                                      if (
                                                                        intl66.string(channel(1114).t.PHjkRE) === label
                                                                      ) {
                                                                        tmp152(5736).hideActionSheet();
                                                                        const tmp152Result47 = tmp152(5736);
                                                                        const obj25 = {
                                                                          channel,
                                                                          commandType:
                                                                            channel(2125).ApplicationCommandType
                                                                              .MESSAGE,
                                                                          commandTargetId: message.id,
                                                                        };
                                                                        const result10 =
                                                                          channel(5444).navigateToContextMenuCommands(
                                                                            obj25,
                                                                          );
                                                                        const tmpResult49 = channel(5444);
                                                                      } else {
                                                                        const intl67 = channel(1114).intl;
                                                                        if (
                                                                          intl67.string(channel(1114).t.tpxJto) ===
                                                                          label
                                                                        ) {
                                                                          const obj26 = {
                                                                            channelId: id,
                                                                            messageId: id2,
                                                                            displayToast: true,
                                                                            source:
                                                                              channel(11934).SavedMessageSources
                                                                                .LONG_PRESS_ACTION_SHEET,
                                                                          };
                                                                          const result11 =
                                                                            channel(11925).addOrUpdateSavedMessage(
                                                                              obj26,
                                                                            );
                                                                          const tmpResult50 = channel(11925);
                                                                        } else {
                                                                          const intl68 = channel(1114).intl;
                                                                          if (
                                                                            intl68.string(channel(1114).t.SvXS1Z) ===
                                                                            label
                                                                          ) {
                                                                            const obj27 = {
                                                                              channelId: id,
                                                                              messageId: id2,
                                                                              displayToast: true,
                                                                            };
                                                                            channel(11925).removeSavedMessage(obj27);
                                                                            const tmpResult51 = channel(11925);
                                                                          } else {
                                                                            const intl69 = channel(1114).intl;
                                                                            if (
                                                                              intl69.string(channel(1114).t.mJ3P0N) ===
                                                                              label
                                                                            ) {
                                                                              const obj28 = {
                                                                                createReminder(dueAt) {
                                                                                  const obj = SavedMessageHelpers;
                                                                                  return obj.addOrUpdateSavedMessage({
                                                                                    channelId: id,
                                                                                    messageId: id2,
                                                                                    dueAt,
                                                                                    displayToast: true,
                                                                                    source:
                                                                                      SavedMessageSources
                                                                                        .SavedMessageSources
                                                                                        .LONG_PRESS_ACTION_SHEET,
                                                                                  });
                                                                                },
                                                                                channelId: null,
                                                                                messageId: null,
                                                                                onBack: null,
                                                                              };
                                                                              ({
                                                                                channel_id: obj18.channelId,
                                                                                id: obj18.messageId,
                                                                              } = message);
                                                                              obj28.onBack = onBack;
                                                                              tmp152(5736).openLazy(
                                                                                channel(2127)(
                                                                                  11932,
                                                                                  dependencyMap.paths,
                                                                                ),
                                                                                "MessageReminderDurationActionSheet",
                                                                                obj28,
                                                                              );
                                                                              const tmp152Result48 = tmp152(5736);
                                                                            } else {
                                                                              const intl70 = channel(1114).intl;
                                                                              if (
                                                                                intl70.string(
                                                                                  channel(1114).t.vrbqs1,
                                                                                ) === label
                                                                              ) {
                                                                                const obj29 = {
                                                                                  createReminder(dueAt) {
                                                                                    const obj = SavedMessageHelpers;
                                                                                    return obj.addOrUpdateSavedMessage({
                                                                                      channelId: id,
                                                                                      messageId: id2,
                                                                                      dueAt,
                                                                                      displayToast: true,
                                                                                      source:
                                                                                        SavedMessageSources
                                                                                          .SavedMessageSources
                                                                                          .LONG_PRESS_ACTION_SHEET,
                                                                                    });
                                                                                  },
                                                                                  removeReminder() {
                                                                                    return SavedMessageHelpers.removeSavedMessage(
                                                                                      {
                                                                                        channelId: id,
                                                                                        messageId: id2,
                                                                                        displayToast: true,
                                                                                        isReminder: true,
                                                                                      },
                                                                                    );
                                                                                  },
                                                                                  channelId: null,
                                                                                  messageId: null,
                                                                                  onBack: null,
                                                                                };
                                                                                ({
                                                                                  channel_id: obj16.channelId,
                                                                                  id: obj16.messageId,
                                                                                } = message);
                                                                                obj29.onBack = onBack;
                                                                                tmp152(5736).openLazy(
                                                                                  channel(2127)(
                                                                                    11932,
                                                                                    dependencyMap.paths,
                                                                                  ),
                                                                                  "MessageReminderDurationActionSheet",
                                                                                  obj29,
                                                                                );
                                                                                const tmp152Result49 = tmp152(5736);
                                                                              } else {
                                                                                const intl71 = channel(1114).intl;
                                                                                if (
                                                                                  intl71.string(
                                                                                    channel(1114).t.ZH7P2h,
                                                                                  ) === label
                                                                                ) {
                                                                                  if (null != selectedMedia) {
                                                                                    let id3;
                                                                                    if (
                                                                                      "embed" ===
                                                                                      selectedMedia.sourceType
                                                                                    ) {
                                                                                      id3 = selectedMedia.source.id;
                                                                                    }
                                                                                    let id4;
                                                                                    if (
                                                                                      "attachment" ===
                                                                                      selectedMedia.sourceType
                                                                                    ) {
                                                                                      id4 = selectedMedia.source.id;
                                                                                    }
                                                                                    let result12 =
                                                                                      undefined !== id3 ||
                                                                                      undefined !== id4;
                                                                                    if (!result12) {
                                                                                      result12 =
                                                                                        channel(
                                                                                          8739,
                                                                                        ).messageHasObscurableMedia(
                                                                                          message,
                                                                                        );
                                                                                      const tmpResult52 = channel(8739);
                                                                                    }
                                                                                    if (result12) {
                                                                                      const obj30 = {
                                                                                        channelId: null,
                                                                                        messageId: null,
                                                                                        attachmentId: null,
                                                                                        embedId: null,
                                                                                      };
                                                                                      ({
                                                                                        channel_id: obj14.channelId,
                                                                                        id: obj14.messageId,
                                                                                      } = message);
                                                                                      obj30.attachmentId = id4;
                                                                                      obj30.embedId = id3;
                                                                                      tmp152(5736).openLazy(
                                                                                        channel(2127)(
                                                                                          12451,
                                                                                          dependencyMap.paths,
                                                                                        ),
                                                                                        closure_21,
                                                                                        obj30,
                                                                                      );
                                                                                      const tmp152Result50 =
                                                                                        tmp152(5736);
                                                                                    }
                                                                                  }
                                                                                } else {
                                                                                  const intl72 = channel(1114).intl;
                                                                                  if (
                                                                                    intl72.string(
                                                                                      channel(1114).t.grdwwt,
                                                                                    ) === label
                                                                                  ) {
                                                                                    ({
                                                                                      channel_id: obj11.channelId,
                                                                                      id: obj11.messageId,
                                                                                    } = message);
                                                                                    tmp152(12458).endPollEarly({
                                                                                      channelId: null,
                                                                                      messageId: null,
                                                                                    });
                                                                                    const obj31 = {
                                                                                      channelId: null,
                                                                                      messageId: null,
                                                                                    };
                                                                                    const tmp152Result51 =
                                                                                      tmp152(12458);
                                                                                  } else {
                                                                                    const intl73 = channel(1114).intl;
                                                                                    if (
                                                                                      intl73.string(
                                                                                        channel(1114).t.Rjezbz,
                                                                                      ) === label
                                                                                    ) {
                                                                                      const obj32 = {
                                                                                        message,
                                                                                        guildId: guild_id,
                                                                                        onBack,
                                                                                      };
                                                                                      tmp152(5736).openLazy(
                                                                                        channel(2127)(
                                                                                          12471,
                                                                                          dependencyMap.paths,
                                                                                        ),
                                                                                        "AppInteractionInfoActionSheet",
                                                                                        obj32,
                                                                                      );
                                                                                      const tmp152Result52 =
                                                                                        tmp152(5736);
                                                                                    } else {
                                                                                      const intl74 = channel(1114).intl;
                                                                                      if (
                                                                                        intl74.string(
                                                                                          channel(1114).t["4sxKOb"],
                                                                                        ) !== label
                                                                                      ) {
                                                                                        const intl75 =
                                                                                          channel(1114).intl;
                                                                                        if (
                                                                                          intl75.string(
                                                                                            channel(1114).t.wUIMqa,
                                                                                          ) !== label
                                                                                        ) {
                                                                                          const intl76 =
                                                                                            channel(1114).intl;
                                                                                          if (
                                                                                            intl76.string(
                                                                                              channel(1114).t.kFwAsa,
                                                                                            ) === label
                                                                                          ) {
                                                                                            closure_129_0 = id;
                                                                                            closure_129_1 = message;
                                                                                            closure_129_2 =
                                                                                              selectedMedia;
                                                                                            let sourceType1;
                                                                                            if (selectedMedia != null) {
                                                                                              sourceType1 =
                                                                                                selectedMedia.sourceType;
                                                                                            }
                                                                                            if (
                                                                                              "attachment" ===
                                                                                              sourceType1
                                                                                            ) {
                                                                                              if (
                                                                                                chatInputRef != null
                                                                                              ) {
                                                                                                const current =
                                                                                                  chatInputRef.current;
                                                                                                if (current != null) {
                                                                                                  current.dismissKeyboard();
                                                                                                }
                                                                                              }
                                                                                              const obj33 = {
                                                                                                title: null,
                                                                                                body: null,
                                                                                                cancelText: null,
                                                                                                confirmText: null,
                                                                                                onConfirm: null,
                                                                                              };
                                                                                              const intl6 =
                                                                                                channel(1114).intl;
                                                                                              obj33.title =
                                                                                                intl6.string(
                                                                                                  channel(1114).t
                                                                                                    .CbTIEo,
                                                                                                );
                                                                                              const intl7 =
                                                                                                channel(1114).intl;
                                                                                              obj33.body = intl7.string(
                                                                                                channel(1114).t.faHmO3,
                                                                                              );
                                                                                              const intl8 =
                                                                                                channel(1114).intl;
                                                                                              obj33.cancelText =
                                                                                                intl8.string(
                                                                                                  channel(1114).t[
                                                                                                    "ETE/oC"
                                                                                                  ],
                                                                                                );
                                                                                              const intl9 =
                                                                                                channel(1114).intl;
                                                                                              obj33.confirmText =
                                                                                                intl9.string(
                                                                                                  channel(1114).t
                                                                                                    .kFwAsa,
                                                                                                );
                                                                                              obj33.onConfirm =
                                                                                                function onConfirm() {
                                                                                                  id = id2.source.id;
                                                                                                  const attachments =
                                                                                                    id.attachments;
                                                                                                  const found =
                                                                                                    attachments.filter(
                                                                                                      (id) =>
                                                                                                        id.id !== id,
                                                                                                    );
                                                                                                  const result =
                                                                                                    MessageActionCreatorsDefault.patchMessageAttachments(
                                                                                                      channel,
                                                                                                      id.id,
                                                                                                      found,
                                                                                                    );
                                                                                                };
                                                                                              tmp152(5734).show(obj33);
                                                                                              const tmp152Result53 =
                                                                                                tmp152(5734);
                                                                                            }
                                                                                          }
                                                                                        }
                                                                                      }
                                                                                      closure_130_0 = id;
                                                                                      closure_130_1 = id2;
                                                                                      if (chatInputRef != null) {
                                                                                        const current2 =
                                                                                          chatInputRef.current;
                                                                                        if (current2 != null) {
                                                                                          current2.dismissKeyboard();
                                                                                        }
                                                                                      }
                                                                                      const obj34 = {
                                                                                        title: null,
                                                                                        body: null,
                                                                                        cancelText: null,
                                                                                        confirmText: null,
                                                                                        onConfirm: null,
                                                                                      };
                                                                                      const intl10 = channel(1114).intl;
                                                                                      obj34.title = intl10.string(
                                                                                        channel(1114).t.VL1KOk,
                                                                                      );
                                                                                      const intl11 = channel(1114).intl;
                                                                                      obj34.body = intl11.string(
                                                                                        channel(1114).t["vXZ+Fo"],
                                                                                      );
                                                                                      const intl12 = channel(1114).intl;
                                                                                      obj34.cancelText = intl12.string(
                                                                                        channel(1114).t["ETE/oC"],
                                                                                      );
                                                                                      const intl13 = channel(1114).intl;
                                                                                      obj34.confirmText = intl13.string(
                                                                                        channel(1114).t.YEHppG,
                                                                                      );
                                                                                      obj34.onConfirm =
                                                                                        function onConfirm() {
                                                                                          MessageActionCreatorsDefault.suppressEmbeds(
                                                                                            channel,
                                                                                            id,
                                                                                          );
                                                                                        };
                                                                                      tmp152(5734).show(obj34);
                                                                                      const tmp152Result54 =
                                                                                        tmp152(5734);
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
                                                          let mediaUrl3;
                                                          if (selectedMedia != null) {
                                                            mediaUrl3 = selectedMedia.mediaUrl;
                                                          }
                                                          if (null != mediaUrl3) {
                                                            channel(7768).copy(mediaUrl3);
                                                            const intl14 = channel(1114).intl;
                                                            let then = intl14.string(channel(1114).t["+5kSoW"]);
                                                            if (null != announceAsyncCompletion) {
                                                              then = announceAsyncCompletion(then, "assertive").then;
                                                              const tmp3Result4 = announceAsyncCompletion(
                                                                then,
                                                                "assertive",
                                                              );
                                                              const nextPromise5 = then(() =>
                                                                id(fileSize[12]).hideActionSheet(
                                                                  channel(fileSize[13]).ACTION_SHEET_KEY,
                                                                ),
                                                              );
                                                            } else {
                                                              tmp42();
                                                            }
                                                            const tmpResult53 = channel(7768);
                                                          } else {
                                                            if (null != announceAsyncCompletion) {
                                                              tmp152(5736).hideActionSheet(
                                                                channel(12433).ACTION_SHEET_KEY,
                                                              );
                                                              const tmp152Result55 = tmp152(5736);
                                                            }
                                                            tmp9 = tmp39;
                                                            if (null != mediaUrl3) {
                                                              const obj35 = { hostname: null };
                                                              const tmp152Result56 = tmp152(1259);
                                                              obj35.hostname = channel(8057).getHostname(mediaUrl3);
                                                              const tmp159 = isStaticChannelRoute(id);
                                                              let tmp46;
                                                              if (!tmp159) {
                                                                tmp46 = id;
                                                              }
                                                              const obj36 = {
                                                                channel_id: tmp46,
                                                                channel_static_route: null,
                                                              };
                                                              let tmp47;
                                                              if (tmp159) {
                                                                tmp47 = id;
                                                              }
                                                              obj36.channel_static_route = tmp47;
                                                              let merged = Object.assign(obj36);
                                                              tmp152Result56.track(
                                                                constants.CONTEXT_MENU_MEDIA_LINK_COPIED,
                                                                obj35,
                                                              );
                                                              tmp9 = tmp39;
                                                              const tmpResult54 = channel(8057);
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
      if (onActionExecuted != null) {
        onActionExecuted(label);
      }
      return tmp9;
    }
    obj = channel(1382);
    if (tmpResult55.canReportMessage(message)) {
      const result13 = channel(8392).showReportModalForMessage(message, "mobile_message_action_sheet");
      const tmpResult56 = channel(8392);
    }
    tmpResult55 = channel(11390);
  }
}
