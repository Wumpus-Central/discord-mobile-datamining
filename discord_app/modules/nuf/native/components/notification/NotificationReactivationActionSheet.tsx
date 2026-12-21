// discord_app/modules/nuf/native/components/notification/NotificationReactivationActionSheet.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import AnalyticsUtilsDefault from "../../../../../utils/AnalyticsUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../../../action_sheet/native/ActionSheetActionCreators.tsx";
import FastImageDefault from "../../../../../components_native/common/FastImage.tsx";
import NotificationPermissionUtil from "../../NotificationPermissionUtil.tsx";
import _modDef20683 from "../../../../../../_runtime/metro/20683__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
const EventActionType = fn(13714).EventActionType;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5299);
let obj2 = { image: { marginTop: nativeDefault.space.PX_24, height: 120 }, buttons: { paddingTop: 0 } };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/nuf/native/components/notification/NotificationReactivationActionSheet.tsx",
);

export default function NotificationReactivationActionSheet(location) {
  const _location = location.location;
  const tmp = closure_8();
  items = [_location];
  const items1 = [_location];
  const callback = noop.useCallback(() => {
    const pushNotificationPermission = NotificationPermissionUtil.requestPushNotificationPermission(
      EventActionType.ALLOW_TO_REQUEST,
      _location,
      () => {
        closure_1_1(closure_1_2[8]).hideActionSheet();
      },
    );
  }, items);
  const callback1 = noop.useCallback(() => {
    AnalyticsUtilsDefault.track(AnalyticEvents.NOTIFICATION_PERMISSION_PREPROMPT_ACKED, {
      action_type: EventActionType.SKIP_STEP,
      action_location: _location,
      permission_granted: "backgroundColor",
    });
    const obj2 = {
      action_type: EventActionType.SKIP_STEP,
      action_location: _location,
      permission_granted: "backgroundColor",
    };
    ActionSheetActionCreatorsDefault.hideActionSheet();
  }, items1);
  let obj = { illustration: null, title: null, description: null, actions: null };
  let obj2 = {
    style: tmp.image,
    source: _modDef20683,
    resizeMode: "contain",
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
  };
  obj.illustration = closure_6(FastImageDefault, obj2);
  const intl = _location(1114).intl;
  obj.title = intl.string(_location(1114).t.a4bgO0);
  const intl2 = _location(1114).intl;
  obj.description = intl2.string(_location(1114).t["rW5gw/"]);
  const obj3 = { style: tmp.buttons, children: null };
  const obj4 = { text: null, onPress: null };
  const intl3 = _location(1114).intl;
  obj4.text = intl3.string(_location(1114).t.a4bgO0);
  obj4.onPress = callback;
  const items2 = [closure_6(_location(5841).Button, obj4)];
  const obj5 = { text: null, onPress: null, variant: "secondary" };
  const intl4 = _location(1114).intl;
  obj5.text = intl4.string(_location(1114).t["/L3kom"]);
  obj5.onPress = callback1;
  items2[1] = closure_6(_location(5841).Button, obj5);
  obj3.children = items2;
  obj.actions = closure_7(_location(6159).ButtonGroup, obj3);
  return closure_6(_location(10889).PromoSheet, obj);
}
