// discord_app/modules/user_profile/native/UserProfileWidgetGameDetailsReorderActionSheet.tsx
import util from "../../../intl/index.native.tsx";
import WidgetUtils from "../WidgetUtils.tsx";
import useGameCoverLayoutDefault from "useGameCoverLayout.tsx";
import UserProfileGameDetailsRowDefault from "UserProfileGameDetailsRow.tsx";
import useGameNameAndCoverImageDefault from "../../games/hooks/useGameNameAndCoverImage.tsx";
import UserProfileWidgetDraggableCard from "UserProfileWidgetDraggableCard.tsx";
import useReorderAutoScroll from "useReorderAutoScroll.tsx";
import getSortableReorderIndices from "getSortableReorderIndices.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const require = globalThis.__r;
const UserProfileWidgetDraggableCardDefault = UserProfileWidgetDraggableCard;

require = fn;
function getGameMovedAnnouncement(from, to) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t.ndXhdC, { from, to });
}
function CustomDragAndDropGameDetailsReorderActionSheet(widgetType) {
  widgetType = widgetType.widgetType;
  const currentUserId = widgetType.currentUserId;
  const games = widgetType.games;
  const gameIds = widgetType.gameIds;
  let memo;
  const animatedRef = widgetType(games[10]).useAnimatedRef();
  items = [games];
  memo = memo.useMemo(
    () =>
      new Map(
        games.map((gameId) => {
          items = [gameId.gameId, gameId];
          return items;
        }),
      ),
    items,
  );
  const items1 = [memo, currentUserId];
  const items2 = [gameIds, widgetType];
  const callback = memo.useCallback((arg0, handleGesture) => {
    value = memo.get(arg0);
    let tmp2 = null;
    if (null != value) {
      const obj = { handleGesture, children: null };
      const obj2 = { userId: currentUserId, game: value };
      obj.children = <closure_8 userId={currentUserId} game={value} />;
      tmp2 = jsx(UserProfileWidgetDraggableCard.UserProfileWidgetHandleDraggableCard, {
        handleGesture,
        children: null,
      });
    }
    return tmp2;
  }, items1);
  const callback1 = memo.useCallback((index, clampResult) => {
    const obj = WidgetUtils;
    return obj.setGameOrderInWidget(widgetType, useReorderAutoScroll.moveItem(gameIds, index, clampResult));
  }, items2);
  let obj2 = { dismissAccessibilityLabel: null, returnFocusRef: null, scrollRef: null, children: null };
  let obj = widgetType(games[10]);
  const intl = widgetType(games[9]).intl;
  obj2.dismissAccessibilityLabel = intl.string(widgetType(games[9]).t.rnh54p);
  obj2.returnFocusRef = widgetType.returnFocusRef;
  obj2.scrollRef = animatedRef;
  const obj3 = { ids: gameIds, gap: null, scrollRef: null, onMove: null, getMovedAnnouncement: null, renderItem: null };
  const tmp5 = currentUserId(games[13]);
  obj3.gap = currentUserId(games[15]).space.PX_16;
  obj3.scrollRef = animatedRef;
  obj3.onMove = callback1;
  obj3.getMovedAnnouncement = getGameMovedAnnouncement;
  obj3.renderItem = callback;
  obj2.children = jsx(currentUserId(games[14]), {
    ids: gameIds,
    gap: null,
    scrollRef: null,
    onMove: null,
    getMovedAnnouncement: null,
    renderItem: null,
  });
  return (
    <tmp5 dismissAccessibilityLabel={null} returnFocusRef={null} scrollRef={null}>
      {null}
    </tmp5>
  );
}
function ManaDragAndDropGameDetailsReorderActionSheet(widgetType) {
  widgetType = widgetType.widgetType;
  const currentUserId = widgetType.currentUserId;
  const games = widgetType.games;
  const gameIds = widgetType.gameIds;
  items = [games, currentUserId];
  const items1 = [gameIds, widgetType];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    const found = games.find((gameId) => gameId.gameId === closure_0);
    let tmp2 = null;
    if (null != found) {
      const obj = { isPreview: true, children: null };
      const obj2 = { userId: currentUserId, game: found };
      obj.children = <closure_8 userId={currentUserId} game={found} />;
      tmp2 = jsx(UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase, {
        isPreview: true,
        children: null,
      });
    }
    return tmp2;
  }, items);
  const callback1 = noop.useCallback((canceled) => {
    const sortableReorderIndices = getSortableReorderIndices.getSortableReorderIndices(gameIds, canceled);
    if (null != sortableReorderIndices) {
      items = [];
      HermesBuiltin.arraySpread(gameIds, 0);
      items.splice(
        sortableReorderIndices.dropIndex,
        0,
        _slicedToArray(items.splice(sortableReorderIndices.dragIndex, 1), 1)[0],
      );
      WidgetUtils.setGameOrderInWidget(widgetType, items);
      const tmpResult = WidgetUtils;
    }
  }, items1);
  let obj = {
    dismissAccessibilityLabel: null,
    returnFocusRef: null,
    renderDragPreview: null,
    onDragEnd: null,
    children: null,
  };
  const intl = widgetType(games[9]).intl;
  obj.dismissAccessibilityLabel = intl.string(widgetType(games[9]).t.rnh54p);
  obj.returnFocusRef = widgetType.returnFocusRef;
  obj.renderDragPreview = callback;
  obj.onDragEnd = callback1;
  obj.children = games.map((game) => <closure_9 key={game.gameId} userId={currentUserId} game={game} />);
  return jsx(currentUserId(games[17]), {
    dismissAccessibilityLabel: null,
    returnFocusRef: null,
    renderDragPreview: null,
    onDragEnd: null,
    children: null,
  });
}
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
let closure_9 = noop.memo(function DraggableGameCard(userId) {
  const game = userId.game;
  const obj = {
    id: game.gameId,
    accessibilityLabel: useGameNameAndCoverImageDefault(game.gameId).gameName,
    children: <closure_8 userId={userId.userId} game={game} />,
  };
  return jsx(UserProfileWidgetDraggableCardDefault, {
    id: game.gameId,
    accessibilityLabel: useGameNameAndCoverImageDefault(game.gameId).gameName,
    children: <closure_8 userId={userId.userId} game={game} />,
  });
});
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_profile/native/UserProfileWidgetGameDetailsReorderActionSheet.tsx",
);

export default function UserProfileWidgetGameDetailsReorderActionSheet(returnFocusRef) {
  const widgetType = returnFocusRef.widgetType;
  importDefault = undefined;
  let games;
  items = [AuthenticationStore];
  const currentUserId = widgetType(games[18]).useStateFromStores(items, () => id.getId());
  const tmp2 = require("useUserProfileWidgets")(currentUserId);
  importDefault = tmp2;
  const items1 = [tmp2, widgetType];
  games = noop.useMemo(() => {
    const found = closure_1.find((type) => {
      let isGameWidgetResult = widgetType(games[20]).isGameWidget(type);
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
  const items2 = [games];
  const gameIds = noop.useMemo(() => games.map((gameId) => gameId.gameId), items2);
  let obj = widgetType(games[18]);
  return jsx(
    widgetType(games[21]).useIsMobileWidgetManaDragAndDropEnabled("UserProfileWidgetGameDetailsReorderActionSheet")
      ? ManaDragAndDropGameDetailsReorderActionSheet
      : CustomDragAndDropGameDetailsReorderActionSheet,
    { widgetType, returnFocusRef: returnFocusRef.returnFocusRef, currentUserId, games, gameIds },
  );
}
