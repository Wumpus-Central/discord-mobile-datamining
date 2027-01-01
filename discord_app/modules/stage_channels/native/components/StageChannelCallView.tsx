// === Module 15132: StageChannelCallView ===

// Module 15132 (StageChannelCallView)
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _modDef1662 from "module_1662" /* 1662 */;
import StatusBarDefault from "StatusBar" /* 10137 */;
import FocusedControls from "FocusedControls" /* 14975 */;
import StageChannelAnimationUtils from "StageChannelAnimationUtils" /* 15133 */;
import StageChannelBackgroundDefault from "StageChannelBackground" /* 15134 */;
import StageChannelCallListDefault from "StageChannelCallList" /* 15135 */;
import noop from "module_19" /* 19 */;

require = fn;
function StageChannelCallBackground(arg0) {
  ({ children, channelId } = arg0);
  const tmp = closure_6();
  const stageActionBarAnimation = StageChannelAnimationUtils.useStageActionBarAnimation(channelId, FocusedControls.FOCUSED_CONTROLS_HEADER_HEIGHT + useSafeAreaInsetsDefault().top);
  const obj2 = { children: null };
  const obj3 = { style: null, children };
  items = [tmp.container, stageActionBarAnimation];
  obj3.style = items;
  obj2.children = React3(_modDef1662.View, obj3);
  return React3(StageChannelBackgroundDefault, obj2);
}
const jsxProd = fn(21);
({ jsx: c3, Fragment: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let closure_6 = createStyles.createStyles({ container: { flex: 1, paddingHorizontal: 12 } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/stage_channels/native/components/StageChannelCallView.tsx");

export default function StageChannelCallView(channel) {
  channel = channel.channel;
  const obj = { children: null };
  items = [React3(StatusBarDefault, { animated: true, barStyle: "light-content" }), React3(StageChannelCallBackground, { channelId: channel.id, children: React3(StageChannelCallListDefault, { channel }) })];
  obj.children = items;
  return hasOwnProperty(React4, obj);
};