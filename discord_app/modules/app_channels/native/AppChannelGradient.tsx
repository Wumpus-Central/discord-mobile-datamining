// === Module 19577: AppChannelGradient ===

// Module 19577 (AppChannelGradient)
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import useToken from "useToken" /* 5916 */;
import ThemedGradientDefault from "ThemedGradient" /* 10819 */;
import noop from "module_19" /* 19 */;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let closure_6 = createStyles.createStyles((top) => {
  const obj = { pane: null };
  const obj2 = {};
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  obj2.top = top;
  obj2.borderTopLeftRadius = nativeDefault.modules.mobile.CHANNEL_DRAWER_CORNER_RADIUS;
  obj2.overflow = "hidden";
  obj.pane = obj2;
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelGradient.tsx");

export default function AppChannelGradient(framed) {
  let flag = framed.framed;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_6(useSafeAreaInsetsDefault().top);
  const token = useToken.useToken(nativeDefault.colors.TEXT_SUBTLE);
  const tmp4 = jsx(ThemedGradientDefault, { absolute: true, mix: true, contrastColor: token });
  let tmp3Result = tmp4;
  if (flag) {
    const obj2 = { pointerEvents: "none", style: tmp.pane, children: tmp4 };
    tmp3Result = <React4 pointerEvents="none" style={tmp.pane}>{tmp4}</React4>;
  }
  return tmp3Result;
};