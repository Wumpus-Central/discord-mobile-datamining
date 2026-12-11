// === Module 18567: WaterwheelsDiscoverGameAddButton ===

// Module 18567 (WaterwheelsDiscoverGameAddButton)
import util from "util" /* 1113 */;
import _modDef2689 from "module_2689" /* 2689 */;
import AccessibilityAnnouncer3 from "AccessibilityAnnouncer" /* 5251 */;
import HapticUtils from "HapticUtils" /* 5673 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import InterestPickerGameAvailability from "InterestPickerGameAvailability" /* 18569 */;
import InterestPickerActionCreators from "InterestPickerActionCreators" /* 18570 */;
import noop from "module_19" /* 19 */;
import GameStore from "GameStore" /* 2146 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8994 */;

require = fn;
const MAX_SELECTIONS = fn(18568).MAX_SELECTIONS;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx");

export default function WaterwheelsDiscoverGameAddButton(gameId) {
  gameId = gameId.gameId;
  const gameName = gameId.gameName;
  const onAdded = gameId.onAdded;
  items = [InterestPickerSessionStore];
  const items1 = [gameId];
  const stateFromStoresObject = gameId(onAdded[5]).useStateFromStoresObject(items, () => {
    const picks = InterestPickerSessionStore.getPicks();
    return { added: picks.includes(gameId), full: picks.length >= MAX_SELECTIONS };
  }, items1);
  ({ added, full } = stateFromStoresObject);
  let obj = gameId(onAdded[5]);
  const items2 = [GameStore];
  const items3 = [gameId];
  const stateFromStores = gameId(onAdded[5]).useStateFromStores(items2, () => {
    const game = GameStore.getGame(gameId);
    const hasNoDataResult = GameStore.hasNoData(gameId);
    let tmp3 = !hasNoDataResult;
    if (!hasNoDataResult) {
      let result = null == game;
      if (!result) {
        result = InterestPickerGameAvailability.isInterestPickerGameAvailable(game);
      }
      tmp3 = result;
    }
    return tmp3;
  }, items3);
  if (added) {
    let PlusMediumIcon = tmp(tmp2[14]).CheckmarkSmallIcon;
  } else {
    PlusMediumIcon = tmp(tmp2[15]).PlusMediumIcon;
  }
  let obj3 = { size: "sm", variant: "secondary", icon: <PlusMediumIcon />, accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, onPressDisabled: null };
  let intl = tmp(tmp2[7]).intl;
  const tmp6 = gameName(onAdded[8]);
  obj3.accessibilityLabel = intl.formatToPlainString(added ? tmp6["4N+QTM"] : tmp6.zNyrm8, { game: gameName });
  obj3.accessibilityState = { selected: added };
  let tmp7 = added;
  if (!added) {
    tmp7 = full;
  }
  if (!tmp7) {
    tmp7 = !stateFromStores;
  }
  function handlePress() {
    const picks = InterestPickerSessionStore.getPicks();
    if (!picks.includes(gameId)) {
      if (picks.length >= MAX_SELECTIONS) {
        const intl = util.intl;
        const obj = { max: tmp2 };
        const formatToPlainStringResult = intl.formatToPlainString(_modDef2689.EKVE9x, obj);
        const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
        const obj4 = { text: formatToPlainStringResult };
        ToastActionCreatorsDefault.open("WATERWHEELS_DISCOVER_GAME_LIMIT", obj4);
        const AccessibilityAnnouncer = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(formatToPlainStringResult);
      } else {
        items = [];
        items[HermesBuiltin.arraySpread(picks, 0)] = gameId;
        const result1 = InterestPickerActionCreators.setInterestPickerPicks(items);
        onAdded();
        const AccessibilityAnnouncer2 = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        const intl2 = util.intl;
        const obj6 = { game: gameName };
        AccessibilityAnnouncer2.announce(intl2.formatToPlainString(_modDef2689["4N+QTM"], obj6));
      }
    }
  }
  obj3.disabled = tmp7;
  obj3.onPress = handlePress;
  let tmp8;
  if (!added) {
    if (stateFromStores) {
      if (full) {
        tmp8 = handlePress;
      }
    }
  }
  obj3.onPressDisabled = tmp8;
  return jsx(gameId(onAdded[13]).IconButton, { size: "sm", variant: "secondary", icon: <PlusMediumIcon />, accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, onPressDisabled: null });
};