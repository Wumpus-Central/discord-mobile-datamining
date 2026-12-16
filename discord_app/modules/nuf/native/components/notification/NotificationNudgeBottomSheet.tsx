// discord_app/modules/nuf/native/components/notification/NotificationNudgeBottomSheet.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../../utils/AnalyticsUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import NotificationPermissionUtil from "../../NotificationPermissionUtil.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const NotificationPermissionConstants = fn(13506);
({ EventActionType: hasOwnProperty, NotificationNudgeAnalyticsAction: closure_6 } = NotificationPermissionConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const ContentDismissActionType = fn(5159).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5310);
let obj2 = { illustration: { marginTop: nativeDefault.space.PX_24 }, buttons: { paddingTop: 0 } };
let closure_11 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/nuf/native/components/notification/NotificationNudgeBottomSheet.tsx",
);

export default function NotificationNudgeBottomSheet(actionLocation) {
  actionLocation = actionLocation.actionLocation;
  const surface = actionLocation.surface;
  const markAsDismissed = actionLocation.markAsDismissed;
  const onHide = actionLocation.onHide;
  ({ title, body } = actionLocation);
  const tmp = closure_11();
  items = [surface];
  const effect = onHide.useEffect(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.CONTEXTUAL_REMINDER_ACTION, {
      action: constants2.IMPRESSION,
      prompt_type: surface,
    });
  }, items);
  const items1 = [onHide];
  const callback = onHide.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet();
    if (onHide != null) {
      onHide();
    }
  }, items1);
  const items2 = [surface, actionLocation, callback, markAsDismissed];
  const items3 = [surface, callback, markAsDismissed];
  const callback1 = onHide.useCallback(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.CONTEXTUAL_REMINDER_ACTION, {
      action: constants2.ACCEPT,
      prompt_type: surface,
    });
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
    const obj2 = { action: constants2.ACCEPT, prompt_type: surface };
    const pushNotificationPermission = NotificationPermissionUtil.requestPushNotificationPermission(
      constants.ALLOW_TO_REQUEST,
      actionLocation,
      callback,
    );
  }, items2);
  const callback2 = onHide.useCallback(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.CONTEXTUAL_REMINDER_ACTION, {
      action: constants2.DISMISS,
      prompt_type: surface,
    });
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
    callback();
  }, items3);
  let obj = {
    illustration: closure_9(callback, {
      style: tmp.illustration,
      accessible: false,
      importantForAccessibility: "no-hide-descendants",
      children: closure_9(actionLocation(markAsDismissed[12]).BellSpotIllustration, { scale: 0.8, accessible: false }),
    }),
    title,
    description: body,
    actions: null,
  };
  const obj3 = { style: tmp.buttons, children: null };
  const obj4 = { text: null, onPress: null };
  const intl = actionLocation(markAsDismissed[15]).intl;
  obj4.text = intl.string(actionLocation(markAsDismissed[15]).t["+7MDbQ"]);
  obj4.onPress = callback1;
  const items4 = [closure_9(actionLocation(markAsDismissed[14]).Button, obj4)];
  const obj5 = { text: null, onPress: null, variant: "secondary" };
  const intl2 = actionLocation(markAsDismissed[15]).intl;
  obj5.text = intl2.string(actionLocation(markAsDismissed[15]).t.L5eIZ2);
  obj5.onPress = callback2;
  items4[1] = closure_9(actionLocation(markAsDismissed[14]).Button, obj5);
  obj3.children = items4;
  obj.actions = closure_10(actionLocation(markAsDismissed[13]).ButtonGroup, obj3);
  return closure_9(actionLocation(markAsDismissed[11]).PromoSheet, obj);
}
