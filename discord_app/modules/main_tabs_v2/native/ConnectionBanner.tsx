// === Module 18715: ConnectionBanner ===

// Module 18715 (ConnectionBanner)
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import util from "util" /* 1113 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import _modDef1659 from "module_1659" /* 1659 */;
import _mod1712 from "module_1712" /* 1712 */;
import useToken from "useToken" /* 5750 */;
import Text_Text from "Text/Text" /* 5759 */;
import spring_spring from "spring/spring" /* 5770 */;
import LinearGradientDefault from "LinearGradient" /* 5786 */;
import _modDef6919 from "module_6919" /* 6919 */;
import ConnectionUnknownIcon from "ConnectionUnknownIcon" /* 18716 */;
import ConnectionFineIcon from "ConnectionFineIcon" /* 18718 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15614 */;

require = fn;
function ConnectionBannerIcon(state) {
  state = state.state;
  const tmp = closure_21();
  useToken;
  if (constants.WAITING_FOR_NETWORK === state) {
    const obj2 = { style: tmp.leadingSlot, children: null };
    const obj3 = { size: "small", color: tmp6, style: tmp.spinner };
    obj2.children = application_id(hasOwnProperty, obj3);
    return application_id(timestampProducer, obj2);
  } else {
    if (constants.NO_CONNECTION !== state) {
      if (constants.WAITING_TO_RETRY !== state) {
        if (constants.BACK_ONLINE === state) {
          const obj = { style: tmp.leadingSlot, children: null };
          const obj4 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
          obj.children = application_id(ConnectionFineIcon.ConnectionFineIcon, obj4);
          return application_id(timestampProducer, obj);
        }
      }
    }
    const obj5 = { style: tmp.leadingSlot, children: null };
    const obj6 = { size: "xs", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
    obj5.children = application_id(ConnectionUnknownIcon.ConnectionUnknownIcon, obj6);
    return application_id(timestampProducer, obj5);
  }
}
function ConnectionBannerLabel(arg0) {
  ({ state, countdownTo } = arg0);
  const tmp = _slicedToArray(noop.useState(() => Date.now()), 2);
  closure_1 = tmp[1];
  items = [countdownTo];
  const effect = noop.useEffect(() => {
    if (null != interval) {
      const _setInterval = setInterval;
      interval = setInterval(() => closure_1_1(Date.now()), 1000);
      return () => clearInterval(closure_0);
    }
  }, items);
  let str = "text-muted";
  if (state === constants.BACK_ONLINE) {
    str = "text-feedback-positive";
  }
  const obj = { variant: "body-sm/medium", color: str, maxFontSizeMultiplier: 1.5, children: null };
  let num = 1;
  if (null != countdownTo) {
    const _Math = Math;
    const _Math2 = Math;
    num = Math.max(1, Math.ceil((countdownTo - tmp[0]) / 1000));
  }
  if (constants.WAITING_FOR_NETWORK === state) {
    const intl3 = util.intl;
    let stringResult = intl3.string(util.t.XKk1gp);
  } else if (constants.WAITING_TO_RETRY === state) {
    const intl2 = util.intl;
    const obj2 = { seconds: num };
    stringResult = intl2.formatToPlainString(util.t["1TVkQp"], obj2);
  } else if (constants.NO_CONNECTION === state) {
    const intl = util.intl;
    stringResult = intl.string(util.t.zPerw8);
  } else if (constants.BACK_ONLINE === state) {
    const intl4 = util.intl;
    stringResult = intl4.string(util.t.j8lYE2);
  }
  obj.children = stringResult;
  return application_id(Text_Text.Text, obj);
}
function ConnectionBannerContent(state) {
  state = state.state;
  const tmp = closure_21();
  items = [ConnectivityIndicatorStateStore];
  let stateFromStores = null;
  if (state === constants.WAITING_TO_RETRY) {
    stateFromStores = obj.useStateFromStores(items, () => nextRetryAt.getNextRetryAt());
  }
  const obj2 = { style: tmp.content, children: null };
  const items1 = [application_id(ConnectionBannerIcon, { state }), application_id(ConnectionBannerLabel, { state, countdownTo: stateFromStores }, stateFromStores)];
  obj2.children = items1;
  return closure_1_13(timestampProducer, obj2);
}
function BackOnlineGlow(opacity) {
  let token;
  const tmp = closure_21();
  token = token(5750).useToken(nativeDefault.colors.ICON_FEEDBACK_POSITIVE);
  items = [token];
  const memo = noop.useMemo(() => {
    const obj = _modDef671(token);
    items = [obj.alpha(0).css(), , , ];
    const alphaResult = obj.alpha(0);
    items[1] = obj.alpha(0.1).css();
    const alphaResult1 = obj.alpha(0.1);
    items[2] = obj.alpha(0.28).css();
    const alphaResult2 = obj.alpha(0.28);
    items[3] = obj.alpha(0.55).css();
    return items;
  }, items);
  const obj2 = { style: null, pointerEvents: "none", children: null };
  const items1 = [tmp.glow, { opacity: opacity.progress }];
  obj2.style = items1;
  const obj3 = { style: tmp.glow, maskElement: null, children: null };
  let obj = token(5750);
  obj3.maskElement = closure_12(LinearGradientDefault, { style: tmp.glowMaskGradient, colors, locations, start, end });
  obj3.children = closure_12(LinearGradientDefault, { style: tmp.glowMaskGradient, colors: memo, locations: locations2, start: start2, end: end2 });
  obj2.children = closure_12(_modDef6919, obj3);
  return closure_12(_modDef1659.View, obj2);
}
function ConnectionBannerInner() {
  let tmp = closure_21();
  const youBarBottomMargin = require("useYouBarMargins").useYouBarBottomMargin();
  let obj = require("useYouBarMargins");
  items = [ConnectivityIndicatorStateStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => state.getState());
  _require = tmp7;
  importDefault = tmp8;
  let tmp9 = null;
  if (stateFromStores !== constants.HIDDEN) {
    tmp9 = stateFromStores;
  }
  const obj2 = require("initialize");
  sharedValue = require("module_1659").useSharedValue(0);
  const tmp2Result = require("module_1659");
  [tmp12, tmp13] = sharedValue1.useState(tmp9);
  _slicedToArray = tmp13;
  const tmp11 = _slicedToArray(sharedValue1.useState(tmp9), 2);
  sharedValue1 = require("module_1659").useSharedValue(0);
  if (tmp15) {
    tmp13(tmp9);
  }
  let items1 = [stateFromStores !== constants.HIDDEN, sharedValue1];
  const effect = obj4.useEffect(() => {
    let num = 0;
    if (c0) {
      num = 1;
    }
    items = [closure_26, c0, _mod1712.scheduleOnRN, closure_3];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp6, tmp7, tmp8, tmp9] = items;
    class ConnectionBannerTsx1 {
      constructor(arg0) {
        tmp = true !== arg0 || closure_0;
        if (!tmp) {
          tmp2 = closure_1;
          tmp3 = closure_2;
          tmp4 = null;
          tmp5 = closure_1(closure_2, null);
        }
        return;
      }
    }
    const items1 = [tmp7, tmp8, tmp9];
    ConnectionBannerTsx1.__closure = items1;
    ConnectionBannerTsx1.__workletHash = 16931767235940;
    ConnectionBannerTsx1.__initData = tmp6;
    const result = sharedValue1.set(spring_spring.withSpring(num, YOU_BAR_SPRING_CONFIG, "respect-motion-settings", ConnectionBannerTsx1));
  }, items1);
  const items2 = [stateFromStores === constants.BACK_ONLINE, sharedValue];
  const effect1 = obj4.useEffect(() => {
    let num = 0;
    if (c1) {
      num = 1;
    }
    const result = sharedValue.set(spring_spring.withSpring(num, YOU_BAR_SPRING_CONFIG));
  }, items2);
  tmp15 = null != tmp9 && tmp12 !== tmp9;
  const tmp2Result3 = require("module_1659");
  const items3 = [closure_27, sharedValue1, CONNECTION_BANNER_HEIGHT];
  _require = undefined;
  importDefault = undefined;
  [tmp20, tmp21, tmp22] = items3;
  class ConnectionBannerTsx2 {
    constructor() {
      obj = { transform: null, opacity: null };
      obj1 = { translateY: (1 - closure_0.get()) * closure_1 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      obj.opacity = closure_0.get();
      return obj;
    }
  }
  const items4 = [tmp21, tmp22];
  ConnectionBannerTsx2.__closure = items4;
  ConnectionBannerTsx2.__workletHash = 11372304326917;
  ConnectionBannerTsx2.__initData = tmp20;
  const animatedStyle = require("module_1659").useAnimatedStyle(ConnectionBannerTsx2);
  const obj3 = { pointerEvents: "none", style: null, children: null };
  const items5 = [tmp.container, { height: youBarBottomMargin + CONNECTION_BANNER_HEIGHT }, animatedStyle];
  obj3.style = items5;
  let tmp25 = null;
  if (tmp12 === constants.BACK_ONLINE) {
    const obj5 = { progress: sharedValue };
    tmp25 = closure_12(BackOnlineGlow, obj5);
  }
  const items6 = [tmp25, ];
  let tmp28 = null;
  if (null != tmp12) {
    const obj6 = { state: tmp12 };
    tmp28 = closure_12(ConnectionBannerContent, obj6);
  }
  items6[1] = tmp28;
  obj3.children = items6;
  return closure_13(require("module_1659").View, obj3);
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const constants = fn(15614).ConnectivityIndicatorState;
const YouBarConstants = fn(17186);
const CONNECTION_BANNER_HEIGHT = YouBarConstants.CONNECTION_BANNER_HEIGHT;
const YOU_BAR_SPRING_CONFIG = YouBarConstants.YOU_BAR_SPRING_CONFIG;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsxProd = fn(21);
({ jsx: closure_12, jsxs: map1 } = jsxProd);
const colors = ["transparent", "black", "black", "transparent"];
const locations = [0, 0.25, 0.75, 1];
const start = { x: 0, y: 0.5 };
const end = { x: 1, y: 0.5 };
const locations2 = [0, 0.4, 0.75, 1];
const start2 = { x: 0, y: 0 };
const end2 = { x: 0, y: 1 };
const createStyles = fn(5238);
let obj2 = { container: { position: "absolute", left: 0, right: 0, bottom: 0 }, glow: { position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }, glowMaskGradient: { flex: 1 }, content: null, leadingSlot: null, spinner: null };
const rect = { position: "absolute", top: 0, left: 0, right: 0, height: CONNECTION_BANNER_HEIGHT, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12 };
obj2.content = rect;
obj2.leadingSlot = { width: 16, height: 16, alignItems: "center", justifyContent: "center" };
let obj3 = { transform: null };
let items = [{ scale: 0.8 }];
obj3.transform = items;
obj2.spinner = obj3;
let closure_21 = createStyles.createStyles(obj2);
let closure_26 = { code: "(function ConnectionBannerTsx1(finished){let[shouldShowBanner,scheduleOnRN,setRenderState]=this.__closure;if(finished===true&&!shouldShowBanner){scheduleOnRN(setRenderState,null);}})" };
let closure_27 = { code: "(function ConnectionBannerTsx2(){let[progress,CONNECTION_BANNER_HEIGHT]=this.__closure;return{transform:[{translateY:(1-progress.get())*CONNECTION_BANNER_HEIGHT}],opacity:progress.get()};})" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/ConnectionBanner.tsx");

export default function ConnectionBanner() {
  const config = stateFromStores(15615).useConfig({ location: "ConnectionBanner" });
  const hidden = config.hidden;
  stateFromStores = undefined;
  let obj = stateFromStores(15615);
  items = [ConnectivityIndicatorStateStore];
  stateFromStores = hidden(504).useStateFromStores(items, () => state.getState());
  dependencyMap = noop.useRef(null);
  const items1 = [stateFromStores, hidden];
  const effect = noop.useEffect(() => {
    const current = ref.current;
    ref.current = stateFromStores;
    if (null != current) {
      if (current === constants.HIDDEN) {
        if (stateFromStores !== constants.HIDDEN) {
          if (stateFromStores !== constants.BACK_ONLINE) {
            let str = "hidden";
            if (!hidden) {
              let str2 = "connecting";
              if (stateFromStores === constants.NO_CONNECTION) {
                str2 = "offline";
              }
              str = str2;
            }
            const obj2 = { connection_indicator_type: str };
            AnalyticsUtilsDefault.track(AnalyticEvents.CONNECTION_INDICATOR_SHOWN, obj2);
          }
        }
      }
    }
  }, items1);
  let tmp4 = null;
  if (null != config.timeoutMs) {
    tmp4 = null;
    if (!hidden) {
      tmp4 = closure_12(ConnectionBannerInner, {});
    }
  }
  return tmp4;
};