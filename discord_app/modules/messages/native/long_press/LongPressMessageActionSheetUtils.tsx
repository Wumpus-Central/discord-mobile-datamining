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
import copyImageToClipboard from "../../../media_viewer/native/copyImageToClipboard.tsx";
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
function confirmCopy(arg0, fn, fn2) {
  if (null != fn2) {
    return fn2(arg0, "assertive").then(() => id(fileSize[12]).hideActionSheet(channel(fileSize[13]).ACTION_SHEET_KEY));
  } else {
    fn();
  }
}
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
let closure_26 = async function _handleSendDM() {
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
function getChannelAnalyticsMetadata(channelId) {
  const tmp = isStaticChannelRoute(channelId);
  let tmp2;
  if (!tmp) {
    tmp2 = channelId;
  }
  const obj = { channel_id: tmp2, channel_static_route: null };
  let tmp3;
  if (tmp) {
    tmp3 = channelId;
  }
  obj.channel_static_route = tmp3;
  return obj;
}
let closure_28 = async function _handleCopyImage(arg0) {
  if (c7 === 2) {
    c7 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c7 = 2;
      if (0 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_0 = closure_1;
          closure_131_1 = closure_2;
          closure_131_2 = undefined;
          c5 = 1;
          c6 = 2;
          c7 = 1;
          const obj5 = { value: copyImageToClipboard.copyImageToClipboard(closure_0), done: false };
          return obj5;
        }
      } else if (1 === tmp7) {
        c5 = 0;
        const obj7 = {};
        const merged = Object.assign(closure_132_27(closure_131_0));
        closure_132_1(closure_132_3[19]).track(closure_132_11.CONTEXT_MENU_IMAGE_COPY_FAILED, obj7);
        const intl = closure_132_0(closure_132_3[22]).intl;
        closure_131_2 = intl.string(closure_132_0(closure_132_3[22]).t.PTPbjx);
        c7 = 3;
        const obj8 = {
          value: closure_132_23(
            closure_131_2,
            () => closure_0(closure_3[34]).presentFailedToast(closure_1_2),
            closure_131_1,
          ),
          done: true,
        };
        return obj8;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        c7 = 3;
        const obj9 = { value, done: true };
        return obj9;
      } else {
        c5 = 0;
        const obj11 = {};
        const merged1 = Object.assign(closure_132_27(closure_131_0));
        closure_132_1(closure_132_3[19]).track(closure_132_11.CONTEXT_MENU_IMAGE_COPIED, obj11);
        const intl2 = closure_132_0(closure_132_3[22]).intl;
        const obj10 = closure_132_1(closure_132_3[19]);
        c7 = 3;
        const obj = {
          value: closure_132_23(
            intl2.string(closure_132_0(closure_132_3[22]).t.bhUpvC),
            closure_132_0(closure_132_3[42]).presentImageCopied,
            closure_131_1,
          ),
          done: true,
        };
        return obj;
      }
    } catch (tmp30) {
      if (tmp4 === c5) {
        c7 = tmp2;
        throw tmp30;
      } else {
        c6 = tmp;
      }
    }
  }
};
const isMessageComponentsV2 = fn(5341).isMessageComponentsV2;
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
const isStaticChannelRoute = fn(5256).isStaticChannelRoute;
let closure_21 = fn(6728).EXPLICIT_MEDIA_FALSE_POSITIVE_ACTION_SHEET_KEY;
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
          if (intl32.string(channel(1114).t.tvUqWn) !== label) {
            const intl33 = channel(1114).intl;
            if (intl33.string(channel(1114).t.Xrt5Po) !== label) {
              const intl34 = channel(1114).intl;
              if (intl34.string(channel(1114).t["92CPQ+"]) !== label) {
                let intl2 = channel(1114).intl;
                if (intl2.string(channel(1114).t["8xHmxo"]) !== label) {
                  const intl3 = channel(1114).intl;
                }
              }
            }
          }
        }
      }
      tmpResult = channel(5908);
    }
    const intl4 = channel(1114).intl;
    let tmp4 = label !== intl4.string(channel(1114).t.PHjkRE);
    if (tmp4) {
      tmp4 = null == announceAsyncCompletion;
    }
    if (tmp4) {
      id(5834).hideActionSheet();
      let obj3 = id(5834);
    }
    const intl5 = channel(1114).intl;
    if (intl5.string(channel(1114).t["+78Pfm"]) !== label) {
      const intl35 = channel(1114).intl;
      if (intl35.string(channel(1114).t.n5EBAJ) !== label) {
        const intl36 = channel(1114).intl;
        if (intl36.string(id(3201)["1D+vqy"]) === label) {
          if (tmpResult29.canReportMessageToMods(message)) {
            let result = channel(8494).showReportToModMessageModal(message);
            const tmpResult30 = channel(8494);
          }
          tmpResult29 = channel(11507);
        } else {
          const intl37 = channel(1114).intl;
          if (intl37.string(channel(1114).t.k5WiPf) === label) {
            if (message.type === constants8.THREAD_STARTER_MESSAGE) {
              if (null != message.messageReference) {
                const guild_id2 = message.messageReference.guild_id;
                if (null != guild_id2) {
                  channel(1100).transitionToGuild(guild_id2, tmp147, tmp146);
                  const tmpResult31 = channel(1100);
                }
              }
            }
          } else {
            const intl38 = channel(1114).intl;
            if (intl38.string(channel(1114).t["+TSRGD"]) === label) {
              channel(5965).transitionToMessage(id, id2, { navigationReplace: true });
              const tmpResult32 = channel(5965);
            } else {
              const intl39 = channel(1114).intl;
              if (intl39.string(channel(1114).t.zBoHlf) === label) {
                channel(7868).copy(id2);
                const intl31 = channel(1114).intl;
                const tmpResult33 = channel(7868);
                if (null != announceAsyncCompletion) {
                  const tmp3Result = announceAsyncCompletion(stringResult, "assertive");
                  const nextPromise = announceAsyncCompletion(stringResult, "assertive").then(() =>
                    id(fileSize[12]).hideActionSheet(channel(fileSize[13]).ACTION_SHEET_KEY),
                  );
                } else {
                  tmp140();
                }
                let tmp9 = nextPromise;
                stringResult = intl31.string(channel(1114).t.svRBmK);
              } else {
                const intl40 = channel(1114).intl;
                if (intl40.string(channel(1114).t.P8tvKG) === label) {
                  const user = UserStore.getUser(message.author.id);
                  if (null != user) {
                    if (chatInputRef != null) {
                      const current7 = chatInputRef.current;
                      if (current7 != null) {
                        const _HermesInternal = HermesInternal;
                        current7.insertText("@" + tmp153(5598).getUserTag(user, { decoration: "never" }), null, true);
                        const tmp153Result = tmp153(5598);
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
                  const intl41 = channel(1114).intl;
                  if (intl41.string(channel(1114).t.cduTBL) === label) {
                    let obj2 = {
                      userId: message.author.id,
                      channelId: id,
                      messageId: message.id,
                      sourceAnalyticsLocations: analyticsLocations,
                    };
                    tmp153(5977)(obj2);
                  } else {
                    const intl42 = channel(1114).intl;
                    if (intl42.string(channel(1114).t.fsBWmS) === label) {
                      handleEdit(message, channel, chatInputRef, "action_sheet");
                    } else {
                      const intl43 = channel(1114).intl;
                      if (intl43.string(channel(1114).t.Y8ujqr) === label) {
                        let sourceType;
                        if (selectedMedia != null) {
                          sourceType = selectedMedia.sourceType;
                        }
                        if ("attachment" === sourceType) {
                          let obj4 = { message, attachment: selectedMedia.source };
                          tmp153(5834).openLazy(
                            channel(2128)(12578, dependencyMap.paths),
                            "EditAttachmentActionSheet",
                            obj4,
                          );
                          const tmp153Result29 = tmp153(5834);
                        }
                      } else {
                        const intl44 = channel(1114).intl;
                        if (intl44.string(channel(1114).t.MFGE51) === label) {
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
                          obj5.children = jsx(tmp153(12566), { channelId: id });
                          const intl29 = channel(1114).intl;
                          obj5.cancelText = intl29.string(channel(1114).t["ETE/oC"]);
                          const intl30 = channel(1114).intl;
                          obj5.confirmText = intl30.string(channel(1114).t["cY+Oob"]);
                          obj5.onConfirm = function onConfirm() {
                            return MessageActionCreatorsDefault.crosspostMessage(channel, id);
                          };
                          tmp153(5832).show(obj5);
                          const tmp153Result30 = tmp153(5832);
                        } else {
                          const intl45 = channel(1114).intl;
                          if (intl45.string(channel(1114).t.CvQ18w) === label) {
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
                            obj7.children = jsx(tmp153(12569), { message });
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
                            tmp153(5832).show(obj7);
                            const tmp153Result31 = tmp153(5832);
                          } else {
                            const intl46 = channel(1114).intl;
                            if (intl46.string(channel(1114).t["Bse+F/"]) === label) {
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
                              obj9.children = jsx(tmp153(12569), { message });
                              const intl22 = channel(1114).intl;
                              obj9.cancelText = intl22.string(channel(1114).t.gm1Vej);
                              const intl23 = channel(1114).intl;
                              obj9.confirmText = intl23.string(channel(1114).t.p89ACt);
                              obj9.onConfirm = function onConfirm() {
                                return ChannelPinActionCreatorsDefault.unpinMessage(channel, id.id);
                              };
                              tmp153(5832).show(obj9);
                              const tmp153Result32 = tmp153(5832);
                            } else {
                              const intl47 = channel(1114).intl;
                              if (intl47.string(channel(1114).t["lE/PG3"]) === label) {
                                const result1 = tmp153(6228).patchMessageGuildOfficial(id, id2, true);
                                const tmp153Result33 = tmp153(6228);
                              } else {
                                const intl48 = channel(1114).intl;
                                if (intl48.string(channel(1114).t["2km5Gf"]) === label) {
                                  const result2 = tmp153(6228).patchMessageGuildOfficial(id, id2, false);
                                  const tmp153Result34 = tmp153(6228);
                                } else {
                                  const intl49 = channel(1114).intl;
                                  if (intl49.string(channel(1114).t.xwMqD7) === label) {
                                    if (message.state === constants7.SENDING) {
                                      tmp153(6730).cancelRequest(id2);
                                      const tmp153Result35 = tmp153(6730);
                                      tmp153(6228).deleteMessage(id, id2, true);
                                      const tmp153Result36 = tmp153(6228);
                                    } else if (message.state === tmp100.SEND_FAILED) {
                                      tmp153(6228).deleteMessage(id, id2, true);
                                      const tmp153Result37 = tmp153(6228);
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
                                      obj12.children = jsx(tmp153(12569), { message });
                                      const intl18 = channel(1114).intl;
                                      obj12.cancelText = intl18.string(channel(1114).t.gm1Vej);
                                      const intl19 = channel(1114).intl;
                                      obj12.confirmText = intl19.string(channel(1114).t.p89ACt);
                                      obj12.onConfirm = function onConfirm() {
                                        MessageActionCreatorsDefault.deleteMessage(channel, id.id, false);
                                      };
                                      tmp153(5832).show(obj12);
                                      const tmp153Result38 = tmp153(5832);
                                    }
                                    const obj15 = {
                                      channel_id: id,
                                      guild_id,
                                      action_sheet_option: "delete",
                                      message_state: message.state,
                                    };
                                    tmp153(5785).trackWithMetadata(
                                      constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED,
                                      obj15,
                                    );
                                    const tmp153Result39 = tmp153(5785);
                                  } else {
                                    const intl50 = channel(1114).intl;
                                    if (intl50.string(channel(1114).t["5911Lb"]) === label) {
                                      const uploaderFileForMessageId = UploadStore.getUploaderFileForMessageId(
                                        message.id,
                                      );
                                      items = undefined;
                                      if (uploaderFileForMessageId != null) {
                                        items = uploaderFileForMessageId.items;
                                      }
                                      tmp153(12572)(
                                        channel,
                                        message,
                                        items,
                                        SendMessageOptionsStore.getOptions(message.id),
                                      );
                                      const tmp153Result40 = tmp153(12572);
                                      const obj17 = {
                                        channel_id: id,
                                        guild_id,
                                        action_sheet_option: "retry",
                                        message_state: message.state,
                                      };
                                      tmp153(5785).trackWithMetadata(
                                        constants.MESSAGE_ACTION_SHEET_OPTION_PRESSED,
                                        obj17,
                                      );
                                      const tmp153Result41 = tmp153(5785);
                                    } else {
                                      const intl51 = channel(1114).intl;
                                      if (intl51.string(channel(1114).t.JrGD7E) === label) {
                                        const contentMessage = message.getContentMessage();
                                        if (isMessageComponentsV2(contentMessage)) {
                                          const allTextDisplayContent = channel(6337).getAllTextDisplayContent(
                                            contentMessage.components,
                                          );
                                          if (null != allTextDisplayContent) {
                                            channel(7868).copy(allTextDisplayContent);
                                            const tmpResult35 = channel(7868);
                                          }
                                          const tmpResult34 = channel(6337);
                                        } else {
                                          channel(7868).copy(contentMessage.content);
                                          const tmpResult36 = channel(7868);
                                        }
                                        const intl15 = channel(1114).intl;
                                        if (null != announceAsyncCompletion) {
                                          const tmp3Result3 = announceAsyncCompletion(stringResult1, "assertive");
                                          const nextPromise1 = announceAsyncCompletion(stringResult1, "assertive").then(
                                            () =>
                                              id(fileSize[12]).hideActionSheet(channel(fileSize[13]).ACTION_SHEET_KEY),
                                          );
                                        } else {
                                          tmp84();
                                        }
                                        tmp9 = nextPromise1;
                                        stringResult1 = intl15.string(channel(1114).t.R3o53R);
                                      } else {
                                        const intl52 = channel(1114).intl;
                                        if (intl52.string(channel(1114).t.lfIHs4) === label) {
                                          const result3 = channel(11966).handleAddNewReactions(channel, id2);
                                          const tmpResult37 = channel(11966);
                                        } else {
                                          const intl53 = channel(1114).intl;
                                          if (intl53.string(channel(1114).t.gHp0C4) === label) {
                                            if ("Preview" === actionSheetSource) {
                                              const result4 = channel(11966).handleViewPreviewReactions(id2, id);
                                              const tmpResult38 = channel(11966);
                                            } else {
                                              const obj19 = { messageId: id2, channelId: id, location: null };
                                              const obj20 = { object: constants2.MESSAGE_ACTION_SHEET };
                                              obj19.location = obj20;
                                              channel(11966).handleViewReactions(obj19);
                                              const tmpResult39 = channel(11966);
                                            }
                                          } else {
                                            const intl54 = channel(1114).intl;
                                            if (intl54.string(channel(1114).t.ZbtGBm) === label) {
                                              const result5 = channel(11966).handleRemoveAllReactions(id, id2);
                                              const tmpResult40 = channel(11966);
                                            } else {
                                              const intl55 = channel(1114).intl;
                                              if (intl55.string(channel(1114).t["g33r/P"]) === label) {
                                                !(function handleSendDM() {
                                                  const self = this;
                                                  const apply = closure_1_26.apply;
                                                  if (typeof apply === "unknown") {
                                                    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                                                  } else {
                                                    applyArgumentsResult = apply(self, arguments);
                                                  }
                                                  return applyArgumentsResult;
                                                })(message.author.id);
                                              } else {
                                                const intl56 = channel(1114).intl;
                                                if (intl56.string(channel(1114).t.Xrt5Po) === label) {
                                                  tmp9 = handleCopyMessageLink(channel, id2, announceAsyncCompletion);
                                                } else {
                                                  const intl57 = channel(1114).intl;
                                                  if (intl57.string(channel(1114).t.RpE9k7) === label) {
                                                    tmp153(11351)(id, id2);
                                                  } else {
                                                    const intl58 = channel(1114).intl;
                                                    if (intl58.string(channel(1114).t["S/xNKV"]) === label) {
                                                      closure_131_0 = selectedMedia;
                                                      closure_131_1 = id;
                                                      let mediaUrl;
                                                      if (selectedMedia != null) {
                                                        mediaUrl = selectedMedia.mediaUrl;
                                                      }
                                                      if (null != mediaUrl) {
                                                        closure_131_2 = channel(6018).urlMatchesFileExtension(
                                                          selectedMedia.mediaUrl,
                                                          closure_16,
                                                        );
                                                        let size;
                                                        if ("attachment" === selectedMedia.sourceType) {
                                                          size = selectedMedia.source.size;
                                                        }
                                                        closure_131_3 = size;
                                                        const tmpResult41 = channel(6018);
                                                        const toURLSafeResult = tmp153(1384).toURLSafe(
                                                          selectedMedia.mediaUrl,
                                                        );
                                                        if (null != toURLSafeResult) {
                                                          if (obj45.isRefreshableAttachmentUrl(toURLSafeResult)) {
                                                            let result6 = tmp66(9209).maybeRefreshAttachmentUrl(
                                                              selectedMedia.mediaUrl,
                                                            );
                                                            const tmp66Result = tmp66(9209);
                                                          }
                                                          obj45 = id2(9209);
                                                          tmp66 = id2;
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
                                                        const tmp153Result42 = tmp153(1384);
                                                      }
                                                    } else {
                                                      const intl59 = channel(1114).intl;
                                                      if (intl59.string(channel(1114).t.tvUqWn) === label) {
                                                        if (null != selectedMedia) {
                                                          tmp9 = (function handleCopyImage() {
                                                            const self = this;
                                                            const apply = closure_1_28.apply;
                                                            if (typeof apply === "unknown") {
                                                              let applyArgumentsResult =
                                                                HermesBuiltin.applyArguments(self);
                                                            } else {
                                                              applyArgumentsResult = apply(self, arguments);
                                                            }
                                                            return applyArgumentsResult;
                                                          })(selectedMedia.mediaUrl, id, announceAsyncCompletion);
                                                        }
                                                      } else {
                                                        const intl60 = channel(1114).intl;
                                                        if (intl60.string(channel(1114).t.JVuuz3) === label) {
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
                                                              channel(9111).downloadMediaAssetWithContentType(obj21);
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
                                                                obj2.title = intl.string(
                                                                  channel(fileSize[22]).t.cV3alD,
                                                                );
                                                                const intl2 = channel(fileSize[22]).intl;
                                                                obj2.body = intl2.string(
                                                                  channel(fileSize[22]).t.r4Zjzv,
                                                                );
                                                                id(fileSize[21]).show(obj2);
                                                              },
                                                            );
                                                            const tmpResult42 = channel(9111);
                                                          }
                                                        } else {
                                                          const intl61 = channel(1114).intl;
                                                          if (intl61.string(channel(1114).t.vbAEaA) === label) {
                                                            let mediaUrl2;
                                                            if (selectedMedia != null) {
                                                              mediaUrl2 = selectedMedia.mediaUrl;
                                                            }
                                                            if (null != mediaUrl2) {
                                                              const obj22 = { href: mediaUrl2 };
                                                              channel(8156).handleClick(obj22);
                                                              const tmpResult43 = channel(8156);
                                                            }
                                                          } else {
                                                            const intl62 = channel(1114).intl;
                                                            if (intl62.string(channel(1114).t["92CPQ+"]) !== label) {
                                                              const intl63 = channel(1114).intl;
                                                              if (intl63.string(channel(1114).t["8xHmxo"]) !== label) {
                                                                const intl64 = channel(1114).intl;
                                                                if (
                                                                  intl64.string(channel(1114).t["5IEsGx"]) === label
                                                                ) {
                                                                  const obj23 = {
                                                                    message,
                                                                    channel,
                                                                    chatInputRef,
                                                                    actionSource: "action_sheet",
                                                                  };
                                                                  tmp153(12579)(obj23);
                                                                  if ("Preview" === actionSheetSource) {
                                                                    channel(5965).transitionToMessage(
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
                                                                    const tmpResult44 = channel(5965);
                                                                  }
                                                                } else {
                                                                  const intl65 = channel(1114).intl;
                                                                  if (intl65.string(channel(1114).t.I3ltXO) === label) {
                                                                    const obj24 = {
                                                                      message,
                                                                      source: "long-press-sheet",
                                                                    };
                                                                    channel(9219).openForwardModal(obj24);
                                                                    const tmpResult45 = channel(9219);
                                                                  } else {
                                                                    const intl66 = channel(1114).intl;
                                                                    if (
                                                                      intl66.string(channel(1114).t.rBIGBL) === label
                                                                    ) {
                                                                      let id1;
                                                                      if (message != null) {
                                                                        id1 = message.id;
                                                                      }
                                                                      const result8 = tmp153(
                                                                        8448,
                                                                      ).openThreadCreationForMobile(
                                                                        channel,
                                                                        id1,
                                                                        "Message",
                                                                      );
                                                                      let result9 = null == message;
                                                                      if (!result9) {
                                                                        const tmpResult46 = channel(5543);
                                                                        result9 = tmpResult46.navigateToCreateThread(
                                                                          channel.guild_id,
                                                                          tmp153(11).castMessageIdAsChannelId(
                                                                            message.id,
                                                                          ),
                                                                        );
                                                                        const tmp153Result44 = tmp153(11);
                                                                      }
                                                                      if (!result9) {
                                                                        const tmpResult47 = channel(1100);
                                                                        tmpResult47.transitionToGuild(
                                                                          channel.guild_id,
                                                                          tmp153(11).castMessageIdAsChannelId(
                                                                            message.id,
                                                                          ),
                                                                        );
                                                                        const tmp153Result45 = tmp153(11);
                                                                      }
                                                                      const tmp153Result43 = tmp153(8448);
                                                                    } else {
                                                                      const intl67 = channel(1114).intl;
                                                                      if (
                                                                        intl67.string(channel(1114).t["39d0Wj"]) ===
                                                                        label
                                                                      ) {
                                                                        const tmpResult48 = channel(1100);
                                                                        tmpResult48.transitionToGuild(
                                                                          channel.guild_id,
                                                                          tmp153(11).castMessageIdAsChannelId(
                                                                            message.id,
                                                                          ),
                                                                        );
                                                                        const tmp153Result46 = tmp153(11);
                                                                      } else {
                                                                        const intl68 = channel(1114).intl;
                                                                        if (
                                                                          intl68.string(channel(1114).t.PHjkRE) ===
                                                                          label
                                                                        ) {
                                                                          tmp153(5834).hideActionSheet();
                                                                          const tmp153Result47 = tmp153(5834);
                                                                          const obj25 = {
                                                                            channel,
                                                                            commandType:
                                                                              channel(2126).ApplicationCommandType
                                                                                .MESSAGE,
                                                                            commandTargetId: message.id,
                                                                          };
                                                                          const result10 =
                                                                            channel(5543).navigateToContextMenuCommands(
                                                                              obj25,
                                                                            );
                                                                          const tmpResult49 = channel(5543);
                                                                        } else {
                                                                          const intl69 = channel(1114).intl;
                                                                          if (
                                                                            intl69.string(channel(1114).t.tpxJto) ===
                                                                            label
                                                                          ) {
                                                                            const obj26 = {
                                                                              channelId: id,
                                                                              messageId: id2,
                                                                              displayToast: true,
                                                                              source:
                                                                                channel(12054).SavedMessageSources
                                                                                  .LONG_PRESS_ACTION_SHEET,
                                                                            };
                                                                            const result11 =
                                                                              channel(12045).addOrUpdateSavedMessage(
                                                                                obj26,
                                                                              );
                                                                            const tmpResult50 = channel(12045);
                                                                          } else {
                                                                            const intl70 = channel(1114).intl;
                                                                            if (
                                                                              intl70.string(channel(1114).t.SvXS1Z) ===
                                                                              label
                                                                            ) {
                                                                              const obj27 = {
                                                                                channelId: id,
                                                                                messageId: id2,
                                                                                displayToast: true,
                                                                              };
                                                                              channel(12045).removeSavedMessage(obj27);
                                                                              const tmpResult51 = channel(12045);
                                                                            } else {
                                                                              const intl71 = channel(1114).intl;
                                                                              if (
                                                                                intl71.string(
                                                                                  channel(1114).t.mJ3P0N,
                                                                                ) === label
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
                                                                                tmp153(5834).openLazy(
                                                                                  channel(2128)(
                                                                                    12052,
                                                                                    dependencyMap.paths,
                                                                                  ),
                                                                                  "MessageReminderDurationActionSheet",
                                                                                  obj28,
                                                                                );
                                                                                const tmp153Result48 = tmp153(5834);
                                                                              } else {
                                                                                const intl72 = channel(1114).intl;
                                                                                if (
                                                                                  intl72.string(
                                                                                    channel(1114).t.vrbqs1,
                                                                                  ) === label
                                                                                ) {
                                                                                  const obj29 = {
                                                                                    createReminder(dueAt) {
                                                                                      const obj = SavedMessageHelpers;
                                                                                      return obj.addOrUpdateSavedMessage(
                                                                                        {
                                                                                          channelId: id,
                                                                                          messageId: id2,
                                                                                          dueAt,
                                                                                          displayToast: true,
                                                                                          source:
                                                                                            SavedMessageSources
                                                                                              .SavedMessageSources
                                                                                              .LONG_PRESS_ACTION_SHEET,
                                                                                        },
                                                                                      );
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
                                                                                  tmp153(5834).openLazy(
                                                                                    channel(2128)(
                                                                                      12052,
                                                                                      dependencyMap.paths,
                                                                                    ),
                                                                                    "MessageReminderDurationActionSheet",
                                                                                    obj29,
                                                                                  );
                                                                                  const tmp153Result49 = tmp153(5834);
                                                                                } else {
                                                                                  const intl73 = channel(1114).intl;
                                                                                  if (
                                                                                    intl73.string(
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
                                                                                            8847,
                                                                                          ).messageHasObscurableMedia(
                                                                                            message,
                                                                                          );
                                                                                        const tmpResult52 =
                                                                                          channel(8847);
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
                                                                                        tmp153(5834).openLazy(
                                                                                          channel(2128)(
                                                                                            12573,
                                                                                            dependencyMap.paths,
                                                                                          ),
                                                                                          closure_21,
                                                                                          obj30,
                                                                                        );
                                                                                        const tmp153Result50 =
                                                                                          tmp153(5834);
                                                                                      }
                                                                                    }
                                                                                  } else {
                                                                                    const intl74 = channel(1114).intl;
                                                                                    if (
                                                                                      intl74.string(
                                                                                        channel(1114).t.grdwwt,
                                                                                      ) === label
                                                                                    ) {
                                                                                      ({
                                                                                        channel_id: obj11.channelId,
                                                                                        id: obj11.messageId,
                                                                                      } = message);
                                                                                      tmp153(12580).endPollEarly({
                                                                                        channelId: null,
                                                                                        messageId: null,
                                                                                      });
                                                                                      const obj31 = {
                                                                                        channelId: null,
                                                                                        messageId: null,
                                                                                      };
                                                                                      const tmp153Result51 =
                                                                                        tmp153(12580);
                                                                                    } else {
                                                                                      const intl75 = channel(1114).intl;
                                                                                      if (
                                                                                        intl75.string(
                                                                                          channel(1114).t.Rjezbz,
                                                                                        ) === label
                                                                                      ) {
                                                                                        const obj32 = {
                                                                                          message,
                                                                                          guildId: guild_id,
                                                                                          onBack,
                                                                                        };
                                                                                        tmp153(5834).openLazy(
                                                                                          channel(2128)(
                                                                                            12593,
                                                                                            dependencyMap.paths,
                                                                                          ),
                                                                                          "AppInteractionInfoActionSheet",
                                                                                          obj32,
                                                                                        );
                                                                                        const tmp153Result52 =
                                                                                          tmp153(5834);
                                                                                      } else {
                                                                                        const intl76 =
                                                                                          channel(1114).intl;
                                                                                        if (
                                                                                          intl76.string(
                                                                                            channel(1114).t["4sxKOb"],
                                                                                          ) !== label
                                                                                        ) {
                                                                                          const intl77 =
                                                                                            channel(1114).intl;
                                                                                          if (
                                                                                            intl77.string(
                                                                                              channel(1114).t.wUIMqa,
                                                                                            ) !== label
                                                                                          ) {
                                                                                            const intl78 =
                                                                                              channel(1114).intl;
                                                                                            if (
                                                                                              intl78.string(
                                                                                                channel(1114).t.kFwAsa,
                                                                                              ) === label
                                                                                            ) {
                                                                                              closure_129_0 = id;
                                                                                              closure_129_1 = message;
                                                                                              closure_129_2 =
                                                                                                selectedMedia;
                                                                                              let sourceType1;
                                                                                              if (
                                                                                                selectedMedia != null
                                                                                              ) {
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
                                                                                                obj33.body =
                                                                                                  intl7.string(
                                                                                                    channel(1114).t
                                                                                                      .faHmO3,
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
                                                                                                tmp153(5832).show(
                                                                                                  obj33,
                                                                                                );
                                                                                                const tmp153Result53 =
                                                                                                  tmp153(5832);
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
                                                                                        const intl10 =
                                                                                          channel(1114).intl;
                                                                                        obj34.title = intl10.string(
                                                                                          channel(1114).t.VL1KOk,
                                                                                        );
                                                                                        const intl11 =
                                                                                          channel(1114).intl;
                                                                                        obj34.body = intl11.string(
                                                                                          channel(1114).t["vXZ+Fo"],
                                                                                        );
                                                                                        const intl12 =
                                                                                          channel(1114).intl;
                                                                                        obj34.cancelText =
                                                                                          intl12.string(
                                                                                            channel(1114).t["ETE/oC"],
                                                                                          );
                                                                                        const intl13 =
                                                                                          channel(1114).intl;
                                                                                        obj34.confirmText =
                                                                                          intl13.string(
                                                                                            channel(1114).t.YEHppG,
                                                                                          );
                                                                                        obj34.onConfirm =
                                                                                          function onConfirm() {
                                                                                            MessageActionCreatorsDefault.suppressEmbeds(
                                                                                              channel,
                                                                                              id,
                                                                                            );
                                                                                          };
                                                                                        tmp153(5832).show(obj34);
                                                                                        const tmp153Result54 =
                                                                                          tmp153(5832);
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
                                                              channel(7868).copy(mediaUrl3);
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
                                                              const tmpResult53 = channel(7868);
                                                            } else {
                                                              if (null != announceAsyncCompletion) {
                                                                tmp153(5834).hideActionSheet(
                                                                  channel(12555).ACTION_SHEET_KEY,
                                                                );
                                                                const tmp153Result55 = tmp153(5834);
                                                              }
                                                              tmp9 = tmp39;
                                                              if (null != mediaUrl3) {
                                                                const obj35 = { hostname: null };
                                                                const tmp153Result56 = tmp153(1259);
                                                                obj35.hostname = channel(8159).getHostname(mediaUrl3);
                                                                const tmp160 = isStaticChannelRoute(id);
                                                                let tmp46;
                                                                if (!tmp160) {
                                                                  tmp46 = id;
                                                                }
                                                                const obj36 = {
                                                                  channel_id: tmp46,
                                                                  channel_static_route: null,
                                                                };
                                                                let tmp47;
                                                                if (tmp160) {
                                                                  tmp47 = id;
                                                                }
                                                                obj36.channel_static_route = tmp47;
                                                                let merged = Object.assign(obj36);
                                                                tmp153Result56.track(
                                                                  constants.CONTEXT_MENU_MEDIA_LINK_COPIED,
                                                                  obj35,
                                                                );
                                                                tmp9 = tmp39;
                                                                const tmpResult54 = channel(8159);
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
      }
      if (onActionExecuted != null) {
        onActionExecuted(label);
      }
      return tmp9;
    }
    obj = channel(1383);
    if (tmpResult55.canReportMessage(message)) {
      const result13 = channel(8494).showReportModalForMessage(message, "mobile_message_action_sheet");
      const tmpResult56 = channel(8494);
    }
    tmpResult55 = channel(11509);
  }
}
