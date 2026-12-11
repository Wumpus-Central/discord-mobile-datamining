// discord_app/modules/scheduled_messages/native/ScheduledMessageCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import router_utils from "../../routing/router_utils.tsx";
import util from "../../../intl/index.native.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import ScheduledMessageUtils from "../ScheduledMessageUtils.tsx";
import ForLaterCardStatusHeader from "../../saved_messages/native/ForLaterCardStatusHeader.tsx";
import CalendarPlusIcon from "../../../design/components/Icon/native/redesign/generated/CalendarPlusIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";

require = fn;
function ScheduledMessageCardStatusHeader(scheduledMessage) {
  scheduledMessage = scheduledMessage.scheduledMessage;
  const messageForState = ScheduledMessageUtils.getMessageForState(scheduledMessage.state);
  ({ isError, stateMessage } = messageForState);
  const obj2 = {
    IconComponent: CalendarPlusIcon.CalendarPlusIcon,
    label: null,
    isCritical: null,
    lineClamp: 2,
    actions: null,
  };
  if (!isError) {
    const intl = util.intl;
    const obj3 = { timestamp: null };
    const _Date = Date;
    const date = new Date(scheduledMessage.sendAtTimestamp);
    obj3.timestamp = date.valueOf();
    stateMessage = intl.formatToPlainString(util.t.ZN3tIx, obj3);
  }
  obj2.label = stateMessage;
  obj2.isCritical = isError;
  obj2.actions = scheduledMessage.actions;
  return metroImportDefault(ForLaterCardStatusHeader.ForLaterCardStatusHeader, obj2);
}
const View = fn(17).View;
const Routes = fn(1071).Routes;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5242);
let obj = {
  card: { gap: 16, marginBottom: 16 },
  cardDivider: {
    marginHorizontal: -16,
    height: 1,
    alignSelf: "stretch",
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
  },
  attachmentCount: { flexDirection: "row", alignItems: "center", gap: 4 },
  pendingRemoval: { alignItems: "center", paddingVertical: 16 },
};
let closure_9 = createStyles.createStyles(obj);
let obj3 = {
  marginHorizontal: -16,
  height: 1,
  alignSelf: "stretch",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED,
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/scheduled_messages/native/ScheduledMessageCard.tsx");

export default noop.memo(function ScheduledMessageCard(scheduledMessage) {
  scheduledMessage = scheduledMessage.scheduledMessage;
  const isPendingRemoval = scheduledMessage.isPendingRemoval;
  let stateFromStores;
  let scheduledMessageCardMenuItems;
  const tmp = closure_9();
  items = [ChannelStore];
  stateFromStores = scheduledMessage(stateFromStores[7]).useStateFromStores(items, () =>
    ChannelStore.getChannel(scheduledMessage.createArgs.channelId),
  );
  const items1 = [stateFromStores];
  const callback = scheduledMessageCardMenuItems.useCallback(() => {
    if (null != stateFromStores) {
      router_utils.transitionTo(Routes.CHANNEL(stateFromStores.getGuildId(), stateFromStores.id));
      ModalActionCreatorsDefault.pop();
    }
  }, items1);
  const obj = scheduledMessage(stateFromStores[7]);
  scheduledMessageCardMenuItems = scheduledMessage(stateFromStores[10]).useScheduledMessageCardMenuItems(
    scheduledMessage,
  );
  if (null == stateFromStores) {
    return null;
  } else {
    if (isPendingRemoval) {
      let items2 = [];
    } else {
      items2 = scheduledMessageCardMenuItems.map((label) => ({ name: label.label, label: label.label }));
    }
    const obj3 = {
      variant: "primary",
      border: "subtle",
      shadow: "none",
      style: tmp.card,
      onPress: callback,
      accessibilityActions: items2,
      accessibilityHint: null,
      onAccessibilityAction: null,
      children: null,
    };
    let stringResult;
    if (!isPendingRemoval) {
      const intl = tmp2(tmp3[12]).intl;
      stringResult = intl.string(tmp2(tmp3[12]).t.X2x0MF);
    }
    obj3.accessibilityHint = stringResult;
    obj3.onAccessibilityAction = function onAccessibilityAction(arg0) {
      const nativeEvent = arg0;
      if (!isPendingRemoval) {
        const found = scheduledMessageCardMenuItems.find((label) => label.label === nativeEvent.nativeEvent.actionName);
        if (found != null) {
          found.action();
        }
      }
    };
    const obj4 = { scheduledMessage, actions: null };
    const obj5 = {
      menuItems: scheduledMessageCardMenuItems,
      isPendingRemoval,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    };
    obj4.actions = closure_7(isPendingRemoval(tmp3[10]), obj5);
    const items3 = [closure_7(ScheduledMessageCardStatusHeader, obj4), , ,];
    const obj6 = { channel: stateFromStores, actions: null };
    items3[1] = closure_7(tmp2(tmp3[13]).ForLaterCardHeader, obj6);
    const obj7 = { style: tmp.cardDivider };
    items3[2] = closure_7(View, obj7);
    if (isPendingRemoval) {
      const obj8 = {
        style: tmp.pendingRemoval,
        children: closure_7(tmp2(tmp3[14]).ActivityIndicator, { size: "small" }),
      };
      let tmp8Result = closure_7(View, obj8);
    } else {
      const obj9 = { message: scheduledMessage.record, lineClamp: 10, maxHeight: 400, footer: null };
      let tmp6Result;
      if (length > 0) {
        const obj10 = { style: tmp.attachmentCount, children: null };
        const obj11 = { size: "xxs", color: isPendingRemoval(tmp3[6]).colors.TEXT_MUTED };
        const items4 = [closure_7(tmp2(tmp3[16]).AttachmentIcon, obj11)];
        const obj12 = { variant: "body-sm/normal", color: "text-muted", children: null };
        const intl2 = tmp2(tmp3[12]).intl;
        const obj13 = { count: length };
        obj12.children = intl2.format(tmp2(tmp3[12]).t.ZJ1tPW, obj13);
        items4[1] = closure_7(tmp2(tmp3[17]).Text, obj12);
        obj10.children = items4;
        tmp6Result = closure_8(View, obj10);
      }
      obj9.footer = tmp6Result;
      tmp8Result = closure_7(tmp2(tmp3[15]).ForLaterMessageRow, obj9);
    }
    items3[3] = tmp8Result;
    obj3.children = items3;
    return closure_8(tmp2(tmp3[11]).Card, obj3);
  }
  let obj2 = scheduledMessage(stateFromStores[10]);
});
