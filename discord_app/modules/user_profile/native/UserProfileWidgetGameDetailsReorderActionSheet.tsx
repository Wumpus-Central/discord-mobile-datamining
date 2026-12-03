// discord_app/modules/user_profile/native/UserProfileWidgetGameDetailsReorderActionSheet.tsx
import WidgetUtils from "../WidgetUtils.tsx";
import useGameCoverLayoutDefault from "useGameCoverLayout.tsx";
import UserProfileGameDetailsRowDefault from "UserProfileGameDetailsRow.tsx";
import UserProfileWidgetDraggableCard from "UserProfileWidgetDraggableCard.tsx";
import getSortableReorderIndices from "getSortableReorderIndices.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const UserProfileWidgetDraggableCardDefault = UserProfileWidgetDraggableCard;

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
let closure_8 = noop.memo(function CompactGameWithDetails(arg0) {
  ({ userId, game } = arg0);
  const tmp3 = useGameCoverLayoutDefault();
  let isMeasured = tmp3.isMeasured;
  const obj = { ref: tmp3.ref, onLayout: tmp3.onLayout, children: null };
  if (isMeasured) {
    const obj2 = { userId, game, coverWidth: tmp4, compact: true, disableInteraction: true };
    isMeasured = jsx(UserProfileGameDetailsRowDefault, {
      userId,
      game,
      coverWidth: tmp4,
      compact: true,
      disableInteraction: true,
    });
  }
  obj.children = isMeasured;
  return (
    <View ref={tmp3.ref} onLayout={tmp3.onLayout}>
      {null}
    </View>
  );
});
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_profile/native/UserProfileWidgetGameDetailsReorderActionSheet.tsx",
);

export default function UserProfileWidgetGameDetailsReorderActionSheet(widgetType) {
  widgetType = widgetType.widgetType;
  let memo1;
  items = [AuthenticationStore];
  const stateFromStores = widgetType(504).useStateFromStores(items, () => id.getId());
  let tmp2 = stateFromStores(14700)(stateFromStores);
  dependencyMap = tmp2;
  const items1 = [tmp2, widgetType];
  const memo = memo1.useMemo(() => {
    const found = closure_2.find((type) => {
      let isGameWidgetResult = widgetType(closure_2[9]).isGameWidget(type);
      if (isGameWidgetResult) {
        isGameWidgetResult = type.type === closure_1_0;
      }
      return isGameWidgetResult;
    });
    if (null != found) {
      let uniqueWidgetGames = WidgetUtils.getUniqueWidgetGames(found);
    } else {
      uniqueWidgetGames = [];
    }
    return uniqueWidgetGames;
  }, items1);
  const items2 = [memo];
  memo1 = memo1.useMemo(() => memo.map((gameId) => gameId.gameId), items2);
  const items3 = [memo, stateFromStores];
  const items4 = [memo1, widgetType];
  const callback = memo1.useCallback((arg0) => {
    closure_0 = arg0;
    const found = memo.find((gameId) => gameId.gameId === closure_0);
    let tmp2 = null;
    if (null != found) {
      const obj = { children: null };
      const obj2 = { userId: stateFromStores, game: found };
      obj.children = <closure_8 userId={stateFromStores} game={found} />;
      tmp2 = jsx(UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase, { children: null });
    }
    return tmp2;
  }, items3);
  const callback1 = memo1.useCallback((canceled) => {
    const sortableReorderIndices = getSortableReorderIndices.getSortableReorderIndices(memo1, canceled);
    if (null != sortableReorderIndices) {
      items = [];
      HermesBuiltin.arraySpread(memo1, 0);
      items.splice(
        sortableReorderIndices.dropIndex,
        0,
        _slicedToArray(items.splice(sortableReorderIndices.dragIndex, 1), 1)[0],
      );
      WidgetUtils.setGameOrderInWidget(widgetType, items);
      const tmpResult = WidgetUtils;
    }
  }, items4);
  let obj2 = {
    dismissAccessibilityLabel: null,
    returnFocusRef: null,
    renderDragPreview: null,
    onDragEnd: null,
    children: null,
  };
  let obj = widgetType(504);
  const intl = widgetType(1112).intl;
  obj2.dismissAccessibilityLabel = intl.string(widgetType(1112).t.rnh54p);
  obj2.returnFocusRef = widgetType.returnFocusRef;
  obj2.renderDragPreview = callback;
  obj2.onDragEnd = callback1;
  obj2.children = memo.map((game) => {
    const obj = { id: game.gameId, children: <closure_8 userId={stateFromStores} game={game} /> };
    return jsx(
      UserProfileWidgetDraggableCardDefault,
      { id: game.gameId, children: <closure_8 userId={stateFromStores} game={game} /> },
      game.gameId,
    );
  });
  return jsx(stateFromStores(14734), {
    dismissAccessibilityLabel: null,
    returnFocusRef: null,
    renderDragPreview: null,
    onDragEnd: null,
    children: null,
  });
}
