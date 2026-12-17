// discord_app/modules/user_profile/native/UserProfileWidgetGameCoverGridReorderActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import DragHandle from "../../../design/components/DragHandle/native/DragHandle.native.tsx";
import LegacyBaseButton from "../../../../_runtime/07109_LegacyBaseButton.js";
import WidgetUtils from "../WidgetUtils.tsx";
import useGameNameAndCoverImageDefault from "../../games/hooks/useGameNameAndCoverImage.tsx";
import GameCoverImageDefault from "GameCoverImage.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GameStore from "../../games/GameStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, Fragment: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5315);
let obj = { dragHandle: { position: "absolute", top: nativeDefault.space.PX_8, start: 0 } };
let closure_10 = createStyles.createStyles(obj);
let closure_11 = noop.memo(function ReorderableGameCover(arg0) {
  ({ gameId, handleGesture } = arg0);
  const obj = { children: null };
  const tmp = closure_10();
  const obj2 = {};
  const tmp2 = useGameNameAndCoverImageDefault(gameId);
  const merged = Object.assign(tmp2);
  obj2.accessible = false;
  items = [metroImportDefault(GameCoverImageDefault, obj2)];
  const obj3 = { gesture: handleGesture, children: null };
  obj3.children = metroImportDefault(View, {
    style: tmp.dragHandle,
    children: metroImportDefault(DragHandle.DragHandle, {
      variant: "overlay",
      size: "sm",
      borderRadius: { topStart: 0, bottomStart: 0 },
    }),
  });
  items[1] = metroImportDefault(LegacyBaseButton.GestureDetector, obj3);
  obj.children = items;
  return React6(React5, obj);
});
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_profile/native/UserProfileWidgetGameCoverGridReorderActionSheet.tsx",
);

export default function UserProfileWidgetGameCoverGridReorderActionSheet(widgetType) {
  widgetType = widgetType.widgetType;
  importDefault = undefined;
  let memo;
  let stateFromStoresArray;
  items = [AuthenticationStore];
  const stateFromStores = widgetType(memo[11]).useStateFromStores(items, () => id.getId());
  const tmp5 = require("useUserProfileWidgets")(stateFromStores);
  importDefault = tmp5;
  const items1 = [tmp5, widgetType];
  memo = stateFromStoresArray.useMemo(() => {
    const found = closure_1.find((type) => {
      let isGameWidgetResult = widgetType(memo[13]).isGameWidget(type);
      if (isGameWidgetResult) {
        isGameWidgetResult = type.type === closure_1_0;
      }
      return isGameWidgetResult;
    });
    if (null != found) {
      const uniqueWidgetGames = WidgetUtils.getUniqueWidgetGames(found);
      let mapped = uniqueWidgetGames.map((gameId) => gameId.gameId);
    } else {
      mapped = [];
    }
    return mapped;
  }, items1);
  let obj = widgetType(memo[11]);
  const tmp4 = importDefault;
  const items2 = [GameStore];
  stateFromStoresArray = widgetType(memo[11]).useStateFromStoresArray(items2, () =>
    memo.map((item) => {
      if (fetching.isFetching(item)) {
        const intl2 = widgetType(1114).intl;
        let stringResult = intl2.string(widgetType(1114).t.ZTNur7);
      } else {
        const game = fetching.getGame(item);
        stringResult = undefined;
        if (game != null) {
          stringResult = game.name;
        }
        if (stringResult == null) {
          const intl = widgetType(1114).intl;
          stringResult = intl.string(widgetType(1114).t.GIWFlF);
        }
      }
      return stringResult;
    }),
  );
  const obj2 = widgetType(memo[11]);
  ({ isMeasured, coverWidth, ref, onLayout, columns } = require("useGameCoverLayout")());
  const tmp8 = require("useGameCoverLayout")();
  const animatedRef = widgetType(memo[17]).useAnimatedRef();
  const items3 = [widgetType];
  const items4 = [memo, stateFromStoresArray];
  const callback = stateFromStoresArray.useCallback(
    (items) => WidgetUtils.setGameOrderInWidget(widgetType, items),
    items3,
  );
  const callback1 = stateFromStoresArray.useCallback((arg0) => {
    let stringResult = stateFromStoresArray[memo.indexOf(memo, arg0)];
    if (stringResult == null) {
      const intl = util.intl;
      stringResult = intl.string(util.t.GIWFlF);
    }
    return stringResult;
  }, items4);
  const callback2 = stateFromStoresArray.useCallback((from, to) => {
    const intl = widgetType(memo[15]).intl;
    return intl.formatToPlainString(widgetType(memo[15]).t.ndXhdC, { from, to });
  }, []);
  const callback3 = stateFromStoresArray.useCallback(
    (gameId, handleGesture) => closure_1_7(closure_1_11, { gameId, handleGesture }),
    [],
  );
  const obj4 = { dismissAccessibilityLabel: null, returnFocusRef: null, scrollRef: null, children: null };
  const obj3 = widgetType(memo[17]);
  let intl = widgetType(memo[15]).intl;
  obj4.dismissAccessibilityLabel = intl.string(widgetType(memo[15]).t.rnh54p);
  obj4.returnFocusRef = widgetType.returnFocusRef;
  obj4.scrollRef = animatedRef;
  const obj5 = { ref, onLayout, children: null };
  if (isMeasured) {
    const obj6 = {
      ids: memo,
      columns,
      itemWidth: coverWidth,
      itemHeight: coverWidth / tmp(tmp2[20]).GAME_COVER_ASPECT_RATIO,
      gap: tmp(tmp2[20]).GAME_COVER_GRID_GAP,
      scrollRef: animatedRef,
      getItemAccessibilityLabel: callback1,
      getMovedAnnouncement: callback2,
      onCommitOrder: callback,
      renderItem: callback3,
    };
    isMeasured = closure_7(tmp4(tmp2[19]), obj6);
    const tmp4Result = tmp4(tmp2[19]);
  }
  obj5.children = isMeasured;
  obj4.children = closure_7(View, obj5);
  return closure_7(require("UserProfileCustomDragReorderActionSheet"), obj4);
}
