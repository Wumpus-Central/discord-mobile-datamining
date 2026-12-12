// discord_app/modules/scheduled_messages/native/ScheduledMessageCardActionButtons.tsx
import _mod17 from "../../../../_runtime/metro/00017__.js";
import jsxProd from "../../../../_runtime/react/00021_jsxProd.js";
import util from "../../../intl/index.native.tsx";
import _modDef7914 from "../../../../_runtime/metro/07914__.js";
import IconButton from "../../../design/components/Button/native/IconButton.native.tsx";
import ScheduledMessagesUtils from "ScheduledMessagesUtils.native.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const View = _mod17.View;
const jsx = jsxProd.jsx;
const result = size.fileFinishedImporting("modules/scheduled_messages/native/ScheduledMessageCardActionButtons.tsx");

export default function ScheduledMessageCardActionButtons(isPendingRemoval) {
  isPendingRemoval = isPendingRemoval.isPendingRemoval;
  let obj = {};
  let merged = Object.assign(Object.assign(isPendingRemoval, Object.assign({ menuItems: 0, isPendingRemoval: 0 })));
  obj.children = jsx(isPendingRemoval(10052).ContextMenu, {
    items: isPendingRemoval.menuItems,
    keyboardShouldPersistTaps: "handled",
    triggerOnTap: true,
    children(ref) {
      const merged = Object.assign(ref, Object.assign({ ref: 0 }));
      const obj = { ref: ref.ref };
      const merged1 = Object.assign(merged);
      obj.variant = "secondary";
      const intl = util.intl;
      obj.accessibilityLabel = intl.string(util.t.sHmiIC);
      obj.size = "sm";
      obj.disabled = isPendingRemoval;
      obj.icon = _modDef7914;
      return jsx(IconButton.IconButton, { ref: ref.ref });
    },
  });
  return <View />;
}
export function useScheduledMessageCardMenuItems(scheduledMessage) {
  _require = scheduledMessage;
  const obj = { label: null, IconComponent: null, action: null };
  const intl = require("util").intl;
  obj.label = intl.string(require("util").t.JLba51);
  obj.IconComponent = require("SendMessageIcon").SendMessageIcon;
  obj.action = function action() {
    return ScheduledMessagesUtils.sendScheduledMessageNow(scheduledMessage.scheduledMessageId);
  };
  items = [obj, , ,];
  const obj2 = { label: null, IconComponent: null, action: null };
  const intl2 = require("util").intl;
  obj2.label = intl2.string(require("util").t.ZXE1s4);
  obj2.IconComponent = require("PencilIcon").PencilIcon;
  obj2.action = function action() {
    return ScheduledMessagesUtils.openScheduledMessageEditContentModal(closure_0);
  };
  items[1] = obj2;
  const obj3 = { label: null, IconComponent: null, action: null };
  const intl3 = require("util").intl;
  obj3.label = intl3.string(require("util").t.SBcdAN);
  obj3.IconComponent = require("ClockIcon").ClockIcon;
  obj3.action = function action() {
    return ScheduledMessagesUtils.openRescheduleMessageActionSheet(
      scheduledMessage.scheduledMessageId,
      scheduledMessage.sendAtTimestamp,
      scheduledMessage.createArgs.channelId,
    );
  };
  items[2] = obj3;
  const obj4 = { label: null, IconComponent: null, action: null, variant: "destructive" };
  const intl4 = require("util").intl;
  obj4.label = intl4.string(require("util").t.O3sL8F);
  obj4.IconComponent = require("CircleXIcon").CircleXIcon;
  obj4.action = function action() {
    return ScheduledMessagesUtils.cancelScheduledMessage(scheduledMessage.scheduledMessageId);
  };
  items[3] = obj4;
  return items;
}
