// discord_app/modules/share/native/ShareScreen.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
import EditableShareAttachmentsDefault from "EditableShareAttachments.tsx";
import ShareAttachmentsDefault from "ShareAttachments.tsx";
import ShareEmbedDefault from "ShareEmbed.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import MultiAccountStore from "../../multi_account/MultiAccountStore.tsx";
import MultiAccountSwitchStore from "../../multi_account/MultiAccountSwitchStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function getAttachmentsRestriction(type) {
  if (type instanceof React6) {
    if (refs(type.type)) {
      let tmp4;
      if (!PermissionStore.can(constants.ATTACH_FILES, type)) {
        const obj = { label: null };
        const intl = util.intl;
        obj.label = intl.string(util.t.P7yvbm);
        tmp4 = obj;
      }
      return tmp4;
    }
  }
}
function ShareScreenAttachments(editableAttachmentsProps) {
  editableAttachmentsProps = editableAttachmentsProps.editableAttachmentsProps;
  if (null != editableAttachmentsProps) {
    const obj2 = {};
    const merged = Object.assign(editableAttachmentsProps);
    obj2.disabled = tmp2;
    let tmp6 = closure_1_19(EditableShareAttachmentsDefault, obj2);
  } else {
    const obj = { attachments: tmp, isRevamp: true };
    tmp6 = closure_1_19(ShareAttachmentsDefault, obj);
  }
  return tmp6;
}
function ShareAttachmentDrafts(sharedContent) {
  sharedContent = sharedContent.sharedContent;
  const appEntryKey = sharedContent.appEntryKey;
  let openImageDescriptionModal = sharedContent.onEditDescription;
  if (openImageDescriptionModal === undefined) {
    openImageDescriptionModal = sharedContent(openImageDescriptionModal[19]).openImageDescriptionModal;
  }
  let merged = Object.assign(sharedContent, Object.assign({ sharedContent: 0, appEntryKey: 0, onEditDescription: 0 }));
  attachments = undefined;
  _slicedToArray = undefined;
  let onUpdate;
  [attachments, _slicedToArray] = onUpdate.useState(() => {
    attachments = sharedContent.attachments;
    return attachments.map((item) => {
      const obj = {};
      const merged = Object.assign(item);
      obj.id = appEntryKey(openImageDescriptionModal[20]).uniqueId("share-attachment-");
      return obj;
    });
  });
  onUpdate = onUpdate.useCallback((arg0, arg1) => {
    closure_0 = arg0;
    closure_1 = arg1;
    closure_4((arr) =>
      arr.map((id) => {
        let tmp = id;
        if (id.id === closure_1_0) {
          const obj = {};
          const merged = Object.assign(id);
          const merged1 = Object.assign(closure_1_1);
          tmp = obj;
        }
        return tmp;
      }),
    );
  }, []);
  const callback1 = onUpdate.useCallback((arg0) => {
    closure_0 = arg0;
    closure_4((arr) => arr.filter((id) => id.id !== closure_1_0));
  }, []);
  items = [attachments, onUpdate, callback1, openImageDescriptionModal, appEntryKey];
  let obj = {};
  const memo = onUpdate.useMemo(
    () => ({ attachments, onUpdate, onRemove: callback1, onEditDescription: openImageDescriptionModal, appEntryKey }),
    items,
  );
  let merged1 = Object.assign(merged);
  obj.sharedContent = sharedContent;
  obj.appEntryKey = appEntryKey;
  obj.attachments = attachments;
  obj.allowEmptyMessage = false;
  obj.editableAttachmentsProps = memo;
  return closure_19(ShareScreenContent, obj);
}
function ShareScreenContent(appEntryKey) {
  appEntryKey = appEntryKey.appEntryKey;
  const sharedContent = appEntryKey.sharedContent;
  const onClose = appEntryKey.onClose;
  const attachments = appEntryKey.attachments;
  const editableAttachmentsProps = appEntryKey.editableAttachmentsProps;
  let initialSelectedDestinations;
  let stateFromStores;
  let id;
  closure_10 = undefined;
  let first1;
  closure_12 = undefined;
  let currentUser;
  let str2;
  let embed;
  let isLoading;
  let allowEmptyMessage;
  items = [sharedContent];
  const tmp3 = editableAttachmentsProps(
    initialSelectedDestinations.useState(
      initialSelectedDestinations.useMemo(() => {
        items = [];
        if (null != sharedContent.targetUserId) {
          const obj = { type: "user", id: sharedContent.targetUserId };
          items.push(obj);
        }
        if (null != sharedContent.targetChannelId) {
          const obj2 = { type: "channel", id: sharedContent.targetChannelId };
          items.push(obj2);
        }
        return items;
      }, items),
    ),
    2,
  );
  initialSelectedDestinations = tmp3[0];
  closure_6 = tmp3[1];
  if (attachments.length > isLoading) {
    let intl2 = appEntryKey(onClose[16]).intl;
    let obj2 = { limit: tmp4 };
    let formatToPlainStringResult = intl2.formatToPlainString(appEntryKey(onClose[16]).t["qqyp/e"], obj2);
  } else if (length >= allowEmptyMessage) {
    let intl = appEntryKey(onClose[16]).intl;
    let obj3 = { count: tmp6 };
    formatToPlainStringResult = intl.formatToPlainString(appEntryKey(onClose[16]).t["3Fbkir"], obj3);
  }
  const tmp = closure_22();
  const items1 = [currentUser];
  stateFromStores = appEntryKey(onClose[21]).useStateFromStores(items1, () => currentUser.getCurrentUser());
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let obj4 = appEntryKey(onClose[21]);
  const items2 = [stateFromStores];
  let stateFromStores1 = appEntryKey(onClose[21]).useStateFromStores(items2, () =>
    stateFromStores.getCanUseMultiAccountMobile(),
  );
  const tmp12Result = appEntryKey(onClose[21]);
  if (stateFromStores1) {
    stateFromStores1 = tmp12Result6.useMultiAccountUsers().multiAccountUsers.length > 1;
  }
  initialSelectedDestinations.useRef(id);
  const items3 = [id];
  const effect = obj.useEffect(() => {
    if (ref.current !== id) {
      ref.current = id;
      closure_6([]);
    }
  }, items3);
  const callback = obj.useCallback((arg0) => {
    closure_6(arg0);
  }, []);
  const tmp2Result = editableAttachmentsProps(initialSelectedDestinations.useState(0), 2);
  closure_10 = tmp2Result[1];
  const tmp2Result3 = editableAttachmentsProps(initialSelectedDestinations.useState(false), 2);
  first1 = tmp2Result3[0];
  closure_12 = tmp2Result3[1];
  currentUser = obj.useRef(first1);
  if (initialSelectedDestinations.length <= 1) {
    const intl4 = tmp12(tmp13[16]).intl;
    let stringResult = intl4.string(tmp12(tmp13[16]).t.TXNS7S);
  } else {
    let intl3 = tmp12(tmp13[16]).intl;
    let obj5 = { count: length };
    stringResult = intl3.formatToPlainString(tmp12(tmp13[16]).t.jWtYUm, obj5);
  }
  tmp12Result6 = appEntryKey(onClose[22]);
  const items4 = [id];
  const stateFromStores2 = appEntryKey(onClose[21]).useStateFromStores(items4, () => id.getIsSwitchingAccount());
  let str = sharedContent.text;
  if (str == null) {
    str = "";
  }
  const tmp2Result4 = editableAttachmentsProps(initialSelectedDestinations.useState(str), 2);
  str2 = tmp2Result4[0];
  const tmp26 = sharedContent(onClose[23])(str2);
  embed = tmp26.embed;
  isLoading = tmp26.isLoading;
  if (!allowEmptyMessage) {
    allowEmptyMessage = attachments.length > 0;
  }
  if (!allowEmptyMessage) {
    allowEmptyMessage = str2.trim().length > 0;
  }
  const items5 = [appEntryKey, onClose, initialSelectedDestinations, attachments, str2, allowEmptyMessage];
  const items6 = [embed, isLoading, attachments, editableAttachmentsProps, first1];
  const callback1 = obj.useCallback(
    attachments(function* () {
      if (React === 2) {
        React = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          React = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              React = 3;
              throw value;
            } else if (arg0 === 2) {
              React = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              appEntryKey = tmp7;
              closure_128_0 = undefined;
              closure_128_1 = undefined;
              closure_128_2 = undefined;
              closure_128_3 = undefined;
              closure_128_4 = undefined;
              let sentDestinations;
              let failedDestinations;
              let transitionChannelId;
              let uploadErrorToAlert;
              closure_128_9 = undefined;
              if (!ref.current) {
                if (allowEmptyMessage) {
                  ref.current = true;
                  closure_12(true);
                  c3 = 1;
                  c4 = 2;
                  React = 1;
                  let obj5 = {
                    value: Promise.all(first.map(appEntryKey(tmp103[24]).getOrResolveChannelIdFromDestinationId)),
                    done: false,
                  };
                  return obj5;
                }
              }
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_129_12(false);
            closure_129_13.current = false;
            throw tmp103;
          } else if (2 === tmp7) {
            if (arg0 === 1) {
              React = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_12(false);
              closure_129_13.current = false;
              React = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_128_0 = value;
              closure_128_1 = appEntryKey(tmp103[25]).pairDestinationsWithChannels(closure_129_5, closure_128_0);
              if (0 === closure_128_1.length) {
                const intl3 = appEntryKey(tmp103[16]).intl;
                appEntryKey(tmp103[26]).showInformationToast(intl3.string(appEntryKey(tmp103[16]).t.wFcUiF));
                c3 = 0;
                closure_129_12(false);
                closure_129_13.current = false;
                React = 3;
                let obj8 = { value: undefined, done: true };
                return obj8;
              } else {
                closure_128_2 = closure_129_3.map((mimeType) => {
                  let str = mimeType.mimeType;
                  if (str == null) {
                    str = "unknown";
                  }
                  return str;
                });
                c4 = 3;
                React = 1;
                let obj9 = {
                  value: Promise.all(
                    closure_128_1.map(
                      (() => {
                        closure_0 = c3(function* (arg0) {
                          if (c6 === 2) {
                            c6 = 3;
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
                              c6 = 2;
                              if (0 === c5) {
                                if (arg0 === 1) {
                                  c6 = 3;
                                  throw value;
                                } else if (arg0 === 2) {
                                  c6 = 3;
                                  const obj3 = { value, done: true };
                                  return obj3;
                                } else {
                                  const attachment_mimetypes = tmp3;
                                  closure_1 = tmp7;
                                  closure_129_0 = undefined;
                                  closure_129_1 = undefined;
                                  ({ destination: closure_129_0, channelId: closure_129_1 } = closure_0);
                                  let channel2;
                                  c5 = 1;
                                  c6 = 1;
                                  return { value: "formatToPlainString", done: true };
                                }
                              } else if (1 === tmp7) {
                                if (arg0 === 1) {
                                  c6 = 3;
                                  throw value;
                                } else if (arg0 === 2) {
                                  c6 = 3;
                                  const obj5 = { value, done: true };
                                  return obj5;
                                } else {
                                  channel2 = channel.getChannel(closure_129_1);
                                  if (null == channel2) {
                                    const obj7 = { status: "failed", destination: closure_129_0, uploadError: null };
                                    c6 = 3;
                                    const obj8 = { value: obj7, done: true };
                                    return obj8;
                                  } else {
                                    c4 = 1;
                                    const obj9 = { attachments, channel: channel2, comment };
                                    c5 = 3;
                                    c6 = 1;
                                    const obj10 = { value: closure_3_0(paths[26]).sendShareMessage(obj9), done: false };
                                    return obj10;
                                  }
                                }
                              } else if (2 === tmp7) {
                                c4 = 0;
                                closure_129_3 = closure_3;
                                const obj11 = {
                                  status: "failed",
                                  destination: closure_129_0,
                                  uploadError: closure_3_0(paths[25]).getShareUploadError(closure_129_3),
                                };
                                c6 = 3;
                                const obj12 = { value: obj11, done: true };
                                return obj12;
                              } else if (arg0 === 1) {
                                c6 = 3;
                                throw value;
                              } else if (arg0 === 2) {
                                c4 = 0;
                                c6 = 3;
                                const obj13 = { value, done: true };
                                return obj13;
                              } else {
                                c4 = 0;
                                const obj15 = {
                                  guild_id: channel2.guild_id,
                                  channel_id: channel2.id,
                                  channel_type: channel2.type,
                                  num_attachments: attachments.length,
                                  attachment_mimetypes,
                                };
                                tmp3(paths[27]).track(constants.SHARE_MESSAGE_SENT, obj15);
                                const obj16 = { status: "sent", destination: closure_129_0, channelId: closure_129_1 };
                                c6 = 3;
                                const obj = { value: obj16, done: true };
                                return obj;
                              }
                            } catch (tmp26) {
                              closure_3 = tmp26;
                              if (tmp4 === c4) {
                                c6 = tmp2;
                                throw tmp26;
                              } else {
                                c5 = tmp;
                              }
                            }
                          }
                        });
                        return function () {
                          const self = this;
                          const apply = closure_0.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        };
                      })(),
                    ),
                  ),
                  done: false,
                };
                return obj9;
              }
              const obj23 = appEntryKey(tmp103[25]);
            }
          } else if (3 === tmp7) {
            if (arg0 === 1) {
              React = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_12(false);
              closure_129_13.current = false;
              React = 3;
              let obj10 = { value, done: true };
              return obj10;
            } else {
              closure_128_3 = value;
              closure_128_4 = appEntryKey(tmp103[25]).resolveShareSendOutcome(closure_128_3);
              sentDestinations = closure_128_4.sentDestinations;
              failedDestinations = closure_128_4.failedDestinations;
              transitionChannelId = closure_128_4.transitionChannelId;
              uploadErrorToAlert = closure_128_4.uploadErrorToAlert;
              if (0 === failedDestinations.length) {
                if (null != transitionChannelId) {
                  let obj11 = { channelId: transitionChannelId };
                  c4 = 4;
                  React = 1;
                  let obj13 = { value: tmp3(tmp103[28]).fetchMessages(obj11), done: false };
                  return obj13;
                }
              }
              if (sentDestinations.length > 0) {
                closure_129_6((arr) => appEntryKey(onClose[25]).withoutSentDestinations(arr, React));
                closure_129_10((arg0) => arg0 + 1);
              }
              if (null == uploadErrorToAlert) {
                closure_128_9 = React.lazy(() => closure_1_0(paths[34])(paths[33], paths.paths));
                const obj14 = { title: null, content: null, failedDestinations: null };
                const intl = appEntryKey(tmp103[16]).intl;
                obj14.title = intl.string(appEntryKey(tmp103[16]).t.dA1gbw);
                const intl2 = appEntryKey(tmp103[16]).intl;
                let obj15 = { count: failedDestinations.length };
                obj14.content = intl2.formatToPlainString(appEntryKey(tmp103[16]).t.thm88D, obj15);
                obj14.failedDestinations = failedDestinations;
                appEntryKey(tmp103[35]).openAlert("share-failed-alert-modal", closure_1_19(closure_128_9, obj14));
                c3 = 0;
                closure_129_12(false);
                closure_129_13.current = false;
                const obj4 = appEntryKey(tmp103[35]);
              } else {
                appEntryKey(tmp103[32]);
                let obj16 = {
                  file: uploadErrorToAlert.file,
                  guildId: uploadErrorToAlert.guildId,
                  analyticsLocations: [],
                  code: uploadErrorToAlert.code,
                  reason: uploadErrorToAlert.reason,
                  appEntryKey: closure_129_0,
                };
              }
              c3 = 0;
              closure_129_12(false);
              closure_129_13.current = false;
              React = 3;
              return { value: "JSON", done: null };
            }
          } else if (arg0 === 1) {
            React = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_12(false);
            closure_129_13.current = false;
            React = 3;
            const obj17 = { value, done: true };
            return obj17;
          } else {
            appEntryKey(tmp103[29]).transitionToChannel(transitionChannelId, {
              navigationReplace: true,
              openTextInVoiceIfVoiceChannel: true,
            });
            const obj18 = appEntryKey(tmp103[29]);
            if (obj19.isAndroid()) {
              tmp3(tmp103[31]).launchApp();
              let obj = tmp3(tmp103[31]);
            }
            closure_129_2();
            c3 = 0;
            closure_129_12(false);
            closure_129_13.current = false;
            React = 3;
            const obj22 = { value: undefined, done: true };
            return obj22;
          }
          React = 3;
        } catch (tmp103) {
          if (tmp4 === c3) {
            React = tmp2;
            throw tmp103;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items5,
  );
  const memo = obj.useMemo(() => {
    if (null != embed) {
      const obj = { attachments, editableAttachmentsProps, disabled: first1 };
      items = [closure_2_19(ShareScreenAttachments, obj)];
      embed = undefined;
      if (tmp != null) {
        embed = tmp.embed;
      }
      const obj2 = { children: null };
      const obj3 = { embed, isLoadingEmbed: isLoading, isRevamp: true };
      items[1] = closure_2_19(ShareEmbedDefault, obj3);
      obj2.children = items;
      let tmp4Result = nativeID2(nativeID, obj2);
    } else {
      tmp4Result = null;
    }
    return tmp4Result;
  }, items6);
  let obj6 = { style: tmp.container, children: null };
  let obj7 = {
    title: null,
    subtitle: null,
    subtitleColor: "text-feedback-warning",
    headerStatusBarHeight: null,
    headerRight: null,
    onClose: null,
  };
  const tmp12Result7 = appEntryKey(onClose[21]);
  const tmp31 = closure_6;
  const intl5 = tmp12(tmp13[16]).intl;
  obj7.title = intl5.string(appEntryKey(onClose[16]).t["MR7/kg"]);
  obj7.subtitle = formatToPlainStringResult;
  const tmp25Result = sharedContent(onClose[38]);
  let PX_8;
  if (tmp12Result8.isIOS()) {
    PX_8 = tmp25(tmp13[15]).space.PX_8;
  }
  obj7.headerStatusBarHeight = PX_8;
  let fn;
  if (stateFromStores1) {
    if (null != stateFromStores) {
      fn = (arg0) => {
        const obj = { accessibilityRole: "button", accessibilityLabel: null, onPress: null, androidRippleConfig: null };
        const intl = util.intl;
        obj.accessibilityLabel = intl.string(util.t.WbFpq4);
        obj.onPress = function onPress() {
          return appEntryKey(onClose[40]).showShareAccountSwitcher(closure_1_0);
        };
        obj.androidRippleConfig = { borderless: true, foreground: true };
        const merged = Object.assign(arg0);
        obj.children = closure_2_19(native.Avatar, {
          user: stateFromStores,
          size: native.AvatarSizes.XSMALL,
          guildId: "backgroundColor",
        });
        return closure_2_19(Pressables.PressableOpacity, obj);
      };
    }
  }
  obj7.headerRight = fn;
  tmp12Result8 = appEntryKey(onClose[30]);
  let tmp34;
  if (!tmp12Result9.isMetaQuest()) {
    tmp34 = onClose;
  }
  obj7.onClose = tmp34;
  const items7 = [closure_19(tmp25Result, obj7), ,];
  if (stateFromStores2) {
    let tmp29Result = closure_19(tmp12(tmp13[44]).SceneLoadingIndicator, {});
  } else {
    let obj8 = {
      rowMode: UserRowModes.TOGGLE,
      initialSelectedDestinations,
      onSelectedDestinationChange: callback,
      getRowIsUnavailable: null,
      insetEnd: 0,
      disableGradient: true,
      disableStickySections: true,
      disableSelection: null,
      disableLongPress: null,
    };
    let tmp37;
    if (attachments.length > 0) {
      tmp37 = getAttachmentsRestriction;
    }
    obj8.getRowIsUnavailable = tmp37;
    obj8.disableSelection = length >= allowEmptyMessage || tmp5;
    const tmp25Result3 = tmp25(tmp13[43]);
    obj8.disableLongPress = tmp12(tmp13[30]).isAndroid();
    tmp29Result = closure_19(tmp25Result3, obj8, tmp2Result[0]);
    const tmp12Result10 = tmp12(tmp13[30]);
  }
  items7[1] = tmp29Result;
  let obj9 = {
    text: str2,
    setText: tmp2Result4[1],
    preview: memo,
    sendLabel: stringResult,
    canSend: null,
    isSending: null,
    onSend: null,
    disabled: null,
    appEntryKey: null,
  };
  let tmp41 = length > 0;
  tmp12Result9 = appEntryKey(onClose[42]);
  if (tmp41) {
    tmp41 = !tmp5;
  }
  if (tmp41) {
    tmp41 = !stateFromStores2;
  }
  if (tmp41) {
    tmp41 = allowEmptyMessage;
  }
  let obj10 = { children: null };
  obj9.canSend = tmp41;
  obj9.isSending = first1;
  obj9.onSend = callback1;
  obj9.disabled = attachments.length > isLoading;
  obj9.appEntryKey = appEntryKey;
  items7[2] = closure_19(sharedContent(onClose[45]), obj9);
  obj6.children = items7;
  obj10.children = closure_21(tmp31, obj6);
  return closure_19(appEntryKey(onClose[37]).SafeAreaProviderCompat, obj10);
}
const View = fn(17).View;
const ChannelRecord = fn(5154);
({ ChannelRecordBase: closure_9, isGuildChannelType: closure_10 } = ChannelRecord);
const Constants = fn(1071);
({ AnalyticEvents: closure_14, Permissions: closure_15, MAX_UPLOAD_COUNT: closure_16 } = Constants);
const MAX_DESTINATION_COUNT = fn(9103).MAX_DESTINATION_COUNT;
const UserRowModes = fn(9104).UserRowModes;
const jsxProd = fn(21);
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = jsxProd);
const createStyles = fn(5299);
let obj2 = { container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER } };
let closure_22 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/ShareScreen.tsx");

export default function ShareScreen(attachmentEditingEnabled) {
  const merged = Object.assign(attachmentEditingEnabled, Object.assign({ attachmentEditingEnabled: 0 }));
  if (attachmentEditingEnabled.attachmentEditingEnabled) {
    const obj2 = {};
    const merged1 = Object.assign(merged);
    let tmp2Result = closure_1_19(ShareAttachmentDrafts, obj2);
  } else {
    const obj = {};
    const merged2 = Object.assign(merged);
    obj.attachments = merged.sharedContent.attachments;
    obj.allowEmptyMessage = true;
    tmp2Result = closure_1_19(ShareScreenContent, obj);
  }
  return tmp2Result;
}
