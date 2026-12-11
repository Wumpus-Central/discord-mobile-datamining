// discord_app/modules/share/native/ShareScreen.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import Pressables from "../../../design/void/Pressables/native/Pressables.tsx";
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
const View = fn(17).View;
const ChannelRecord = fn(5095);
({ ChannelRecordBase: closure_9, isGuildChannelType: closure_10 } = ChannelRecord);
const Constants = fn(1071);
({ AnalyticEvents: closure_14, Permissions: closure_15, MAX_UPLOAD_COUNT: closure_16 } = Constants);
const MAX_DESTINATION_COUNT = fn(9022).MAX_DESTINATION_COUNT;
const UserRowModes = fn(9023).UserRowModes;
const jsxProd = fn(21);
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = jsxProd);
const createStyles = fn(5242);
let obj2 = { container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER } };
let closure_22 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/ShareScreen.tsx");

export default function ShareScreen(appEntryKey) {
  appEntryKey = appEntryKey.appEntryKey;
  const sharedContent = appEntryKey.sharedContent;
  const onClose = appEntryKey.onClose;
  initialSelectedDestinations = undefined;
  _slicedToArray = undefined;
  let stateFromStores;
  let id;
  let ref;
  let isSwitchingAccount;
  c9 = undefined;
  closure_10 = undefined;
  let first1;
  let embed;
  let isLoading;
  items = [sharedContent];
  [initialSelectedDestinations, _slicedToArray] = stateFromStores.useState(
    stateFromStores.useMemo(() => {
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
  );
  if (sharedContent.attachments.length > closure_16) {
    let intl2 = appEntryKey(onClose[16]).intl;
    let obj2 = { limit: tmp4 };
    let formatToPlainStringResult = intl2.formatToPlainString(appEntryKey(onClose[16]).t["qqyp/e"], obj2);
  } else if (length >= MAX_DESTINATION_COUNT) {
    let intl = appEntryKey(onClose[16]).intl;
    let obj3 = { count: tmp6 };
    formatToPlainStringResult = intl.formatToPlainString(appEntryKey(onClose[16]).t["3Fbkir"], obj3);
  }
  const tmp = closure_22();
  const items1 = [isLoading];
  stateFromStores = appEntryKey(onClose[17]).useStateFromStores(items1, () => isLoading.getCurrentUser());
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let obj4 = appEntryKey(onClose[17]);
  const items2 = [ref];
  let stateFromStores1 = appEntryKey(onClose[17]).useStateFromStores(items2, () => ref.getCanUseMultiAccountMobile());
  const tmp12Result = appEntryKey(onClose[17]);
  if (stateFromStores1) {
    stateFromStores1 = tmp12Result6.useMultiAccountUsers().multiAccountUsers.length > 1;
  }
  ref = obj.useRef(id);
  const items3 = [id];
  const effect = obj.useEffect(() => {
    if (ref.current !== id) {
      ref.current = id;
      closure_4([]);
    }
  }, items3);
  const callback = obj.useCallback((arg0) => {
    closure_4(arg0);
  }, []);
  const tmp2Result = _slicedToArray(stateFromStores.useState(0), 2);
  isSwitchingAccount = tmp2Result[1];
  tmp12Result6 = appEntryKey(onClose[18]);
  [tmp21, c9] = stateFromStores.useState(false);
  closure_10 = obj.useRef(tmp21);
  if (initialSelectedDestinations.length <= 1) {
    const intl4 = tmp12(tmp13[16]).intl;
    let stringResult = intl4.string(tmp12(tmp13[16]).t.TXNS7S);
  } else {
    let intl3 = tmp12(tmp13[16]).intl;
    let obj5 = { count: length };
    stringResult = intl3.formatToPlainString(tmp12(tmp13[16]).t.jWtYUm, obj5);
  }
  const tmp2Result3 = _slicedToArray(stateFromStores.useState(false), 2);
  const items4 = [isSwitchingAccount];
  const stateFromStores2 = appEntryKey(onClose[17]).useStateFromStores(items4, () =>
    isSwitchingAccount.getIsSwitchingAccount(),
  );
  let str = sharedContent.text;
  if (str == null) {
    str = "";
  }
  const tmp2Result4 = _slicedToArray(stateFromStores.useState(str), 2);
  first1 = tmp2Result4[0];
  const tmp27 = sharedContent(onClose[19])(first1);
  embed = tmp27.embed;
  isLoading = tmp27.isLoading;
  const items5 = [appEntryKey, onClose, initialSelectedDestinations, sharedContent.attachments, first1];
  const items6 = [embed, isLoading, sharedContent.attachments];
  const callback1 = obj.useCallback(
    initialSelectedDestinations(function* () {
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
          return { value: "IconComponent", done: "IconComponent" };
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
              let attachments;
              closure_128_3 = undefined;
              closure_128_4 = undefined;
              closure_128_5 = undefined;
              let sentDestinations;
              let failedDestinations;
              let transitionChannelId;
              let uploadErrorToAlert;
              closure_128_10 = undefined;
              if (!ref.current) {
                ref.current = true;
                _undefined(true);
                c3 = 1;
                c4 = 2;
                React = 1;
                let obj5 = {
                  value: Promise.all(first.map(appEntryKey(tmp103[20]).getOrResolveChannelIdFromDestinationId)),
                  done: false,
                };
                return obj5;
              }
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_129_9(false);
            closure_129_10.current = false;
            throw tmp103;
          } else if (2 === tmp7) {
            if (arg0 === 1) {
              React = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_9(false);
              closure_129_10.current = false;
              React = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              closure_128_0 = value;
              closure_128_1 = appEntryKey(tmp103[21]).pairDestinationsWithChannels(closure_129_3, closure_128_0);
              if (0 === closure_128_1.length) {
                const intl3 = appEntryKey(tmp103[16]).intl;
                appEntryKey(tmp103[22]).showInformationToast(intl3.string(appEntryKey(tmp103[16]).t.wFcUiF));
                c3 = 0;
                closure_129_9(false);
                closure_129_10.current = false;
                React = 3;
                let obj8 = { value: undefined, done: true };
                return obj8;
              } else {
                attachments = closure_129_1.attachments;
                closure_128_3 = attachments.map((mimeType) => {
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
                              return { value: "IconComponent", done: "IconComponent" };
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
                                  const attachments = tmp3;
                                  closure_1 = tmp7;
                                  closure_129_0 = undefined;
                                  closure_129_1 = undefined;
                                  ({ destination: closure_129_0, channelId: closure_129_1 } = closure_0);
                                  let channel2;
                                  c5 = 1;
                                  c6 = 1;
                                  return { value: "format", done: null };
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
                                    const obj10 = { value: closure_3_0(paths[22]).sendShareMessage(obj9), done: false };
                                    return obj10;
                                  }
                                }
                              } else if (2 === tmp7) {
                                c4 = 0;
                                closure_129_3 = attachment_mimetypes;
                                const obj11 = {
                                  status: "failed",
                                  destination: closure_129_0,
                                  uploadError: closure_3_0(paths[21]).getShareUploadError(closure_129_3),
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
                                tmp3(paths[23]).track(constants.SHARE_MESSAGE_SENT, obj15);
                                const obj16 = { status: "sent", destination: closure_129_0, channelId: closure_129_1 };
                                c6 = 3;
                                const obj = { value: obj16, done: true };
                                return obj;
                              }
                            } catch (tmp26) {
                              attachment_mimetypes = tmp26;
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
              const obj23 = appEntryKey(tmp103[21]);
            }
          } else if (3 === tmp7) {
            if (arg0 === 1) {
              React = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              closure_129_9(false);
              closure_129_10.current = false;
              React = 3;
              let obj10 = { value, done: true };
              return obj10;
            } else {
              closure_128_4 = value;
              closure_128_5 = appEntryKey(tmp103[21]).resolveShareSendOutcome(closure_128_4);
              sentDestinations = closure_128_5.sentDestinations;
              failedDestinations = closure_128_5.failedDestinations;
              transitionChannelId = closure_128_5.transitionChannelId;
              uploadErrorToAlert = closure_128_5.uploadErrorToAlert;
              if (0 === failedDestinations.length) {
                if (null != transitionChannelId) {
                  let obj11 = { channelId: transitionChannelId };
                  c4 = 4;
                  React = 1;
                  let obj13 = { value: tmp3(tmp103[24]).fetchMessages(obj11), done: false };
                  return obj13;
                }
              }
              if (sentDestinations.length > 0) {
                closure_129_4((arr) => appEntryKey(onClose[21]).withoutSentDestinations(arr, closure_1_6));
                closure_129_8((arg0) => arg0 + 1);
              }
              if (null == uploadErrorToAlert) {
                closure_128_10 = React.lazy(() => closure_1_0(paths[30])(paths[29], paths.paths));
                const obj14 = { title: null, content: null, failedDestinations: null };
                const intl = appEntryKey(tmp103[16]).intl;
                obj14.title = intl.string(appEntryKey(tmp103[16]).t.dA1gbw);
                const intl2 = appEntryKey(tmp103[16]).intl;
                let obj15 = { count: failedDestinations.length };
                obj14.content = intl2.formatToPlainString(appEntryKey(tmp103[16]).t.thm88D, obj15);
                obj14.failedDestinations = failedDestinations;
                appEntryKey(tmp103[31]).openAlert("share-failed-alert-modal", closure_1_19(closure_128_10, obj14));
                c3 = 0;
                closure_129_9(false);
                closure_129_10.current = false;
                const obj4 = appEntryKey(tmp103[31]);
              } else {
                appEntryKey(tmp103[28]);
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
              closure_129_9(false);
              closure_129_10.current = false;
              React = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else if (arg0 === 1) {
            React = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_9(false);
            closure_129_10.current = false;
            React = 3;
            const obj17 = { value, done: true };
            return obj17;
          } else {
            appEntryKey(tmp103[25]).transitionToChannel(transitionChannelId, {
              navigationReplace: true,
              openTextInVoiceIfVoiceChannel: true,
            });
            const obj18 = appEntryKey(tmp103[25]);
            if (obj19.isAndroid()) {
              tmp3(tmp103[27]).launchApp();
              let obj = tmp3(tmp103[27]);
            }
            closure_129_2();
            c3 = 0;
            closure_129_9(false);
            closure_129_10.current = false;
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
      const obj = { attachments: sharedContent.attachments, isRevamp: true };
      items = [closure_2_19(ShareAttachmentsDefault, obj)];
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
  const tmp12Result7 = appEntryKey(onClose[17]);
  const tmp32 = id;
  const intl5 = tmp12(tmp13[16]).intl;
  obj7.title = intl5.string(appEntryKey(onClose[16]).t["MR7/kg"]);
  obj7.subtitle = formatToPlainStringResult;
  const tmp33 = sharedContent(onClose[35]);
  let PX_8;
  if (tmp12Result8.isIOS()) {
    PX_8 = tmp26(tmp13[15]).space.PX_8;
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
          return appEntryKey(onClose[37]).showShareAccountSwitcher(closure_1_0);
        };
        obj.androidRippleConfig = { borderless: true, foreground: true };
        const merged = Object.assign(arg0);
        obj.children = closure_2_19(native.Avatar, {
          user: stateFromStores,
          size: native.AvatarSizes.XSMALL,
          guildId: "t",
        });
        return closure_2_19(Pressables.PressableOpacity, obj);
      };
    }
  }
  obj7.headerRight = fn;
  tmp12Result8 = appEntryKey(onClose[26]);
  let tmp35;
  if (!tmp12Result9.isMetaQuest()) {
    tmp35 = onClose;
  }
  obj7.onClose = tmp35;
  const items7 = [closure_19(tmp33, obj7), ,];
  if (stateFromStores2) {
    let tmp30Result = closure_19(tmp12(tmp13[41]).SceneLoadingIndicator, {});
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
    let tmp38;
    if (sharedContent.attachments.length > 0) {
      tmp38 = getAttachmentsRestriction;
    }
    obj8.getRowIsUnavailable = tmp38;
    obj8.disableSelection = length >= MAX_DESTINATION_COUNT || tmp5;
    const tmp26Result = tmp26(tmp13[40]);
    obj8.disableLongPress = tmp12(tmp13[26]).isAndroid();
    tmp30Result = closure_19(tmp26Result, obj8, tmp2Result[0]);
    const tmp12Result10 = tmp12(tmp13[26]);
  }
  items7[1] = tmp30Result;
  let obj9 = {
    text: first1,
    setText: tmp2Result4[1],
    preview: memo,
    sendLabel: stringResult,
    canSend: null,
    isSending: null,
    onSend: null,
    disabled: null,
    appEntryKey: null,
  };
  let tmp42 = length > 0;
  tmp12Result9 = appEntryKey(onClose[39]);
  if (tmp42) {
    tmp42 = !tmp5;
  }
  if (tmp42) {
    tmp42 = !stateFromStores2;
  }
  let obj10 = { children: null };
  obj9.canSend = tmp42;
  obj9.isSending = tmp21;
  obj9.onSend = callback1;
  obj9.disabled = sharedContent.attachments.length > closure_16;
  obj9.appEntryKey = appEntryKey;
  items7[2] = closure_19(sharedContent(onClose[42]), obj9);
  obj6.children = items7;
  obj10.children = closure_21(tmp32, obj6);
  return closure_19(appEntryKey(onClose[34]).SafeAreaProviderCompat, obj10);
}
