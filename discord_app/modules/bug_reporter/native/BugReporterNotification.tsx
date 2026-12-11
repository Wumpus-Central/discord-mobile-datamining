// discord_app/modules/bug_reporter/native/BugReporterNotification.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import InAppNotificationUtils from "../../in_app_notifications/native/InAppNotificationUtils.tsx";
import InAppNotificationActionCreatorsDefault from "../../../actions/native/InAppNotificationActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import BugReportStore from "../BugReportStore.tsx";

require = fn;
const View = fn(17).View;
const UserSettingsSections = fn(1071).UserSettingsSections;
const jsx = fn(21).jsx;
const createStyles = fn(5242);
let obj2 = { preview: null, rightAccessoryContainer: null };
let size = { height: 64, width: 32, borderRadius: nativeDefault.radii.sm };
obj2.preview = size;
obj2.rightAccessoryContainer = { marginLeft: nativeDefault.space.PX_12 };
let closure_8 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/bug_reporter/native/BugReporterNotification.tsx");

export function BugReporterNotification(notification) {
  notification = notification.notification;
  const tmp = closure_8();
  let obj = { style: tmp.rightAccessoryContainer, children: null };
  const memo = noop.useMemo(() => {
    const obj = { type: "simple", text: null };
    const intl = notification(1113).intl;
    obj.text = intl.string(notification(1113).t["91bI1O"]);
    return obj;
  }, []);
  obj.children = jsx(FastImageDefault, { source: { uri: notification.imageUri }, style: tmp.preview });
  const obj3 = {
    header: memo,
    children: null,
    rightAccessory: null,
    onPress: null,
    onSettingsPress: null,
    notification: null,
  };
  let obj4 = { text: null };
  let intl = notification(1113).intl;
  obj4.text = intl.string(notification(1113).t["hCx3j/"]);
  obj3.children = jsx(notification(10940).SystemMessageText, { text: null });
  obj3.rightAccessory = <View style={tmp.rightAccessoryContainer}>{null}</View>;
  obj3.onPress = function onPress() {
    if (!BugReportStore.getField("isReportOpen")) {
      ({ type: obj3.type, inAppNotificationId: obj3.inAppNotificationId } = notification);
      InAppNotificationUtils.trackDismissed({
        type: null,
        dismissReason: "notification_clicked",
        inAppNotificationId: null,
      });
      const obj9 = { type: null, dismissReason: "notification_clicked", inAppNotificationId: null };
      ModalActionCreatorsDefault.popAll();
      InAppNotificationActionCreatorsDefault.clearNotification();
      BugReportStore.setState({ isReportOpen: true });
      ({ imageUri: obj7.screenshotUri, image: obj7.screenshot } = notification);
      ModalActionCreatorsDefault.pushLazy(asyncRequireImpl(10991, dependencyMap.paths), {
        screenshotUri: null,
        screenshot: null,
      });
      const obj10 = { screenshotUri: null, screenshot: null };
    }
  };
  obj3.onSettingsPress = function onSettingsPress() {
    notification(8268).openUserSettings({ screen: constants.OVERVIEW });
  };
  obj3.notification = notification;
  return jsx(notification(10978).NotificationPressable, {
    header: memo,
    children: null,
    rightAccessory: null,
    onPress: null,
    onSettingsPress: null,
    notification: null,
  });
}
