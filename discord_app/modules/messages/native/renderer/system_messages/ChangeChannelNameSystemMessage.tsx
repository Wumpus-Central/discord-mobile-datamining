// discord_app/modules/messages/native/renderer/system_messages/ChangeChannelNameSystemMessage.tsx
import util from "../../../../../intl/index.native.tsx";
import resolveMessageContentColorsDefault from "../resolveMessageContentColors.tsx";
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor.tsx";
import formatUsernameOnClickDefault from "formatUsernameOnClick.tsx";
import createCommonMessageDefault from "createCommonMessage.tsx";
import MessageAccessibilityActions from "../../MessageAccessibilityActions.tsx";
import ChannelStore from "../../../../../stores/ChannelStore.tsx";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/messages/native/renderer/system_messages/ChangeChannelNameSystemMessage.tsx",
);

export function createChangeChannelNameSystemMessage(message) {
  message = message.message;
  ({ theme, roleStyle } = message);
  const tmp3 = resolveMessageContentColorsDefault(theme);
  const messageAuthorWithProcessedColor = useAuthorWithProcessedColor.getMessageAuthorWithProcessedColor(message);
  const tmp6 = formatUsernameOnClickDefault({ message, author: messageAuthorWithProcessedColor, roleStyle });
  const channel = ChannelStore.getChannel(message.channel_id);
  let flag;
  if (channel != null) {
    const isGroupDM = channel.isGroupDM;
    if (isGroupDM != null) {
      flag = isGroupDM();
    }
  }
  if (flag == null) {
    flag = false;
  }
  let flag2;
  if (channel != null) {
    const isThread = channel.isThread;
    if (isThread != null) {
      flag2 = isThread();
    }
  }
  if (flag2 == null) {
    flag2 = false;
  }
  if ("" === message.content) {
    let rk0be9 = util.t.hToFyf;
  } else {
    rk0be9 = util.t.rk0be9;
  }
  const tmp8 = createCommonMessageDefault(message);
  const intl = util.intl;
  const formatToParts = intl.formatToParts;
  if (flag) {
    const obj2 = {
      username: messageAuthorWithProcessedColor.nick,
      usernameOnClick: tmp6,
      channelName: message.content,
      onEditGroup: null,
    };
    let linkColor;
    if (tmp3 != null) {
      linkColor = tmp3.linkColor;
    }
    const obj3 = { action: "bindOpenGdmCustomizeActionSheet", linkColor, messageChannelId: message.channel_id };
    obj2.onEditGroup = obj3;
    let formatToPartsResult = formatToParts(rk0be9, obj2);
  } else {
    const t = util.t;
    if (message.isForumPost) {
      let prop = t["qa0e/n"];
    } else {
      prop = flag2 ? t.yREUp4 : t.XCPMEG;
    }
    const obj4 = {
      username: messageAuthorWithProcessedColor.nick,
      usernameOnClick: tmp6,
      channelName: message.content,
    };
    formatToPartsResult = formatToParts(prop, obj4);
  }
  const merged = Object.assign(tmp8);
  let tmp13;
  if (flag) {
    let accessibilityActions = tmp8.accessibilityActions;
    if (accessibilityActions == null) {
      accessibilityActions = [];
    }
    const obj6 = { accessibilityActions: null };
    items = [];
    const obj7 = { label: null, name: null };
    const intl2 = util.intl;
    obj7.label = intl2.string(util.t["5Q9+/L"]);
    obj7.name = MessageAccessibilityActions.MessageAccessibilityAction.EDIT_GDM;
    items[HermesBuiltin.arraySpread(accessibilityActions, 0)] = obj7;
    obj6.accessibilityActions = items;
    tmp13 = obj6;
    const arraySpreadResult = HermesBuiltin.arraySpread(accessibilityActions, 0);
  }
  const merged1 = Object.assign(tmp13);
  return { content: formatToPartsResult };
}
