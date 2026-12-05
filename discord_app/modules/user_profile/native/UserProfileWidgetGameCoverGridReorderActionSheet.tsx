// === Module 14875: UserProfileWidgetGameCoverGridReorderActionSheet ===

// Module 14875 (UserProfileWidgetGameCoverGridReorderActionSheet)
import nativeDefault from "native" /* 575 */;
import DragHandle from "DragHandle" /* 6803 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6966 */;
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14833 */;
import WidgetUtils from "WidgetUtils" /* 14837 */;
import useGameCoverLayoutDefault from "useGameCoverLayout" /* 14843 */;
import useGameNameAndCoverImageDefault from "useGameNameAndCoverImage" /* 14851 */;
import GameCoverImageDefault from "GameCoverImage" /* 14853 */;
import UserProfileCustomDragReorderActionSheetDefault from "UserProfileCustomDragReorderActionSheet" /* 14867 */;
import noop from "module_19" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

const UserProfileWidgetGameReorderGridDefault = tmp4(14876);
require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5186);
let obj = { dragHandle: { position: "absolute", top: nativeDefault.space.PX_8, start: 0 } };
let closure_9 = createStyles.createStyles(obj);
let closure_10 = noop.memo(function ReorderableGameCover(arg0) {
  ({ gameId, handleGesture } = arg0);
  const obj = { children: null };
  const tmp = closure_9();
  const obj2 = {};
  const tmp2 = useGameNameAndCoverImageDefault(gameId);
  const merged = Object.assign(tmp2);
  obj2.accessible = false;
  items = [timestampProducer(GameCoverImageDefault, obj2), ];
  const obj3 = { gesture: handleGesture, children: null };
  obj3.children = timestampProducer(View, { style: tmp.dragHandle, children: timestampProducer(DragHandle.DragHandle, { variant: "overlay", size: "sm", borderRadius: { topStart: 0, bottomStart: 0 } }) });
  items[1] = timestampProducer(LegacyBaseButton.GestureDetector, obj3);
  obj.children = items;
  return React5(metroImportDefault, obj);
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetGameCoverGridReorderActionSheet.tsx");

export default function UserProfileWidgetGameCoverGridReorderActionSheet(widgetType) {
  widgetType = widgetType.widgetType;
  items = [AuthenticationStore];
  const stateFromStores = widgetType(504).useStateFromStores(items, () => id.getId());
  const tmp5 = useUserProfileWidgetsDefault(stateFromStores);
  importDefault = tmp5;
  const items1 = [tmp5, widgetType];
  const memo = noop.useMemo(() => {
    const found = closure_1.find((type) => {
      let isGameWidgetResult = widgetType(dependencyMap[12]).isGameWidget(type);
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
  let obj = widgetType(504);
  ({ isMeasured, coverWidth, ref, onLayout, columns } = useGameCoverLayoutDefault());
  const tmp7 = useGameCoverLayoutDefault();
  const animatedRef = widgetType(1658).useAnimatedRef();
  const items2 = [widgetType];
  const callback = noop.useCallback((items) => WidgetUtils.setGameOrderInWidget(widgetType, items), items2);
  const callback1 = noop.useCallback((gameId, handleGesture) => closure_1_6(closure_1_10, { gameId, handleGesture }), []);
  const obj3 = { dismissAccessibilityLabel: null, returnFocusRef: null, scrollRef: null, children: null };
  const obj2 = widgetType(1658);
  const intl = widgetType(1113).intl;
  obj3.dismissAccessibilityLabel = intl.string(widgetType(1113).t.rnh54p);
  obj3.returnFocusRef = widgetType.returnFocusRef;
  obj3.scrollRef = animatedRef;
  const obj4 = { ref, onLayout, children: null };
  if (isMeasured) {
    const obj5 = { gameIds: memo, columns, itemWidth: coverWidth, itemHeight: coverWidth / tmp(14825).GAME_COVER_ASPECT_RATIO, gap: tmp(14825).GAME_COVER_GRID_GAP, scrollRef: animatedRef, onCommitOrder: callback, renderGame: callback1 };
    isMeasured = closure_6(UserProfileWidgetGameReorderGridDefault, obj5);
    const tmp4Result = UserProfileWidgetGameReorderGridDefault;
  }
  obj4.children = isMeasured;
  obj3.children = closure_6(View, obj4);
  return closure_6(UserProfileCustomDragReorderActionSheetDefault, obj3);
};