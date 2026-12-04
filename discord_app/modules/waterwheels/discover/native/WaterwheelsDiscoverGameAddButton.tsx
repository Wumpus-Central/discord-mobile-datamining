// discord_app/modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef2712 from "../../Waterwheels.messages.js";
import AccessibilityAnnouncer3 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import InterestPickerGameAvailability from "../../interest/native/InterestPickerGameAvailability.tsx";
import InterestPickerActionCreators from "../../interest/InterestPickerActionCreators.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GameStore from "../../../games/GameStore.tsx";
import InterestPickerSessionStore from "../../interest/InterestPickerSessionStore.tsx";

require = fn;
const MAX_SELECTIONS = fn(18335).MAX_SELECTIONS;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx");

export default function WaterwheelsDiscoverGameAddButton(gameId) {
  gameId = gameId.gameId;
  const gameName = gameId.gameName;
  const onAdded = gameId.onAdded;
  items = [InterestPickerSessionStore];
  const stateFromStoresArray = gameId(onAdded[5]).useStateFromStoresArray(items, () => picks.getPicks());
  let obj = gameId(onAdded[5]);
  const items1 = [GameStore];
  const items2 = [gameId];
  const stateFromStores = gameId(onAdded[5]).useStateFromStores(
    items1,
    () => {
      const game = GameStore.getGame(gameId);
      let result = null == game;
      if (!result) {
        result = InterestPickerGameAvailability.isInterestPickerGameAvailable(game);
      }
      return result;
    },
    items2,
  );
  const hasItem = stateFromStoresArray.includes(gameId);
  if (hasItem) {
    let PlusMediumIcon = tmp(tmp2[14]).CheckmarkSmallIcon;
  } else {
    PlusMediumIcon = tmp(tmp2[15]).PlusMediumIcon;
  }
  let obj3 = {
    size: "sm",
    variant: "secondary",
    icon: <PlusMediumIcon />,
    accessibilityLabel: null,
    accessibilityState: null,
    disabled: null,
    onPress: null,
    onPressDisabled: null,
  };
  let intl = tmp(tmp2[7]).intl;
  const tmp7 = gameName(onAdded[8]);
  obj3.accessibilityLabel = intl.formatToPlainString(hasItem ? tmp7["4N+QTM"] : tmp7.zNyrm8, { game: gameName });
  obj3.accessibilityState = { selected: hasItem };
  let tmp8 = hasItem;
  if (!hasItem) {
    tmp8 = tmp5;
  }
  if (!tmp8) {
    tmp8 = !stateFromStores;
  }
  function handlePress() {
    picks = InterestPickerSessionStore.getPicks();
    const game = GameStore.getGame(gameId);
    if (null == game) {
      if (!picks.includes(gameId)) {
        if (picks.length >= MAX_SELECTIONS) {
          const intl = util.intl;
          const obj2 = { max: tmp5 };
          const formatToPlainStringResult = intl.formatToPlainString(_modDef2712.EKVE9x, obj2);
          const result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
          const obj5 = { text: formatToPlainStringResult };
          ToastActionCreatorsDefault.open("INTEREST_GAME_PICKER_LIMIT", obj5);
          const AccessibilityAnnouncer = AccessibilityAnnouncer3.AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(formatToPlainStringResult);
        } else {
          items = [];
          items[HermesBuiltin.arraySpread(picks, 0)] = gameId;
          const result1 = InterestPickerActionCreators.setInterestPickerPicks(items);
          onAdded();
          const AccessibilityAnnouncer2 = AccessibilityAnnouncer3.AccessibilityAnnouncer;
          const intl2 = util.intl;
          const obj7 = { game: gameName };
          AccessibilityAnnouncer2.announce(intl2.formatToPlainString(_modDef2712["4N+QTM"], obj7));
        }
      }
    } else {
      InterestPickerGameAvailability;
    }
  }
  obj3.disabled = tmp8;
  obj3.onPress = handlePress;
  let tmp9;
  if (!hasItem) {
    if (stateFromStores) {
      if (tmp5) {
        tmp9 = handlePress;
      }
    }
  }
  obj3.onPressDisabled = tmp9;
  return jsx(gameId(onAdded[13]).IconButton, {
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
