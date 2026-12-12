// discord_app/modules/notification_center/native/ForYouItems.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _mod674 from "../../../../_runtime/metro/00674__.js";
import GlobalUtils from "../../../utils/GlobalUtils.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import Link from "../../../../_runtime/01507_Link.js";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import CustomMarkupAll from "../../markup/CustomMarkup.native.tsx";
import parseURLDefault from "../../../utils/native/parseURL.tsx";
import handleSupportedURLDefault from "../../links/native/handleSupportedURL.tsx";
import NotificationCenterItemsTypes from "../NotificationCenterItemsTypes.tsx";
import ApplicationIconAndNameDefault from "../../user_profile/native/ApplicationIconAndName.tsx";
import NotificationCenterStoreActions from "../NotificationCenterStoreActions.tsx";
import ForYouMentionPlaceholder from "ForYouMentionPlaceholder.tsx";
import ForYouReadSectionHeader from "ForYouReadSectionHeader.tsx";
import ForYouRecentActivitySectionHeader from "ForYouRecentActivitySectionHeader.tsx";
import ForYouHoistedItemsHeader from "ForYouHoistedItemsHeader.tsx";
import ForYouSuggestedFriendsSectionHeaderDefault from "ForYouSuggestedFriendsSectionHeader.tsx";
import ForYouSuggestedFriendRowDefault from "ForYouSuggestedFriendRow.tsx";
import ForYouShowAllRow from "ForYouShowAllRow.tsx";
import ForYouUnreadClearedState from "ForYouUnreadClearedState.tsx";
import ForYouLoadMore from "ForYouLoadMore.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../a11y/AccessibilityStore.tsx";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import NotificationCenterStore from "../NotificationCenterStore.tsx";

require = fn;
function ForYouFooter(loading) {
  let tmp = null;
  if (loading.loading) {
    tmp = nativeID2(ForYouMentionPlaceholder.ForYouMentionPlaceholder, {});
  }
  return tmp;
}
function Callout(arg0) {
  ({ item, acked, compactMode } = arg0);
  const tmp = closure_30();
  const obj2 = { style: tmp.calloutContainer, pointerEvents: "none", children: null };
  const parser = CustomMarkupAll.getParser(closure_27());
  items = [nativeID2(metroImportDefault, { style: tmp.messagePreviewBarV2 })];
  const obj4 = {
    style: acked ? tmp.calloutTextAcked : tmp.calloutTextNotAcked,
    variant: "heading-sm/medium",
    lineClamp: null,
    children: null,
  };
  let num = 10;
  if (compactMode) {
    num = 3;
  }
  obj4.lineClamp = num;
  obj4.children = parser(item.callout);
  items[1] = nativeID2(Text_Text.Text, obj4);
  obj2.children = items;
  return experimental_accessibilityOrder(metroImportDefault, obj2);
}
function ForYouMessagePreviewV2(item) {
  item = item.item;
  const acked = item.acked;
  let guild_id;
  let message_channel_id;
  ({ compactMode, roleStyle } = item);
  let messagePreviewIconV2 = closure_30();
  let SMALL = dependencyMap;
  const notifCenterV2MessagePreviewParser = message_channel_id(5795).getNotifCenterV2MessagePreviewParser(
    closure_28(),
    closure_29,
    roleStyle,
  );
  const intl = item(1113).intl;
  const stringResult = intl.string(item(1113).t.BOi07B);
  const obj = message_channel_id(5795);
  let message = item.message;
  let num;
  if (message != null) {
    num = message.flags;
  }
  if (num == null) {
    num = 0;
  }
  let message2 = item.message;
  let type;
  const obj2 = item(1407);
  if (message2 != null) {
    type = message2.type;
  }
  const message3 = item.message;
  let attachments;
  if (message3 != null) {
    attachments = message3.attachments;
  }
  if (attachments == null) {
    attachments = [];
  }
  const message4 = item.message;
  let stickers;
  if (message4 != null) {
    stickers = message4.stickers;
  }
  if (stickers == null) {
    stickers = [];
  }
  const message5 = item.message;
  let embeds1;
  if (message5 != null) {
    embeds1 = message5.embeds;
  }
  if (embeds1 == null) {
    embeds1 = [];
  }
  const message6 = item.message;
  if (message6 != null) {
    const interaction = message6.interaction;
  }
  if (type === constants3.POLL_RESULT) {
    const message8 = item.message;
    let first;
    if (message8 != null) {
      const embeds = message8.embeds;
      if (embeds != null) {
        first = embeds[0];
      }
    }
    const tmp15 = guild_id(8608)(first);
    let result = stringResult;
    if (null != tmp15) {
      result = tmp2(8454).formatPollResultNotificationCenterText(tmp15);
      const tmp2Result = tmp2(8454);
    }
  } else if (stickers.length > 0) {
    const intl6 = tmp2(1113).intl;
    result = intl6.string(tmp2(1113).t["7K5Lma"]);
    let ATTACHMENT = constants4.STICKER;
  } else if (tmp7) {
    const intl5 = tmp2(1113).intl;
    result = intl5.string(tmp2(1113).t["2v7kfl"]);
  } else if (hasFlagResult) {
    const intl4 = tmp2(1113).intl;
    result = intl4.string(tmp2(1113).t["6bhHrc"]);
    ATTACHMENT = constants4.VOICE_MESSAGE;
  } else {
    const message7 = item.message;
    let num2;
    if (message7 != null) {
      num2 = message7.flags;
    }
    if (num2 == null) {
      num2 = 0;
    }
    if (tmp2Result6.hasFlag(num2, constants2.IS_COMPONENTS_V2)) {
      const intl3 = tmp2(1113).intl;
      result = intl3.string(tmp2(1113).t.Xxm5i3);
    } else {
      result = stringResult;
      if (tmp8) {
        const intl2 = tmp2(1113).intl;
        result = intl2.string(tmp2(1113).t.JAKsM8);
        ATTACHMENT = constants4.ATTACHMENT;
      }
      tmp8 = attachments.length > 0 || embeds1.length > 0;
    }
    tmp2Result6 = tmp2(1407);
  }
  const message9 = item.message;
  let content;
  if (message9 != null) {
    content = message9.content;
  }
  let tmp17 = null != content;
  if (tmp17) {
    tmp17 = "" !== content;
  }
  if (tmp17) {
    result = content;
  }
  guild_id = item.guild_id;
  message_channel_id = item.message_channel_id;
  hasFlagResult = item(1407).hasFlag(num, constants2.IS_VOICE_MESSAGE);
  items = [GuildStore];
  const stateFromStores = item(504).useStateFromStores(items, () => GuildStore.getGuild(guild_id));
  const tmp2Result7 = item(504);
  const items1 = [ChannelStore];
  const stateFromStores1 = item(504).useStateFromStores(items1, () => ChannelStore.getChannel(message_channel_id));
  const tmp2Result8 = item(504);
  const items2 = [UserStore];
  const stateFromStoresArray = item(504).useStateFromStoresArray(items2, () => {
    const message = item.message;
    let id;
    if (message != null) {
      id = message.author.id;
    }
    items = [UserStore.getUser(id)];
    const message2 = item.message;
    let mapped;
    if (message2 != null) {
      const mentions = message2.mentions;
      if (mentions != null) {
        mapped = mentions.map((item) => user.getUser(item));
      }
    }
    if (mapped == null) {
      mapped = [];
    }
    HermesBuiltin.arraySpread(mapped, 1);
    return items;
  });
  const obj3 = { style: messagePreviewIconV2.messagePreviewContainerV2, pointerEvents: "none", children: null };
  let tmp23 = closure_21;
  const items3 = [closure_21(closure_7, { style: messagePreviewIconV2.messagePreviewBarV2 })];
  const items4 = [
    acked ? messagePreviewIconV2.messagePreviewTextV2Acked : messagePreviewIconV2.messagePreviewTextV2NotAcked,
  ];
  let prop;
  if (!tmp17) {
    prop = messagePreviewIconV2.messagePreviewSystemTextV2;
  }
  const obj5 = { style: items4, variant: "heading-sm/medium", lineClamp: null, children: null };
  items4[1] = prop;
  let num3 = 10;
  if (compactMode) {
    num3 = 3;
  }
  obj5.lineClamp = num3;
  const obj4 = { style: messagePreviewIconV2.messagePreviewBarV2 };
  const tmp2Result9 = item(504);
  const obj6 = {
    content: result,
    guildId: guild_id,
    channelId: message_channel_id,
    messageId: item.message_id,
    authorId: null,
  };
  const message10 = item.message;
  let id;
  if (message10 != null) {
    id = message10.author.id;
  }
  obj6.authorId = id;
  let str2 = "text-default";
  if (acked) {
    str2 = "text-muted";
  }
  const items5 = [item(8592).renderMessageContentMarkup(notifCenterV2MessagePreviewParser, obj6, { textColor: str2 })];
  if (null == ATTACHMENT) {
    items5[1] = tmp26;
    obj5.children = items5;
    items3[1] = closure_22(tmp2(5762).Text, obj5);
    obj3.children = items3;
    return closure_22(closure_7, obj3);
  } else {
    let obj7 = { style: messagePreviewIconV2.messagePreviewIconV2Container, children: null };
    if (constants4.ATTACHMENT === ATTACHMENT) {
      let tmp30 = guild_id(11526);
      const obj8 = { children: null };
      const obj9 = { source: tmp30, size: null, style: null };
      SMALL = tmp2(1188).IconSizes.SMALL;
      obj9.size = SMALL;
      messagePreviewIconV2 = messagePreviewIconV2.messagePreviewIconV2;
      obj9.style = messagePreviewIconV2;
      obj7.children = tmp23(tmp28, obj9);
      tmp23 = tmp23(closure_7, obj7);
      obj7 = ["\u2060", tmp23];
      obj8.children = obj7;
      closure_22(closure_23, obj8);
    } else if (constants4.STICKER !== ATTACHMENT) {
      tmp30 = null;
      if (constants4.VOICE_MESSAGE === ATTACHMENT) {
        tmp30 = guild_id(8249);
      }
    }
    tmp30 = guild_id(11254);
  }
  const tmp2Result10 = item(8592);
}
function ApplicationName(applicationId) {
  applicationId = applicationId.applicationId;
  items = [ApplicationStore];
  const stateFromStores = applicationId(504).useStateFromStores(items, () =>
    ApplicationStore.getApplication(applicationId),
  );
  if (null == stateFromStores) {
    let tmp5 = closure_21(closure_7, {});
  } else {
    const obj2 = { application: stateFromStores, textVariant: applicationId.textVariant, iconSize: 16 };
    tmp5 = closure_21(ApplicationIconAndNameDefault, obj2, stateFromStores.id);
  }
  return tmp5;
}
function ScrollToTopRef(scrollRef) {
  scrollRef = scrollRef.scrollRef;
  const obj = {
    scrollToTop() {
      const current = scrollRef.current;
      let scrollToTopResult;
      if (current != null) {
        scrollToTopResult = current.scrollToTop();
      }
      return scrollToTopResult;
    },
  };
  const ref = noop.useRef({
    scrollToTop() {
      const current = scrollRef.current;
      let scrollToTopResult;
      if (current != null) {
        scrollToTopResult = current.scrollToTop();
      }
      return scrollToTopResult;
    },
  });
  const scrollToTop = Link.useScrollToTop(ref);
  return null;
}
function extractKey(id) {
  return id.id;
}
get_ActivityIndicator = fn(17);
({ View: metroImportDefault, RefreshControl: closure_8, StyleSheet } = get_ActivityIndicator);
const Constants = fn(1071);
({
  AnalyticEvents: closure_15,
  MessageFlags: closure_16,
  AnalyticsLocations: closure_17,
  MessageTypes: closure_18,
  EMPTY_STRING_SNOWFLAKE_ID: closure_19,
} = Constants);
const NotificationTypes = fn(5913).NotificationTypes;
const jsxProd = fn(21);
({ jsx: closure_21, jsxs: closure_22, Fragment: closure_23 } = jsxProd);
const viewabilityConfig = { waitForInteraction: false, viewAreaCoveragePercentThreshold: 100, minimumViewTime: 1000 };
let createStyles = fn(5244);
let obj = { strong: null };
let obj3 = {};
const merged = Object.assign(fn(5762).TextStyleSheet["body-md/medium"]);
obj3.color = nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY;
obj.strong = obj3;
let closure_25 = createStyles.createStyles(obj);
createStyles = fn(5244);
let obj4 = { strong: null };
let obj6 = {};
const merged1 = Object.assign(fn(5762).TextStyleSheet["body-md/medium"]);
obj6.color = nativeDefault.colors.TEXT_MUTED;
obj4.strong = obj6;
let closure_26 = createStyles.createStyles(obj4);
createStyles = fn(5244);
let obj7 = {
  mention: { color: nativeDefault.colors.MENTION_FOREGROUND, backgroundColor: nativeDefault.colors.MENTION_BACKGROUND },
};
let closure_27 = createStyles.createStyles(obj7);
createStyles = fn(5244);
let obj10 = { mention: null };
let obj9 = { color: nativeDefault.colors.MENTION_FOREGROUND, backgroundColor: nativeDefault.colors.MENTION_BACKGROUND };
obj10.mention = { color: nativeDefault.colors.MENTION_FOREGROUND, backgroundColor: "transparent" };
let closure_28 = createStyles.createStyles(obj10);
let closure_29 = { channelMentionText: "heading-sm/medium" };
createStyles = fn(5244);
let obj13 = {
  container: { flex: 1 },
  row: null,
  rowCompact: null,
  rowActive: null,
  col: null,
  unreadIndicatorV2: null,
  unreadIndicatorCompactV2: null,
  rowTextV2: null,
  rowBody: null,
  rowBodyV2: null,
  rowBodyAcked: null,
  rowTime: null,
  rowTimeV2: null,
  itemV2: null,
  calloutContainer: null,
  calloutTextAcked: null,
  calloutTextNotAcked: null,
  messagePreviewContainerV2: null,
  messagePreviewBarV2: null,
  messagePreviewIconV2Container: null,
  messagePreviewIconV2: null,
  messagePreviewTextV2Acked: null,
  messagePreviewTextV2NotAcked: null,
  messagePreviewSystemTextV2: null,
  refreshSpinner: null,
  forYouDivider: null,
  friendRequestNoteContainer: null,
};
let obj12 = { color: nativeDefault.colors.MENTION_FOREGROUND, backgroundColor: "transparent" };
obj13.row = {
  marginHorizontal: 4,
  paddingHorizontal: 12,
  paddingVertical: 8,
  marginBottom: 4,
  borderRadius: nativeDefault.radii.lg,
  flexDirection: "row",
  justifyContent: "space-between",
};
obj13.rowCompact = { paddingVertical: 6 };
let obj15 = {
  marginHorizontal: 4,
  paddingHorizontal: 12,
  paddingVertical: 8,
  marginBottom: 4,
  borderRadius: nativeDefault.radii.lg,
  flexDirection: "row",
  justifyContent: "space-between",
};
obj13.rowActive = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj13.col = { flexDirection: "column", flex: 1 };
let size = {
  top: 28,
  backgroundColor: nativeDefault.colors.BACKGROUND_BRAND,
  height: 8,
  width: 8,
  borderRadius: nativeDefault.radii.xs,
  position: "absolute",
  left: 4,
};
obj13.unreadIndicatorV2 = size;
obj13.unreadIndicatorCompactV2 = { top: 18 };
obj13.rowTextV2 = { flexDirection: "row", justifyContent: "space-between" };
obj13.rowBody = { lineHeight: 20 };
obj13.rowBodyV2 = { marginRight: 30 };
let obj16 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj13.rowBodyAcked = { color: nativeDefault.colors.TEXT_MUTED };
obj13.rowTime = { lineHeight: 20 };
obj13.rowTimeV2 = { marginLeft: -24 };
obj13.itemV2 = { alignItems: "flex-start", marginRight: 4, marginLeft: 8 };
obj13.calloutContainer = { marginTop: 4, flexDirection: "row", marginRight: 16 };
let obj17 = { color: nativeDefault.colors.TEXT_MUTED };
obj13.calloutTextAcked = { color: nativeDefault.colors.TEXT_MUTED };
let obj18 = { color: nativeDefault.colors.TEXT_MUTED };
obj13.calloutTextNotAcked = { color: nativeDefault.colors.TEXT_DEFAULT };
obj13.messagePreviewContainerV2 = { marginTop: 4, flexDirection: "row", marginRight: 16 };
const obj19 = { color: nativeDefault.colors.TEXT_DEFAULT };
obj13.messagePreviewBarV2 = {
  marginRight: 8,
  borderLeftColor: nativeDefault.colors.BORDER_SUBTLE,
  borderLeftWidth: 3,
  borderRadius: 2,
  height: "auto",
};
obj13.messagePreviewIconV2Container = { paddingTop: 4 };
const obj20 = {
  marginRight: 8,
  borderLeftColor: nativeDefault.colors.BORDER_SUBTLE,
  borderLeftWidth: 3,
  borderRadius: 2,
  height: "auto",
};
obj13.messagePreviewIconV2 = { marginLeft: 4, tintColor: nativeDefault.colors.TEXT_SUBTLE };
const obj21 = { marginLeft: 4, tintColor: nativeDefault.colors.TEXT_SUBTLE };
obj13.messagePreviewTextV2Acked = { color: nativeDefault.colors.TEXT_MUTED };
const obj22 = { color: nativeDefault.colors.TEXT_MUTED };
obj13.messagePreviewTextV2NotAcked = { color: nativeDefault.colors.TEXT_DEFAULT };
obj13.messagePreviewSystemTextV2 = { fontStyle: "italic", fontWeight: "normal" };
const obj23 = { color: nativeDefault.colors.TEXT_DEFAULT };
obj13.refreshSpinner = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
const obj24 = { color: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
obj13.forYouDivider = {
  borderTopWidth: StyleSheet.hairlineWidth,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  marginTop: nativeDefault.space.PX_12,
  marginBottom: nativeDefault.space.PX_8,
};
const obj25 = {
  borderTopWidth: StyleSheet.hairlineWidth,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  marginTop: nativeDefault.space.PX_12,
  marginBottom: nativeDefault.space.PX_8,
};
obj13.friendRequestNoteContainer = { marginTop: 4, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_30 = createStyles.createStyles(obj13);
const constants4 = { STICKER: "sticker", VOICE_MESSAGE: "voice_message", ATTACHMENT: "attachment" };
let items = [{ name: "activate" }];
let closure_37 = noop.memo(function ForYouRowWrapped(item) {
  item = item.item;
  const rowIndex = item.rowIndex;
  ({ isSoftAcked, onSoftAckItem } = item);
  ({ forceHoistItem, isForceHoisted, compactMode } = item);
  let notificationCenterItemAcked;
  let navigation;
  let callback;
  let str2;
  ({ ackedBeforeId, roleStyle } = item);
  let tmp = closure_30();
  notificationCenterItemAcked = item(notificationCenterItemAcked[29]).useNotificationCenterItemAcked(
    item,
    ackedBeforeId,
  );
  if (!isSoftAcked) {
    isSoftAcked = notificationCenterItemAcked;
  }
  let obj = item(notificationCenterItemAcked[29]);
  navigation = item(notificationCenterItemAcked[30]).useNavigation();
  items = [item];
  callback = str2.useCallback(() => {
    if (null != item.deeplink) {
      const obj = {
        payload: parseURLDefault(tmp.deeplink).payload,
        safe: true,
        navigationReplace: false,
        userProfileNavigationReplace: false,
      };
      handleSupportedURLDefault(obj);
    }
  }, items);
  const items1 = [notificationCenterItemAcked, item, callback, rowIndex, onSoftAckItem, navigation];
  const callback1 = str2.useCallback(() => {
    if (!notificationCenterItemAcked) {
      onSoftAckItem(item);
    }
    if (item.type === NotificationCenterItemsTypes.NotificationCenterLocalItems.FRIEND_REQUESTS_GROUPED) {
      if (navigation != null) {
        navigation.navigate("friends", { screen: "requests" });
      }
    }
    callback();
    const obj2 = AnalyticsUtilsDefault;
    obj2.track(constants.NOTIFICATION_CENTER_ACTION, {
      action_type: NotificationCenterItemsTypes.NotificationCenterActionTypes.CLICKED,
      notification_center_id: item.id,
      item_type: item.type,
      acked: notificationCenterItemAcked,
      item_index: rowIndex,
      deeplink: item.deeplink,
    });
    const obj3 = {
      action_type: NotificationCenterItemsTypes.NotificationCenterActionTypes.CLICKED,
      notification_center_id: item.id,
      item_type: item.type,
      acked: notificationCenterItemAcked,
      item_index: rowIndex,
      deeplink: item.deeplink,
    };
  }, items1);
  const items2 = [item];
  const callback2 = str2.useCallback(() => {
    items = [];
    if (item.type === item(notificationCenterItemAcked[33]).NotificationCenterItems.TRENDING_CONTENT) {
      let obj = { label: null, icon: null, IconComponent: null, onPress: null };
      let intl = tmp2(notificationCenterItemAcked[18]).intl;
      obj.label = intl.string(tmp2(notificationCenterItemAcked[18]).t["gSMz/x"]);
      obj.icon = rowIndex(notificationCenterItemAcked[35]);
      obj.IconComponent = tmp2(notificationCenterItemAcked[36]).LightbulbIcon;
      obj.onPress = function onPress() {
        try {
          let str = closure_0.deeplink;
          if (str == null) {
            str = "";
          }
          const match = str.match(/channels\/(\d*)\/(\d*)\/(\d*)\?summaryId=(\d*)/);
          if (null == match) {
            const _Error = Error;
            const _HermesInternal = HermesInternal;
            const error = new Error("Invalid deeplink: " + closure_0.deeplink);
            throw error;
          } else {
            const tmp20 = callback(tmp5, 5);
            [r10046, tmp21] = tmp20;
            const obj3 = item(notificationCenterItemAcked[37]);
            const obj2 = { id: tmp20[3], channel_id: tmp20[2] };
            const obj4 = { summary_id: tmp20[4] };
            const result = obj3.openGuildHighlightNotificationForPush(
              tmp21,
              obj2,
              constants2.TRENDING_CONTENT_PUSH,
              constants.NOTIFICATION_CENTER,
              obj4,
            );
          }
        } catch (err) {
          const obj5 = { text: null };
          const intl = item(notificationCenterItemAcked[18]).intl;
          obj5.text = intl.string(item(notificationCenterItemAcked[18]).t.HO9Lf2);
          rowIndex(notificationCenterItemAcked[38]).open("USER_SURVEY_ERROR", obj5);
          const obj = rowIndex(notificationCenterItemAcked[38]);
        }
      };
      items.push(obj);
      let tmp6 = rowIndex;
    } else {
      let obj2 = { label: null, icon: null, IconComponent: null, onPress: null };
      let intl2 = tmp2(notificationCenterItemAcked[18]).intl;
      obj2.label = intl2.string(tmp2(notificationCenterItemAcked[18]).t["08rqg5"]);
      obj2.icon = rowIndex(notificationCenterItemAcked[35]);
      obj2.IconComponent = tmp2(notificationCenterItemAcked[36]).LightbulbIcon;
      obj2.onPress = function onPress() {
        try {
          const tmp5 = item(notificationCenterItemAcked[40])(
            notificationCenterItemAcked[39],
            notificationCenterItemAcked.paths,
          );
          const obj2 = { notificationType: closure_0.type, location: constants.NOTIFICATION_CENTER };
          rowIndex(notificationCenterItemAcked[41]).openLazy(tmp5, "NotificationSurvey", obj2);
          const obj = rowIndex(notificationCenterItemAcked[41]);
        } catch (err) {
          const obj4 = { text: null };
          const intl = item(notificationCenterItemAcked[18]).intl;
          obj4.text = intl.string(item(notificationCenterItemAcked[18]).t.HO9Lf2);
          rowIndex(notificationCenterItemAcked[38]).open("USER_SURVEY_ERROR", obj4);
          const obj3 = rowIndex(notificationCenterItemAcked[38]);
        }
      };
      items.push(obj2);
      tmp6 = rowIndex;
    }
    if (null == tmp.local_id) {
      let obj3 = { label: null, icon: null, IconComponent: null, onPress: null };
      const intl3 = tmp2(notificationCenterItemAcked[18]).intl;
      obj3.label = intl3.string(tmp2(notificationCenterItemAcked[18]).t.D8z9ju);
      obj3.icon = tmp6(notificationCenterItemAcked[42]);
      obj3.IconComponent = tmp2(notificationCenterItemAcked[43]).TrashIcon;
      item = navigation(function* () {
        yield tmp3(18886).deleteNotificationCenterItem(tmp3);
        if (1 === tmp7) {
          c3 = 0;
          const obj7 = { text: null };
          const intl2 = tmp3(1113).intl;
          obj7.text = intl2.string(tmp3(1113).t.WDxhvB);
          rowIndex(5953).open("REMOVE_NOTIFICATION_ERROR", obj7);
          c4 = 3;
          rowIndex(5953);
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 !== 2) {
          const AccessibilityAnnouncer = tmp3(5253).AccessibilityAnnouncer;
          const intl = tmp3(1113).intl;
          AccessibilityAnnouncer.announce(intl.string(tmp3(1113).t["4ZT33b"]));
          c3 = 0;
        }
        return value;
      });
      obj3.onPress = function onPress() {
        const self = this;
        const apply = closure_0.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      };
      items.unshift(obj3);
    }
    let result = item(notificationCenterItemAcked[46]).showSimpleActionSheet({
      key: "ForYouItemLongPress",
      options: items,
      hasIcons: true,
    });
    tmp = item;
    const tmp2Result = item(notificationCenterItemAcked[46]);
  }, items2);
  let tmp2Result = item(notificationCenterItemAcked[30]);
  [tmp10, tmp11] = callback(str2.useState(undefined), 2);
  const tmp9 = callback(str2.useState(undefined), 2);
  const itemActionButtonPropsV2 = item(notificationCenterItemAcked[47]).useItemActionButtonPropsV2(
    item,
    callback,
    navigation,
    forceHoistItem,
    isForceHoisted,
    onSoftAckItem,
    tmp11,
    compactMode,
    isSoftAcked,
  );
  const actionsNode = itemActionButtonPropsV2.actionsNode;
  ({ actionButtons, accessibilityActions, onAccessibilityAction } = itemActionButtonPropsV2);
  const tmp2Result6 = item(notificationCenterItemAcked[47]);
  const parserWithoutLinks = onSoftAckItem(notificationCenterItemAcked[16]).getParserWithoutLinks(closure_26());
  let obj4 = onSoftAckItem(notificationCenterItemAcked[16]);
  const parserWithoutLinks1 = onSoftAckItem(notificationCenterItemAcked[16]).getParserWithoutLinks(closure_25());
  let tmp15 = item.type === tmp2(tmp3[33]).NotificationCenterItems.FRIEND_REQUEST_ACCEPTED;
  if (!tmp15) {
    tmp15 = item.type === tmp2(tmp3[33]).NotificationCenterItems.GAME_FRIEND_REQUEST_ACCEPTED;
  }
  if (!tmp15) {
    tmp15 = item.type === tmp2(tmp3[33]).NotificationCenterItems.REFERRAL_PROGRAM_ENTRYPOINT_REMINDER;
  }
  if (notificationCenterItemAcked) {
    notificationCenterItemAcked = !tmp15;
  }
  let tmp18Result = null;
  if (!notificationCenterItemAcked) {
    let obj2 = {
      "aria-hidden": !tmp16,
      accessibilityLabel: "",
      item,
      rowIndex,
      onSoftAckItem,
      actionButtons,
      actionsNode,
      compactMode,
    };
    tmp18Result = closure_21(tmp2(tmp3[47]).ForYouItemActionButtons, obj2);
  }
  str2 = "body-md/semibold";
  if (isSoftAcked) {
    str2 = "body-md/medium";
  }
  if (tmp10 == null) {
    let obj3 = {
      item,
      renderApplication(applicationId) {
        return nativeID2(ApplicationName, { applicationId, textVariant: str2 });
      },
    };
    tmp10 = rowIndex(tmp3[48])(obj3);
  }
  let obj5 = onSoftAckItem(notificationCenterItemAcked[16]);
  let tmp20 = rowIndex;
  const extractTimestampResult = rowIndex(notificationCenterItemAcked[49]).extractTimestamp(item.id);
  let isAndroidResult = !tmp16;
  if (null != actionsNode) {
    isAndroidResult = tmp2(tmp3[51]).isAndroid();
    const tmp2Result7 = tmp2(tmp3[51]);
  }
  const obj6 = {
    accessible: isAndroidResult,
    importantForAccessibility: null,
    accessibilityRole: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    style: null,
    onPress: null,
    onAccessibilityTap: null,
    onLongPress: null,
    underlayColor: null,
    children: null,
  };
  let str3 = "auto";
  if (null != actionsNode) {
    str3 = "no";
  }
  obj6.importantForAccessibility = str3;
  obj6.accessibilityRole = "button";
  obj6.accessibilityActions = accessibilityActions;
  obj6.onAccessibilityAction = onAccessibilityAction;
  const items3 = [tmp.row, compactMode && tmp.rowCompact];
  obj6.style = items3;
  obj6.onPress = callback1;
  obj6.onAccessibilityTap = callback1;
  obj6.onLongPress = callback2;
  obj6.underlayColor = tmp.rowActive.backgroundColor;
  let tmp25Result = null;
  if (item.enableBadge) {
    tmp25Result = null;
    if (!isSoftAcked) {
      const items4 = [tmp.unreadIndicatorV2];
      let unreadIndicatorCompactV2 = compactMode;
      if (unreadIndicatorCompactV2) {
        unreadIndicatorCompactV2 = tmp.unreadIndicatorCompactV2;
      }
      let obj7 = { style: null };
      items4[1] = unreadIndicatorCompactV2;
      obj7.style = items4;
      tmp25Result = closure_21(closure_7, obj7);
    }
  }
  const items5 = [tmp25Result, ,];
  const obj8 = rowIndex(notificationCenterItemAcked[49]);
  items5[1] = closure_21(closure_7, {
    style: tmp.itemV2,
    "aria-hidden": null != actionsNode,
    children: closure_21(item(notificationCenterItemAcked[52]).ForYouItemImage, { item, compactMode }),
  });
  const obj10 = { style: { flex: 1, flexDirection: "row" }, children: null };
  const obj11 = { style: tmp.col, children: null };
  const obj12 = {
    style: tmp.rowTextV2,
    accessible: null != actionsNode,
    accessibilityRole: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    onAccessibilityTap: null,
    children: null,
  };
  let str5;
  if (null != actionsNode) {
    str5 = "button";
  }
  obj12.accessibilityRole = str5;
  let tmp29;
  if (null != actionsNode) {
    if (tmp2Result8.isAndroid()) {
      tmp29 = items;
    }
    tmp2Result8 = tmp2(tmp3[51]);
  }
  obj12.accessibilityActions = tmp29;
  let tmp30;
  if (null != actionsNode) {
    tmp30 = callback1;
  }
  obj12.onAccessibilityAction = tmp30;
  let tmp31;
  if (null != actionsNode) {
    tmp31 = callback1;
  }
  obj12.onAccessibilityTap = tmp31;
  const obj13 = { variant: str2, style: null, color: "text-default", children: null };
  const items6 = [, ,];
  ({ rowBody: arr7[0], rowBodyV2: arr7[1] } = tmp);
  let rowBodyAcked = isSoftAcked;
  if (rowBodyAcked) {
    rowBodyAcked = tmp.rowBodyAcked;
  }
  items6[2] = rowBodyAcked;
  obj13.style = items6;
  if (typeof tmp10 !== "string") {
    obj13.children = tmp10;
    const items7 = [closure_21(tmp2(tmp3[14]).Text, obj13)];
    const items8 = [, ,];
    ({ rowTime: arr9[0], rowTimeV2: arr9[1] } = tmp);
    let rowBodyAcked2 = isSoftAcked;
    if (rowBodyAcked2) {
      rowBodyAcked2 = tmp.rowBodyAcked;
    }
    const obj14 = {
      variant: "body-xs/medium",
      style: null,
      color: "text-default",
      accessibilityLabel: null,
      children: null,
    };
    items8[2] = rowBodyAcked2;
    obj14.style = items8;
    obj14.accessibilityLabel = tmp2(tmp3[53]).getRelativeTimestamp(extractTimestampResult, false);
    const tmp2Result9 = tmp2(tmp3[53]);
    obj14.children = tmp2(tmp3[53]).getRelativeTimestamp(extractTimestampResult);
    items7[1] = closure_21(tmp2(tmp3[14]).Text, obj14);
    obj12.children = items7;
    const items9 = [closure_22(closure_7, obj12), , , ,];
    let tmp27Result = item.type === tmp2(tmp3[33]).NotificationCenterLocalItems.INCOMING_FRIEND_REQUESTS;
    if (tmp27Result) {
      const obj15 = {
        styles: tmp.friendRequestNoteContainer,
        backgroundColor: tmp.friendRequestNoteContainer.backgroundColor,
        userId: null,
        analyticsLocation: "Notifications Tab",
      };
      const other_user = item.other_user;
      let id;
      if (other_user != null) {
        id = other_user.id;
      }
      if (id == null) {
        id = closure_19;
      }
      obj15.userId = id;
      tmp27Result = closure_21(tmp20(tmp3[54]), obj15);
      const tmp20Result = tmp20(tmp3[54]);
    }
    items9[1] = tmp27Result;
    const message = item.message;
    let content;
    if (message != null) {
      content = message.content;
    }
    let tmp27Result3 = null;
    if (null != content) {
      const obj16 = { item, acked: isSoftAcked, compactMode, roleStyle };
      tmp27Result3 = closure_21(ForYouMessagePreviewV2, obj16);
    }
    items9[2] = tmp27Result3;
    let tmp27Result4 = null;
    if (null != item.callout) {
      const obj17 = { item, acked: isSoftAcked, compactMode };
      tmp27Result4 = closure_21(Callout, obj17);
    }
    items9[3] = tmp27Result4;
    const obj18 = { children: tmp18Result };
    items9[4] = closure_21(closure_7, obj18);
    obj11.children = items9;
    obj10.children = closure_22(closure_7, obj11);
    items5[2] = closure_21(closure_7, obj10);
    obj6.children = items5;
    return closure_22(tmp2(tmp3[50]).PressableHighlight, obj6);
  } else {
    isSoftAcked ? parserWithoutLinks(tmp10) : parserWithoutLinks1(tmp10);
  }
  const obj9 = {
    style: tmp.itemV2,
    "aria-hidden": null != actionsNode,
    children: closure_21(item(notificationCenterItemAcked[52]).ForYouItemImage, { item, compactMode }),
  };
});
const obj26 = { marginTop: 4, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size = fn(2);
let result = size.fileFinishedImporting("modules/notification_center/native/ForYouItems.tsx");

export const ForYouItems = noop.memo(function ForYouItemsWrapped(loadMore) {
  loadMore = loadMore.loadMore;
  ({ nestedInLaunchPad, shouldScrollToTop } = loadMore);
  const isSoftAcked = loadMore.isSoftAcked;
  const onSoftAckItem = loadMore.onSoftAckItem;
  const forceHoistItem = loadMore.forceHoistItem;
  const isForceHoisted = loadMore.isForceHoisted;
  const suggestedFriendAdded = loadMore.suggestedFriendAdded;
  const onAddSuggestionAnimationFinish = loadMore.onAddSuggestionAnimationFinish;
  let flag = loadMore.panelVariant;
  ({ items, onScroll, loadingMore } = loadMore);
  if (flag === undefined) {
    flag = false;
  }
  let onPressLoad;
  let chatDockHeight;
  const tmp = closure_30();
  closure_9 = tmp;
  const NotificationCenterAckedBeforeId = loadMore(onSoftAckItem[56]).NotificationCenterAckedBeforeId;
  const setting = NotificationCenterAckedBeforeId.useSetting();
  const items1 = [closure_9];
  const stateFromStores = loadMore(onSoftAckItem[25]).useStateFromStores(items1, () => closure_9.roleStyle);
  let obj = loadMore(onSoftAckItem[25]);
  const items2 = [onPressLoad];
  const stateFromStores1 = loadMore(onSoftAckItem[25]).useStateFromStores(items2, () => callback.isRefreshing());
  const ChannelListLayoutSetting = loadMore(onSoftAckItem[56]).ChannelListLayoutSetting;
  const setting1 = ChannelListLayoutSetting.useSetting();
  const tmp8 = setting1 === loadMore(onSoftAckItem[57]).ChannelListLayoutTypes.COMPACT;
  const compactMode = tmp8;
  const items3 = [loadMore];
  onPressLoad = suggestedFriendAdded.useCallback(() => {
    loadMore(true);
  }, items3);
  const items4 = [
    tmp.forYouDivider,
    suggestedFriendAdded,
    onAddSuggestionAnimationFinish,
    stateFromStores,
    setting,
    isSoftAcked,
    onSoftAckItem,
    forceHoistItem,
    isForceHoisted,
    tmp8,
    onPressLoad,
    flag,
  ];
  const callback1 = suggestedFriendAdded.useCallback((item) => {
    item = item.item;
    switch (item.kind) {
      case "read-section-header":
        return nativeID2(ForYouReadSectionHeader.ForYouReadSectionHeader, {});
      case "recent-activity-section-header":
        return nativeID2(ForYouRecentActivitySectionHeader.ForYouRecentActivitySectionHeader, {});
      case "hoisted-items-header":
        return nativeID2(ForYouHoistedItemsHeader.ForYouHoistedItemsHeader, {});
      case "suggested-friends-header":
        const obj2 = { showDivider: item.showDivider };
        return nativeID2(ForYouSuggestedFriendsSectionHeaderDefault, obj2);
      case "suggested-friends-row":
        const obj3 = {
          suggestedFriend: item.suggestedFriend,
          onAddSuggestion: suggestedFriendAdded,
          onAddSuggestionAnimationFinish,
          panelVariant: flag,
        };
        return nativeID2(ForYouSuggestedFriendRowDefault, obj3);
      case "suggested-friends-show-all-row":
        const obj4 = { suggestedFriends: item.suggestedFriends, panelVariant: flag };
        return nativeID2(ForYouShowAllRow.ForYouSuggestedFriendShowAllRow, obj4);
      case "for-you-divider":
        const obj5 = { style: closure_9.forYouDivider };
        return nativeID2(metroImportDefault, obj5);
      case "notification-center-item":
        const obj6 = { children: null };
        const obj7 = {
          item,
          ackedBeforeId: setting,
          isSoftAcked: isSoftAcked(item.id),
          onSoftAckItem,
          forceHoistItem,
          isForceHoisted,
          rowIndex: tmp,
          compactMode,
          roleStyle: stateFromStores,
        };
        const _HermesInternal = HermesInternal;
        obj6.children = nativeID2(closure_37, obj7, "" + item.id + "-" + stateFromStores);
        return nativeID2(_mod674.ErrorBoundary, obj6);
      case "mentions-placeholder":
        return nativeID2(ForYouMentionPlaceholder.ForYouMentionPlaceholder, {});
      case "unread-cleared-placeholder":
        return nativeID2(ForYouUnreadClearedState.ForYouUnreadClearedState, {});
      case "load-more":
        const obj = { onPressLoad };
        return nativeID2(ForYouLoadMore.ForYouLoadMore, obj);
      default:
        GlobalUtils.assertNever(item);
    }
  }, items4);
  const ref1 = suggestedFriendAdded.useRef(null);
  const items5 = [shouldScrollToTop];
  const effect = suggestedFriendAdded.useEffect(() => {
    if (shouldScrollToTop) {
      const current = ref1.current;
      if (current != null) {
        current.scrollToOffset({ animated: false, offset: 0 });
      }
    }
  }, items5);
  const items6 = [stateFromStores1];
  const callback2 = suggestedFriendAdded.useCallback(() => {
    if (!stateFromStores1) {
      NotificationCenterStoreActions.refreshNotifications();
    }
  }, items6);
  const tmp14 = shouldScrollToTop(onSoftAckItem[69])();
  const height = tmp14.height;
  let num = 0;
  ({ ref, onLayout } = tmp14);
  if (undefined !== height) {
    num = height;
  }
  let obj2 = loadMore(onSoftAckItem[25]);
  let obj3 = suggestedFriendAdded;
  chatDockHeight = loadMore(onSoftAckItem[70]).useChatDockHeight();
  const items7 = [chatDockHeight];
  let obj4 = { style: tmp.container, ref, onLayout, children: null };
  let tmp19 = !nestedInLaunchPad;
  const memo = obj3.useMemo(() => ({ paddingBottom: chatDockHeight }), items7);
  if (!nestedInLaunchPad) {
    let obj5 = { scrollRef: ref1 };
    tmp19 = closure_21(ScrollToTopRef, obj5);
  }
  const items8 = [tmp19];
  let obj6 = {
    ref: ref1,
    data: items,
    ListEmptyComponent: closure_21(loadMore(onSoftAckItem[72]).ForYouEmptyState, { height: num }),
    onScroll,
    refreshControl: closure_21(flag, {
      onRefresh: callback2,
      refreshing: stateFromStores1,
      tintColor: tmp.refreshSpinner.color,
    }),
    keyExtractor: extractKey,
    renderItem: callback1,
    extraData: setting,
    onEndReached: loadMore,
    onEndReachedThreshold: 0.8,
    ListFooterComponent: closure_21(ForYouFooter, { loading: loadingMore }),
    viewabilityConfig,
    contentContainerStyle: memo,
  };
  items8[1] = closure_21(loadMore(onSoftAckItem[71]).FlashList, obj6);
  obj4.children = items8;
  return closure_22(onAddSuggestionAnimationFinish, obj4);
});
