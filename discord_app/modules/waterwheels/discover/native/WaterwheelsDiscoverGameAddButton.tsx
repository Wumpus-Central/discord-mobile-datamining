// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef2711 from "../../Waterwheels.messages.js";
import AccessibilityAnnouncer3 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import InterestPickerActionCreators from "../../interest/InterestPickerActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import InterestPickerSessionStore from "../../interest/InterestPickerSessionStore.tsx";

require = fn;
const MAX_SELECTIONS = fn(18270).MAX_SELECTIONS;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx");

export default function WaterwheelsDiscoverGameAddButton(gameId) {
  gameId = gameId.gameId;
  const gameName = gameId.gameName;
  items = [InterestPickerSessionStore];
  const stateFromStoresArray = gameId(504).useStateFromStoresArray(items, () => picks.getPicks());
  const hasItem = stateFromStoresArray.includes(gameId);
  if (hasItem) {
    let PlusMediumIcon = tmp(6782).CheckmarkLargeIcon;
  } else {
    PlusMediumIcon = tmp(13556).PlusMediumIcon;
  }
  let obj2 = {
    size: "sm",
    variant: "secondary",
    icon: <PlusMediumIcon />,
    accessibilityLabel: null,
    accessibilityState: null,
    disabled: null,
    onPress: null,
    onPressDisabled: null,
  };
  let intl = tmp(1112).intl;
  const tmp6 = gameName(2711);
  obj2.accessibilityLabel = intl.formatToPlainString(hasItem ? tmp6["4N+QTM"] : tmp6.zNyrm8, { game: gameName });
  obj2.accessibilityState = { selected: hasItem };
  let tmp7 = hasItem;
  if (!hasItem) {
    tmp7 = tmp4;
  }
  function handlePress() {
    picks = InterestPickerSessionStore.getPicks();
    if (!picks.includes(gameId)) {
      if (picks.length >= MAX_SELECTIONS) {
        const intl = util.intl;
        const obj = { count: MAX_SELECTIONS, max: MAX_SELECTIONS };
        const formatToPlainStringResult = intl.formatToPlainString(_modDef2711.v9v0uY, obj);
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
        const obj4 = { text: formatToPlainStringResult };
        ToastActionCreatorsDefault.open("INTEREST_GAME_PICKER_LIMIT", obj4);
        const AccessibilityAnnouncer = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(formatToPlainStringResult);
      } else {
        items = [];
        items[HermesBuiltin.arraySpread(picks, 0)] = gameId;
        const result1 = InterestPickerActionCreators.setInterestPickerPicks(items);
        const AccessibilityAnnouncer2 = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        const intl2 = util.intl;
        const obj6 = { game: gameName };
        AccessibilityAnnouncer2.announce(intl2.formatToPlainString(_modDef2711["4N+QTM"], obj6));
      }
    }
  }
  obj2.disabled = tmp7;
  obj2.onPress = handlePress;
  let tmp8;
  if (!hasItem) {
    tmp8 = handlePress;
  }
  obj2.onPressDisabled = tmp8;
  return jsx(gameId(8003).IconButton, {
    size: "sm",
    variant: "secondary",
    icon: <PlusMediumIcon />,
    accessibilityLabel: null,
    accessibilityState: null,
    disabled: null,
    onPress: null,
    onPressDisabled: null,
  });
}
