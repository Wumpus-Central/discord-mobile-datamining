// discord_app/modules/quests/native/PlayableGameHeader.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import XSmallIcon from "../../../design/components/Icon/native/redesign/generated/XSmallIcon.tsx";
import IconButton from "../../../design/components/Button/native/IconButton.native.tsx";
import _mod9504 from "../../virtual_currency/hooks/index.tsx";
import virtual_currency_BalanceWidgetPill from "../../virtual_currency/native/BalanceWidgetPill.tsx";
import BountiesModalTimerDefault from "BountiesModal/BountiesModalTimer.tsx";
import usePlayableRewardProgressDefault from "usePlayableRewardProgress.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5204);
let obj2 = {
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: nativeDefault.space.PX_12,
    gap: nativeDefault.space.PX_12,
    paddingTop: nativeDefault.space.PX_8,
  },
  info: null,
};
let obj3 = {
  height: 56,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  paddingHorizontal: nativeDefault.space.PX_12,
  gap: nativeDefault.space.PX_12,
  paddingTop: nativeDefault.space.PX_8,
};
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
  const obj4 = {
    ref: timerRef,
    onLayout: onTimerLayout,
    collapsable: false,
    children: React4(BountiesModalTimerDefault, {
      isCompleted: isClaimed,
      totalSeconds: playable.rewardTimerSeconds,
      remainingSeconds,
    }),
  };
  items = [
    React4(View, obj4),
    React4(virtual_currency_BalanceWidgetPill.BalanceWidgetPill, {
      balance: _mod9504.useFetchVirtualCurrencyBalance().balance,
    }),
  ];
  obj3.children = items;
  const items1 = [hasOwnProperty(View, obj3)];
  const obj6 = { size: "sm", variant: "secondary-overlay", icon: null, accessibilityLabel: null, onPress: null };
  const obj5 = { isCompleted: isClaimed, totalSeconds: playable.rewardTimerSeconds, remainingSeconds };
  obj6.icon = React4(XSmallIcon.XSmallIcon, {
    size: "sm",
    color: nativeDefault.colors.CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT,
  });
  const intl = util.intl;
  obj6.accessibilityLabel = intl.string(util.t.cpT0Cq);
  obj6.onPress = onClose;
  items1[1] = React4(IconButton.IconButton, obj6);
  obj2.children = items1;
  return hasOwnProperty(View, obj2);
}
export const PLAYABLE_HEADER_HEIGHT = 56;
