// === Module 19895: PlayableGameHeader ===

// Module 19895 (PlayableGameHeader)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import XSmallIcon from "XSmallIcon" /* 6941 */;
import IconButton from "IconButton" /* 8105 */;
import _mod9556 from "module_9556" /* 9556 */;
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10450 */;
import BountiesModalTimerDefault from "BountiesModalTimer" /* 17144 */;
import usePlayableRewardProgressDefault from "usePlayableRewardProgress" /* 19896 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5244);
let obj2 = { header: { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12, paddingTop: nativeDefault.space.PX_8 }, info: null };
let obj3 = { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12, paddingTop: nativeDefault.space.PX_8 };
obj2.info = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1, minWidth: 0 };
let closure_6 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/PlayableGameHeader.tsx");

export default function PlayableGameHeader(playable) {
  playable = playable.playable;
  ({ onClose, timerRef, onTimerLayout } = playable);
  const tmp = closure_6();
  ({ remainingSeconds, isClaimed } = usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds));
  const tmp2 = usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds);
  const obj2 = { style: tmp.header, children: null };
  const obj3 = { style: tmp.info, children: null };
  const obj4 = { ref: timerRef, onLayout: onTimerLayout, collapsable: false, children: React4(BountiesModalTimerDefault, { isCompleted: isClaimed, totalSeconds: playable.rewardTimerSeconds, remainingSeconds }) };
  items = [React4(View, obj4), React4(virtual_currency_BalanceWidgetPill.BalanceWidgetPill, { balance: _mod9556.useFetchVirtualCurrencyBalance().balance })];
  obj3.children = items;
  const items1 = [hasOwnProperty(View, obj3), ];
  const obj6 = { size: "sm", variant: "secondary-overlay", icon: null, accessibilityLabel: null, onPress: null };
  const obj5 = { isCompleted: isClaimed, totalSeconds: playable.rewardTimerSeconds, remainingSeconds };
  obj6.icon = React4(XSmallIcon.XSmallIcon, { size: "sm", color: nativeDefault.colors.CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT });
  const intl = util.intl;
  obj6.accessibilityLabel = intl.string(util.t.cpT0Cq);
  obj6.onPress = onClose;
  items1[1] = React4(IconButton.IconButton, obj6);
  obj2.children = items1;
  return hasOwnProperty(View, obj2);
};
export const PLAYABLE_HEADER_HEIGHT = 56;