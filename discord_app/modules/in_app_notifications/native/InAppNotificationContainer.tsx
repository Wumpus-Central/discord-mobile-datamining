// discord_app/modules/in_app_notifications/native/InAppNotificationContainer.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import _mod1715 from "../../../../_runtime/metro/01715__.js";
import useMountEffectDefault from "../../../hooks/useMountEffect.tsx";
import timing_timing from "../../../design/animation/reanimated/timing/timing.tsx";
import InAppNotificationUtils from "InAppNotificationUtils.tsx";
import MessageNotificationDefault from "MessageNotification.tsx";
import MessageFailedToSendNotificationDefault from "MessageFailedToSendNotification.tsx";
import ForumThreadCreatedNotificationDefault from "ForumThreadCreatedNotification.tsx";
import BugReporterNotification from "../../bug_reporter/native/BugReporterNotification.tsx";
import AlertNotificationDefault from "AlertNotification.tsx";
import ReactionNotificationDefault from "ReactionNotification.tsx";
import ReminderNotificationDefault from "ReminderNotification.tsx";
import RestrictedHoursWarningNotificationDefault from "RestrictedHoursWarningNotification.tsx";
import MessageRequestNotificationDefault from "MessageRequestNotification.tsx";
import StageSpeakInviteNotificationDefault from "../../stage_channels/native/components/StageSpeakInviteNotification.tsx";
import ConjureTurnNotificationDefault from "../../conjure/chat/native/ConjureTurnNotification.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import NativeMenuStore from "../../native_menu/native/NativeMenuStore.tsx";

const require = globalThis.__r;

const _modDef1662 = tmp17(1662);
require = fn;
function NotificationWrapper(notification) {
  notification = notification.notification;
  const type = notification.type;
  if (application_id.MESSAGE === type) {
    const obj2 = { notification };
    return jsx(MessageNotificationDefault, { notification });
  } else if (application_id.MESSAGE_FAILED_TO_SEND === type) {
    const obj3 = { notification };
    return jsx(MessageFailedToSendNotificationDefault, { notification });
  } else if (application_id.FORUM_THREAD_CREATED === type) {
    const obj4 = { notification };
    return jsx(ForumThreadCreatedNotificationDefault, { notification });
  } else if (application_id.BUG_REPORTER === type) {
    const obj5 = { notification };
    return jsx(BugReporterNotification.BugReporterNotification, { notification });
  } else if (application_id.ALERT === type) {
    const obj6 = { notification };
    return jsx(AlertNotificationDefault, { notification });
  } else if (application_id.REACTION === type) {
    const obj7 = { notification };
    return jsx(ReactionNotificationDefault, { notification });
  } else if (application_id.MESSAGE_REMINDER === type) {
    const obj8 = { notification };
    return jsx(ReminderNotificationDefault, { notification });
  } else {
    if (application_id.RESTRICTED_HOURS_WARNING !== type) {
      if (application_id.RESTRICTED_SCHEDULE_UPDATED !== type) {
        if (application_id.MESSAGE_REQUEST === type) {
          const obj9 = { notification };
          return jsx(MessageRequestNotificationDefault, { notification });
        } else if (application_id.STAGE_SPEAK_INVITE === type) {
          const obj10 = { notification };
          return jsx(StageSpeakInviteNotificationDefault, { notification });
        } else if (application_id.CONJURE_TURN === type) {
          obj = { notification };
          return jsx(ConjureTurnNotificationDefault, { notification });
        } else {
          return null;
        }
      }
    }
    const obj11 = { notification };
    return jsx(RestrictedHoursWarningNotificationDefault, { notification });
  }
}
let StyleSheet = fn(17).StyleSheet;
const InAppNotificationConstants = fn(11595);
({
  DEFAULT_ANIMATION_TIMING: metroImportDefault,
  extrapolateConfig: closure_8,
  MIN_SWIPE_DISTANCE: closure_9,
  MIN_SWIPE_VELOCITY: closure_10,
  PAN_INPUT_RANGE: closure_11,
  NOTIFICATION_CONTAINER_MARGIN,
} = InAppNotificationConstants);
const Constants = fn(1071);
({ InAppNotificationTypes: closure_12, AnalyticEvents: map1 } = Constants);
const jsx = fn(21).jsx;
let obj = { duration: 200, easing: null };
const Easing = fn(1662).Easing;
obj.easing = Easing.in(fn(1662).Easing.ease);
const createStyles = fn(5398);
let closure_16 = createStyles.createStyles({
  safeAreaContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    backgroundColor: "transparent",
    marginTop: 8,
    top: 0,
    bottom: 0,
  },
  animatedContainer: { marginLeft: NOTIFICATION_CONTAINER_MARGIN, marginRight: NOTIFICATION_CONTAINER_MARGIN },
});
let closure_18 = {
  code: "(function InAppNotificationContainerTsx1(){let[scheduleOnRN,setInitialized]=this.__closure;return scheduleOnRN(setInitialized,true);})",
};
let closure_19 = {
  code: "(function InAppNotificationContainerTsx2(){let[startY,notificationGestureY,velocityY,scheduleOnRN,setPanning]=this.__closure;startY.set(notificationGestureY.get());velocityY.set(0);scheduleOnRN(setPanning,true);})",
};
let closure_20 = {
  code: "(function InAppNotificationContainerTsx3(event){let[startY,notificationGestureY,velocityY]=this.__closure;const rawY=startY.get()+event.translationY;const newY=Math.min(rawY,startY.get());notificationGestureY.set(newY);velocityY.set(event.velocityY);})",
};
let closure_21 = {
  code: "(function InAppNotificationContainerTsx4(finished){let[scheduleOnRN,handleDismissNotification]=this.__closure;if(finished){scheduleOnRN(handleDismissNotification,'swipe');}})",
};
let closure_22 = {
  code: "(function InAppNotificationContainerTsx5(event){let[velocityY,MIN_SWIPE_VELOCITY,MIN_SWIPE_DISTANCE,notificationGestureY,withTiming,workletPanInputRangeIndex2,workletPanInputRangeIndex0,DEFAULT_ANIMATION_TIMING,_worklet_14549346579562_init_data,scheduleOnRN,handleDismissNotification,setPanning,withSpring]=this.__closure;const shouldDismiss=Math.abs(velocityY.get())>=MIN_SWIPE_VELOCITY||Math.abs(event.translationY)>=MIN_SWIPE_DISTANCE;if(shouldDismiss&&event.translationY<=0){notificationGestureY.set(withTiming(event.translationY>0?workletPanInputRangeIndex2:workletPanInputRangeIndex0,DEFAULT_ANIMATION_TIMING,'animate-always',function InAppNotificationContainerTsx4Factory([_worklet_14549346579562_init_data,scheduleOnRN,handleDismissNotification]){const InAppNotificationContainerTsx4=function(finished){if(finished){scheduleOnRN(handleDismissNotification,'swipe');}};InAppNotificationContainerTsx4.__closure=[scheduleOnRN,handleDismissNotification];InAppNotificationContainerTsx4.__workletHash=14549346579562;InAppNotificationContainerTsx4.__initData=_worklet_14549346579562_init_data;return InAppNotificationContainerTsx4;}([_worklet_14549346579562_init_data,scheduleOnRN,handleDismissNotification])));}else{scheduleOnRN(setPanning,false);notificationGestureY.set(withSpring(0,{damping:10,mass:1,stiffness:100,velocity:velocityY.get()},'animate-always'));}})",
};
let closure_23 = {
  code: "(function InAppNotificationContainerTsx6(){let[scheduleOnRN,setPanning]=this.__closure;scheduleOnRN(setPanning,false);})",
};
let closure_24 = {
  code: "(function InAppNotificationContainerTsx7(){let[notificationGestureY,scale,initialized,interpolate,PAN_INPUT_RANGE,extrapolateConfig,usesFullScaleEntrance]=this.__closure;const gestureY=notificationGestureY.get();const scaleValue=scale.get();const scaleTransform=initialized?interpolate(gestureY,PAN_INPUT_RANGE,[0.3,1,0.3],extrapolateConfig):usesFullScaleEntrance?1:scaleValue;const opacityTransform=initialized?interpolate(gestureY,PAN_INPUT_RANGE,[0,1,0],extrapolateConfig):scaleValue;return{transform:[{translateY:gestureY},{scale:scaleTransform}],opacity:opacityTransform};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/in_app_notifications/native/InAppNotificationContainer.tsx");

export default function InAppNotificationContainer(notification) {
  notification = notification.notification;
  _require = notification;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  StyleSheet = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  dependencyMap2 = undefined;
  const tmp = closure_16();
  let isIOSResult = require("utils/PlatformUtils").isIOS();
  if (isIOSResult) {
    isIOSResult = tmp2(12215).shouldEnableYYTextReplacement({ location: "InAppNotificationContainer" });
    const tmp2Result = tmp2(12215);
  }
  items = [notification];
  const memo = noop.useMemo(() => InAppNotificationUtils.extractMetadataFromNotification(c0), items);
  const guildId = memo.guildId;
  importDefault = guildId;
  const channelId = memo.channelId;
  const messageId = memo.messageId;
  c3 = messageId;
  const channelType = memo.channelType;
  noop = channelType;
  obj = require("utils/PlatformUtils");
  const obj3 = noop;
  const sharedValue = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  StyleSheet = sharedValue;
  const tmp2Result7 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  c6 = sharedValue1;
  const tmp2Result8 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  const tmp2Result9 = require("../../../../_runtime/metro/01662__.js");
  const sharedValue3 = require("../../../../_runtime/metro/01662__.js").useSharedValue(0);
  c7 = sharedValue3;
  const tmp10 = c3(noop.useState(false), 2);
  const first = tmp10[0];
  c8 = first;
  c9 = tmp10[1];
  const tmp12 = c3(noop.useState(false), 2);
  const first1 = tmp12[0];
  c10 = first1;
  const tmp2Result10 = require("../../../../_runtime/metro/01662__.js");
  let items1 = [c6];
  const items2 = [notification, guildId, channelId, messageId];
  const stateFromStores = require("initialize").useStateFromStores(items1, () => velocityY.isOpen());
  const callback = noop.useCallback((dismissReason) => {
    if (null != dismissReason) {
      const obj2 = {
        type: _undefined.type,
        guildId: _undefined2,
        channelId: _undefined3,
        dismissReason,
        inAppNotificationId: _undefined.inAppNotificationId,
        messageId: _undefined4,
      };
      InAppNotificationUtils.trackDismissed(obj2);
    }
    const onDismiss = _undefined.onDismiss;
    if (onDismiss != null) {
      onDismiss();
    }
  }, items2);
  dependencyMap2 = callback;
  useMountEffectDefault(() => {
    obj = timing_timing;
    items = [closure_18, _mod1715.scheduleOnRN, c9];
    c0 = undefined;
    c1 = undefined;
    [tmp3, tmp4, tmp5] = items;
    class InAppNotificationContainerTsx1 {
      constructor() {
        return closure_0(closure_1, true);
      }
    }
    const items1 = [tmp4, tmp5];
    InAppNotificationContainerTsx1.__closure = items1;
    InAppNotificationContainerTsx1.__workletHash = 4111779721667;
    InAppNotificationContainerTsx1.__initData = tmp3;
    const result = _undefined5.set(obj.withTiming(1, obj, "respect-motion-settings", InAppNotificationContainerTsx1));
    return () => _undefined(c2[7]).cancelAnimation(_undefined5);
  });
  const items3 = [
    first,
    notification.type,
    guildId,
    channelId,
    notification.inAppNotificationId,
    messageId,
    channelType,
  ];
  const effect = noop.useEffect(() => {
    if (c8) {
      const obj2 = {
        type: _undefined.type,
        guild_id: _undefined2,
        channel_id: _undefined3,
        in_app_notification_id: _undefined.inAppNotificationId,
        message_id: _undefined4,
        channel_type,
      };
      AnalyticsUtilsDefault.track(constants.IN_APP_NOTIFICATION_SHOWN, obj2);
    }
  }, items3);
  const Gesture = tmp2(7190).Gesture;
  const tmp20 = dependencyMap2;
  const tmp2Result11 = require("initialize");
  const items4 = [
    closure_19,
    sharedValue2,
    sharedValue,
    sharedValue1,
    require("../../../../_runtime/metro/01715__.js").scheduleOnRN,
    tmp12[1],
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26] = items4;
  class InAppNotificationContainerTsx2 {
    constructor() {
      result = closure_0.set(closure_1.get());
      result1 = closure_2.set(0);
      tmp3 = closure_3(closure_4, true);
      return;
    }
  }
  const items5 = [tmp22, tmp23, tmp24, tmp25, tmp26];
  InAppNotificationContainerTsx2.__closure = items5;
  InAppNotificationContainerTsx2.__workletHash = 9958676486255;
  InAppNotificationContainerTsx2.__initData = tmp21;
  const PanResult = Gesture.Pan();
  const items6 = [closure_20, sharedValue2, sharedValue, sharedValue1];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp27, tmp28, tmp29, tmp30] = items6;
  class InAppNotificationContainerTsx3 {
    constructor(arg0) {
      sum = closure_0.get() + notification.translationY;
      result = closure_1.set(Math.min(sum, closure_0.get()));
      result1 = closure_2.set(notification.velocityY);
      return;
    }
  }
  const items7 = [tmp28, tmp29, tmp30];
  InAppNotificationContainerTsx3.__closure = items7;
  InAppNotificationContainerTsx3.__workletHash = 8301292753596;
  InAppNotificationContainerTsx3.__initData = tmp27;
  const onBeginResult = Gesture.Pan().onBegin(InAppNotificationContainerTsx2);
  const items8 = [
    closure_22,
    sharedValue1,
    c10,
    c9,
    sharedValue,
    require("timing/timing").withTiming,
    17,
    32,
    c7,
    closure_21,
    require("../../../../_runtime/metro/01715__.js").scheduleOnRN,
    callback,
    tmp12[1],
    require("spring/spring").withSpring,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  StyleSheet = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  dependencyMap2 = undefined;
  c12 = undefined;
  [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44] = items8;
  class InAppNotificationContainerTsx5 {
    constructor(arg0) {
      obj = closure_0;
      if (Math.abs(closure_0.get()) >= closure_1) {
        num = 0;
        if (notification.translationY <= 0) {
          tmp4 = notification.translationY > 0 ? closure_5 : closure_6;
          tmp5 = closure_7;
          tmp6 = closure_8;
          items = [, ,];
          items[0] = closure_8;
          tmp7 = closure_9;
          items[1] = closure_9;
          tmp8 = closure_10;
          items[2] = closure_10;
          tmp9 = items;
          [tmp10, tmp11, tmp12] = items;
          class InAppNotificationContainerTsx4 {
            constructor(arg0) {
              if (notification) {
                tmp = closure_0;
                tmp2 = closure_1;
                str = "swipe";
                tmp3 = closure_0(closure_1, "swipe");
              }
              return;
            }
          }
          items1 = [,];
          items1[0] = tmp11;
          items1[1] = tmp12;
          InAppNotificationContainerTsx4.__closure = items1;
          num2 = 14549346579562;
          InAppNotificationContainerTsx4.__workletHash = 14549346579562;
          InAppNotificationContainerTsx4.__initData = tmp10;
          str = "animate-always";
          tmp13 = tmp4;
          tmp14 = tmp5;
          tmp15 = InAppNotificationContainerTsx4;
          tmp3 = closure_3;
          result = closure_3.set(closure_4(tmp4, tmp5, "animate-always", InAppNotificationContainerTsx4));
        }
        return;
      } else {
        _Math = Math;
        tmp = closure_2;
      }
      obj1 = { damping: 10, mass: 1, stiffness: 100, velocity: obj.get() };
      result1 = closure_3.set(closure_12(0, obj1, "animate-always"));
      return;
    }
  }
  const items9 = [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44];
  InAppNotificationContainerTsx5.__closure = items9;
  InAppNotificationContainerTsx5.__workletHash = 2367609266943;
  InAppNotificationContainerTsx5.__initData = tmp31;
  const onUpdateResult = Gesture.Pan().onBegin(InAppNotificationContainerTsx2).onUpdate(InAppNotificationContainerTsx3);
  const items10 = [closure_23, require("../../../../_runtime/metro/01715__.js").scheduleOnRN, tmp12[1]];
  _require = undefined;
  importDefault = undefined;
  [tmp45, tmp46, tmp47] = items10;
  class InAppNotificationContainerTsx6 {
    constructor() {
      tmp = closure_0(closure_1, false);
      return;
    }
  }
  const items11 = [tmp46, tmp47];
  InAppNotificationContainerTsx6.__closure = items11;
  InAppNotificationContainerTsx6.__workletHash = 1825489770853;
  InAppNotificationContainerTsx6.__initData = tmp45;
  const onEndResult = Gesture.Pan()
    .onBegin(InAppNotificationContainerTsx2)
    .onUpdate(InAppNotificationContainerTsx3)
    .onEnd(InAppNotificationContainerTsx5);
  const onFinalizeResult = Gesture.Pan()
    .onBegin(InAppNotificationContainerTsx2)
    .onUpdate(InAppNotificationContainerTsx3)
    .onEnd(InAppNotificationContainerTsx5)
    .onFinalize(InAppNotificationContainerTsx6);
  const items12 = [
    closure_24,
    sharedValue,
    sharedValue3,
    first,
    require("../../../../_runtime/metro/01662__.js").interpolate,
    tmp20,
    c8,
    isIOSResult,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  c3 = undefined;
  noop = undefined;
  StyleSheet = undefined;
  c6 = undefined;
  [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56] = items12;
  class InAppNotificationContainerTsx7 {
    constructor() {
      value = closure_0.get();
      value1 = closure_1.get();
      items = [,];
      items[0] = { translateY: value };
      tmp3 = closure_2;
      if (closure_2) {
        tmp5 = closure_3;
        tmp6 = closure_4;
        tmp7 = closure_5;
        tmp8 = value;
        num = closure_3(value, closure_4, [0.3, 1, 0.3], closure_5);
      } else {
        tmp4 = closure_6;
        num = 1;
        if (!closure_6) {
          num = value1;
        }
      }
      obj = { transform: items, opacity: null };
      items[1] = { scale: num };
      if (tmp3) {
        tmp9 = closure_3;
        tmp10 = closure_4;
        tmp11 = closure_5;
        tmp12 = value;
        value1 = closure_3(value, closure_4, [0, 1, 0], closure_5);
      }
      obj.opacity = value1;
      return obj;
    }
  }
  const items13 = [tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56];
  InAppNotificationContainerTsx7.__closure = items13;
  InAppNotificationContainerTsx7.__workletHash = 9732012167849;
  InAppNotificationContainerTsx7.__initData = tmp49;
  const items14 = [callback, first, sharedValue, sharedValue1, first1];
  const animatedStyle = require("../../../../_runtime/metro/01662__.js").useAnimatedStyle(
    InAppNotificationContainerTsx7,
  );
  const memo1 = obj3.useMemo(
    () => ({ notificationGestureY, velocityY, initialized, handleDismissNotification, panning }),
    items14,
  );
  let obj2 = { style: StyleSheet.absoluteFill, pointerEvents: "box-none", children: null };
  const rect = {
    top: true,
    bottom: true,
    left: true,
    right: true,
    style: tmp.safeAreaContainer,
    pointerEvents: "box-none",
    importantForAccessibility: null,
    children: null,
  };
  let str;
  if (stateFromStores) {
    str = "no-hide-descendants";
  }
  rect.importantForAccessibility = str;
  const obj4 = { value: memo1, children: null };
  const obj5 = { gesture: onFinalizeResult, children: null };
  const obj6 = {
    style: null,
    pointerEvents: "box-none",
    children: <NotificationWrapper notification={notification} />,
  };
  const items15 = [tmp.animatedContainer, animatedStyle];
  obj6.style = items15;
  obj5.children = jsx(_modDef1662.View, {
    style: null,
    pointerEvents: "box-none",
    children: <NotificationWrapper notification={notification} />,
  });
  obj4.children = jsx(require("LegacyBaseButton").GestureDetector, { gesture: onFinalizeResult, children: null });
  rect.children = jsx(require("InAppNotificationContext").InAppNotificationContext.Provider, {
    value: memo1,
    children: null,
  });
  obj2.children = jsx(require("common/SafeAreaView").SafeAreaPaddingView, {
    top: true,
    bottom: true,
    left: true,
    right: true,
    style: tmp.safeAreaContainer,
    pointerEvents: "box-none",
    importantForAccessibility: null,
    children: null,
  });
  return jsx(require("native").OverlayView, {
    style: StyleSheet.absoluteFill,
    pointerEvents: "box-none",
    children: null,
  });
}
