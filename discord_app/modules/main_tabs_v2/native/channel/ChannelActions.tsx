// discord_app/modules/main_tabs_v2/native/channel/ChannelActions.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import ComponentDispatchUtils from "../../../../utils/ComponentDispatchUtils.tsx";
import PlatformUtils from "../../../../utils/PlatformUtils.tsx";
import RootNavigationRef from "../../RootNavigationRef.native.tsx";
import ChatInputUtils from "../../../../utils/native/ChatInputUtils.tsx";
import VoiceNormalIcon from "../../../../design/components/Icon/native/redesign/generated/VoiceNormalIcon.tsx";
import openChannelSecondaryViewChatDefault from "../../../app_channels/native/openChannelSecondaryViewChat.tsx";
import PhoneCallIcon from "../../../../design/components/Icon/native/redesign/generated/PhoneCallIcon.tsx";
import PhoneHangUpIcon from "../../../../design/components/Icon/native/redesign/generated/PhoneHangUpIcon.tsx";
import ForumActionCreatorsDefault from "../../../forums/ForumActionCreators.tsx";
import PrivateChannelCallUtils from "../../../../utils/native/PrivateChannelCallUtils.tsx";
import showThreadBrowserModalDefault from "../../../threads/native/showThreadBrowserModal.tsx";
import SwipeToMemberListUtils from "../sidebar/member_list/SwipeToMemberListUtils.tsx";
import useSearchContext from "../../../search/native/hooks/useSearchContext.tsx";
import TrackingDefault from "../../../search/native/tracking/Tracking.tsx";
import GuildDirectorySearchModalActionCreatorsDefault from "../../../directory_channels/native/components/GuildDirectorySearchModalActionCreators.tsx";
import closeAndExitAppChannelDefault from "../../../app_channels/native/closeAndExitAppChannel.tsx";
import IconActionButtonDefault from "../shared_components/IconActionButton.tsx";
import ConversationCoachmark from "../../../conversations/components/native/ConversationCoachmark.tsx";
import PrivateChannelButtonsDefault from "header/PrivateChannelButtons.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ActiveThreadsStore from "../../../threads/ActiveThreadsStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import VoiceStateStore from "../../../../stores/VoiceStateStore.tsx";

require = fn;
function JoinCallIcon() {
  return gesture(PhoneCallIcon.PhoneCallIcon, { size: "sm", color: nativeDefault.unsafe_rawColors.GREEN_360 });
}
function EndCallIcon() {
  return gesture(PhoneHangUpIcon.PhoneHangUpIcon, { size: "sm", color: nativeDefault.unsafe_rawColors.RED_400 });
}
function LfgVoiceActiveIcon() {
  return gesture(VoiceNormalIcon.VoiceNormalIcon, { size: "sm", color: nativeDefault.unsafe_rawColors.GREEN_360 });
}
function LfgVoiceInactiveIcon() {
  return gesture(VoiceNormalIcon.VoiceNormalIcon, { size: "sm" });
}
function ChannelActionButtons(channel) {
  channel = channel.channel;
  const screenIndex = channel.screenIndex;
  let flag = channel.isNavigationScreen;
  if (flag === undefined) {
    flag = true;
  }
  let items1;
  closure_6 = undefined;
  let hasChannelOverflowMenu;
  let tmp = closure_17();
  const navigation = channel(flag[19]).useNavigation();
  let obj = channel(flag[19]);
  const tmp5 = screenIndex(flag[20])(channel);
  const canSearchForumPosts = channel(flag[21]).useCanSearchForumPosts(channel);
  let tmp7 = screenIndex(flag[22])();
  let obj2 = channel(flag[21]);
  items = [items1];
  items1 = [];
  const stateFromStores = channel(flag[23]).useStateFromStores(items, () =>
    ActiveThreadsStore.hasThreadsForChannel(channel.guild_id, channel.id),
  );
  let obj3 = channel(flag[23]);
  const canJoinThreadVoice = channel(flag[24]).useCanJoinThreadVoice(channel);
  let obj4 = channel(flag[24]);
  const items2 = [VoiceStateStore];
  const stateFromStores1 = channel(flag[23]).useStateFromStores(items2, () => VoiceStateStore.isInChannel(channel.id));
  let obj5 = channel(flag[23]);
  const items3 = [VoiceStateStore];
  const stateFromStores2 = channel(flag[23]).useStateFromStores(
    items3,
    () => Object.keys(VoiceStateStore.getVoiceStatesForChannel(channel.id)).length,
  );
  let fn = screenIndex(flag[25])(channel);
  let obj6 = channel(flag[23]);
  const conversationsHeaderButton = channel(flag[26]).useConversationsHeaderButton(channel);
  const obj7 = channel(flag[26]);
  const isGameInvitePostVoiceEnabled = channel(flag[27]).useIsGameInvitePostVoiceEnabled(channel);
  const obj8 = channel(flag[27]);
  const isGameInvitesPost = channel(flag[27]).useIsGameInvitesPost(channel);
  let tmp16 = closure_6(channel.type);
  if (tmp16) {
    tmp16 = "channel-secondary-view-chat" !== screenIndex;
  }
  closure_6 = tmp16;
  closure_129_0 = channel;
  const obj9 = channel(flag[27]);
  let id = null;
  if (tmp16) {
    id = channel.id;
  }
  const channelChatUnread = channel(flag[11]).useChannelChatUnread(id);
  ({ hasUnread, mentionCount } = channelChatUnread);
  let tmp19 = null;
  if (tmp16) {
    if (!hasUnread) {
      hasUnread = mentionCount > 0;
    }
    const obj10 = {
      IconComponent: tmp2(tmp3[12]).ChatIcon,
      iconSize: "md",
      onPress() {
        openChannelSecondaryViewChatDefault(channel.guild_id, channel.id);
      },
      accessibilityLabel: null,
      badge: null,
      badgePosition: "right",
      buttonText: null,
    };
    const intl = tmp2(tmp3[14]).intl;
    obj10.accessibilityLabel = intl.string(tmp2(tmp3[14]).t.kkKapG);
    obj10.badge = hasUnread;
    let StringResult;
    if (hasUnread) {
      if (mentionCount > 0) {
        const _String = String;
        StringResult = String(mentionCount);
      }
    }
    obj10.buttonText = StringResult;
    tmp19 = obj10;
  }
  const tmp22 = screenIndex(flag[28])(channel, tmp16);
  let tmp2Result = channel(flag[11]);
  hasChannelOverflowMenu = channel(flag[29]).useHasChannelOverflowMenu(channel, screenIndex);
  if (canJoinThreadVoice) {
    if (isGameInvitesPost) {
      if (isGameInvitePostVoiceEnabled) {
        let tmp27 = stateFromStores1;
        if (!stateFromStores1) {
          tmp27 = tmp12;
        }
        let obj11 = {
          IconComponent: tmp27 ? LfgVoiceActiveIcon : LfgVoiceInactiveIcon,
          buttonText: null,
          buttonTextColor: "text-feedback-positive",
          onPress: null,
          accessibilityLabel: null,
        };
        let StringResult1;
        if (tmp27) {
          if (stateFromStores2 > 0) {
            const _String2 = String;
            StringResult1 = String(stateFromStores2);
          }
        }
        obj11.buttonText = StringResult1;
        if (stateFromStores1) {
          fn = () => PrivateChannelCallUtils.openChannelCallModal(channel);
        }
        obj11.onPress = fn;
        const intl3 = tmp2(tmp3[14]).intl;
        const string2 = intl3.string;
        let t1 = tmp2(tmp3[14]).t;
        if (stateFromStores1) {
          t1 = t1["4ry6yi"];
          let string2Result = string2(t1);
        } else {
          string2Result = string2(t1.My50nf);
        }
        obj11.accessibilityLabel = string2Result;
        obj11 = items1.push(obj11);
      }
    } else {
      if (tmp24) {
        const obj12 = {
          IconComponent: stateFromStores1 ? EndCallIcon : JoinCallIcon,
          onPress: null,
          accessibilityLabel: null,
        };
        let fn2 = fn;
        if (!stateFromStores1) {
          fn2 = () => PrivateChannelCallUtils.openChannelCallModal(channel);
        }
        obj12.onPress = fn2;
        const intl2 = tmp2(tmp3[14]).intl;
        const string = intl2.string;
        const t = tmp2(tmp3[14]).t;
        if (stateFromStores1) {
          let stringResult = string(t["4ry6yi"]);
        } else {
          stringResult = string(t.My50nf);
        }
        obj12.accessibilityLabel = stringResult;
        items1.push(obj12);
      }
      tmp24 = channel.isVocalThread() && tmp12;
    }
  }
  const type = channel.type;
  if (constants.GUILD_DIRECTORY === type) {
    const obj13 = {
      source: tmp4(tmp3[31]),
      IconComponent: tmp2(tmp3[32]).MagnifyingGlassIcon,
      onPress() {
        GuildDirectorySearchModalActionCreatorsDefault.open({ channel });
      },
      accessibilityLabel: null,
    };
    const intl6 = tmp2(tmp3[14]).intl;
    obj13.accessibilityLabel = intl6.string(tmp2(tmp3[14]).t["5h0QOP"]);
    items1.push(obj13);
  } else {
    if (constants.GUILD_FORUM !== type) {
      if (constants.GUILD_MEDIA !== type) {
        if (!tmp16) {
          if (null != conversationsHeaderButton) {
            items1.push(conversationsHeaderButton);
          }
          const obj14 = {
            source: tmp4(tmp3[31]),
            IconComponent: tmp2(tmp3[32]).MagnifyingGlassIcon,
            onPress() {
              closure_9(channel.id, true, "initial");
              if (obj2.isIOS()) {
                const chatInputRef = ChatInputUtils.getChatInputRef(channel.id, screenIndex);
                if (chatInputRef != null) {
                  chatInputRef.blur();
                }
                const tmp2Result = ChatInputUtils;
              }
              obj2 = PlatformUtils;
              const guildId = channel.getGuildId();
              const isThreadResult = channel.isThread();
              const channelDetailsSearchContext = useSearchContext.getChannelDetailsSearchContext(
                channel.id,
                guildId,
                isThreadResult,
              );
              const tmp2Result4 = useSearchContext;
              TrackingDefault.trackSearchOpened({
                searchContext: channelDetailsSearchContext,
                searchLocation: constants.CHANNEL_HEADER,
              });
              const obj3 = { searchContext: channelDetailsSearchContext, searchLocation: constants.CHANNEL_HEADER };
              if (tmp2Result5.isSwipeToMemberListEnabledForChannel(channel.id)) {
                const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
                const obj4 = { source: "channel-header-search", channelId: channel.id, screenIndex };
                ComponentDispatch.dispatch(constants3.SHOW_CHANNEL_DETAILS, obj4);
              } else {
                const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
                if (null != rootNavigationRef) {
                  if (rootNavigationRef.isReady()) {
                    const obj5 = { channelId: channel.id, search: true, source: "channel-header-search" };
                    rootNavigationRef.navigate("sidebar", obj5);
                  }
                }
                const tmp2Result6 = RootNavigationRef;
              }
              tmp2Result5 = SwipeToMemberListUtils;
            },
            accessibilityLabel: null,
          };
          const intl4 = tmp2(tmp3[14]).intl;
          obj14.accessibilityLabel = intl4.string(tmp2(tmp3[14]).t["5h0QOP"]);
          items1.push(obj14);
        }
      }
    }
    if (canSearchForumPosts) {
      const obj15 = {
        source: tmp4(tmp3[31]),
        IconComponent: tmp2(tmp3[32]).MagnifyingGlassIcon,
        onPress() {
          const result = ForumActionCreatorsDefault.updateForumSearchQuery(channel.id, "");
        },
        accessibilityLabel: null,
      };
      const intl5 = tmp2(tmp3[14]).intl;
      obj15.accessibilityLabel = intl5.string(tmp2(tmp3[14]).t["5h0QOP"]);
      items1.push(obj15);
    }
  }
  if (null != tmp22) {
    items1.push(tmp22);
  }
  if (null != tmp19) {
    items1.push(tmp19);
  }
  if (tmp7) {
    tmp7 = 0 !== items1.length;
  }
  if (!tmp7) {
    let hasItem = conversationsHeaderButton.has(channel.type);
    let tmp41 = !hasItem;
    if (!hasItem) {
      tmp41 = stateFromStores;
    }
    if (tmp41) {
      const GUILD_THREADS_ONLY = constants2.GUILD_THREADS_ONLY;
      tmp41 = !GUILD_THREADS_ONLY.has(channel.type);
    }
    if (hasItem) {
      hasItem = !tmp5;
    }
    if (hasItem) {
      hasItem = !channel.isForumLikeChannel();
    }
    if (hasItem) {
      hasItem = tmp41;
    }
    tmp7 = !hasItem;
  }
  if (!tmp7) {
    const obj16 = {
      source: tmp4(tmp3[42]),
      IconComponent: tmp2(tmp3[43]).ThreadIcon,
      onPress() {
        return showThreadBrowserModalDefault(channel);
      },
      accessibilityLabel: null,
    };
    const intl7 = tmp2(tmp3[14]).intl;
    obj16.accessibilityLabel = intl7.string(tmp2(tmp3[14]).t.B2panI);
    items1.unshift(obj16);
  }
  const obj17 = { style: tmp.actionWrapper, children: null };
  const items4 = [
    items1.map((accessibilityLabel, index) => {
      closure_0 = accessibilityLabel;
      let tmp = index === items1.length - 1;
      if (tmp) {
        tmp = !hasChannelOverflowMenu;
      }
      if (tmp) {
        tmp = !closure_6;
      }
      if (accessibilityLabel === conversationsHeaderButton) {
        const obj2 = {
          isLast: tmp,
          children(arg0) {
            closure_0 = arg0;
            const obj = { noMargin: true };
            const merged = Object.assign(closure_0);
            obj.onPress = function onPress(arg0) {
              closure_0();
              const onPress = closure_0.onPress;
              if (onPress != null) {
                onPress(arg0);
              }
            };
            return closure_1_14(screenIndex(flag[46]), obj);
          },
        };
        let tmp11 = gesture(ConversationCoachmark.ConversationCoachmark, obj2, accessibilityLabel.accessibilityLabel);
      } else {
        let obj = { noMargin: tmp };
        let merged = Object.assign(accessibilityLabel);
        obj.key = accessibilityLabel.accessibilityLabel;
        tmp11 = createElement(IconActionButtonDefault, { noMargin: tmp });
      }
      return tmp11;
    }),
    ,
  ];
  if (hasChannelOverflowMenu) {
    const obj18 = { channel, noMargin: !tmp16 };
    hasChannelOverflowMenu = closure_14(tmp4(tmp3[29]), obj18);
  }
  items4[1] = hasChannelOverflowMenu;
  if (tmp16) {
    const obj19 = {
      noMargin: true,
      IconComponent: tmp2(tmp3[47]).XSmallIcon,
      iconSize: "md",
      onPress() {
        return closeAndExitAppChannelDefault(channel, { exit: true, navigation, isNavigationScreen: flag });
      },
      accessibilityLabel: null,
    };
    const intl8 = tmp2(tmp3[14]).intl;
    obj19.accessibilityLabel = intl8.string(tmp2(tmp3[14]).t.VkMnR2);
    tmp16 = closure_14(tmp4(tmp3[46]), obj19);
    const tmp4Result = tmp4(tmp3[46]);
  }
  items4[2] = tmp16;
  obj17.children = items4;
  return closure_15(navigation, obj17);
}
function WrappedChannelNavButtons(channelId) {
  channelId = channelId.channelId;
  ({ screenIndex, isNavigationScreen, showCreateThread } = channelId);
  items = [ChannelStore];
  const stateFromStores = channelId(504).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  channelId(6069);
  let tmp4 = null;
  if (null != stateFromStores) {
    tmp4 = null;
    if (!tmp3) {
      tmp4 = null;
      if (!showCreateThread) {
        const obj2 = { channel: stateFromStores, screenIndex, isNavigationScreen };
        tmp4 = closure_14(ChannelActionButtons, obj2);
      }
    }
  }
  return tmp4;
}
const View = fn(17).View;
const ChannelRecord = fn(5253);
({ THREADED_CHANNEL_TYPES: hasOwnProperty, isChannelChatInSidebar: closure_6 } = ChannelRecord);
let closure_9 = fn(9306).setIsChannelDetailsSearchActive;
const Constants = fn(1071);
({ ChannelTypes: closure_10, ChannelTypesSets: closure_11, ComponentActions: closure_12 } = Constants);
let closure_13 = fn(9307).SearchEntrypointAnalyticsLocations;
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15 } = jsxProd);
const createElement = fn(19).createElement;
const createStyles = fn(5398);
let closure_17 = createStyles.createStyles({
  actionWrapper: { flexShrink: 0, flexDirection: "row", alignItems: "center" },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/ChannelActions.tsx");

export default function ChannelActions(channelId) {
  channelId = channelId.channelId;
  const screenIndex = channelId.screenIndex;
  ({ containerStyle, isNavigationScreen, showCreateThread } = channelId);
  items = [ChannelStore];
  const stateFromStoresObject = channelId(504).useStateFromStoresObject(items, () => {
    const channel = ChannelStore.getChannel(channelId);
    let flag;
    if (channel != null) {
      flag = channel.isMultiUserDM();
    }
    if (flag == null) {
      flag = false;
    }
    const obj2 = { isMultiUserDM: flag, isDM: null };
    const channel1 = ChannelStore.getChannel(channelId);
    let flag2;
    if (channel1 != null) {
      flag2 = channel1.isDM();
    }
    if (flag2 == null) {
      flag2 = false;
    }
    obj2.isDM = flag2;
    return obj2;
  });
  ({ isMultiUserDM, isDM } = stateFromStoresObject);
  const obj = channelId(504);
  const tmp = channelId;
  const obj3 = { style: containerStyle, children: null };
  if (obj2.useHasForumSearchQuery(channelId)) {
    const obj4 = { channelId };
    let tmp4Result = closure_14(tmp(15199).ForumChannelCloseSearchButton, obj4);
  } else {
    if (!isDM) {
      if (!isMultiUserDM) {
        const obj5 = { channelId, screenIndex, isNavigationScreen, showCreateThread };
        tmp4Result = closure_14(WrappedChannelNavButtons, obj5);
      }
    }
    const obj6 = { channelId, screenIndex };
    tmp4Result = closure_14(PrivateChannelButtonsDefault, obj6);
  }
  obj3.children = tmp4Result;
  return closure_14(View, obj3);
}
