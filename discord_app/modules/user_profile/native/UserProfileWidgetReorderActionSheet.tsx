// discord_app/modules/user_profile/native/UserProfileWidgetReorderActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import UserProfileCardTitleDefault from "UserProfileCardTitle.tsx";
import WidgetUtils from "../WidgetUtils.tsx";
import useGameCoverLayoutDefault from "useGameCoverLayout.tsx";
import UserProfileWidgetGameCoverDefault from "UserProfileWidgetGameCover.tsx";
import UserProfileWidgetDraggableCard from "UserProfileWidgetDraggableCard.tsx";
import getSortableReorderIndices from "getSortableReorderIndices.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import useApplicationWidgetLayoutRendererPropsDefault from "../../application_widget/hooks/useApplicationWidgetLayoutRendererProps.tsx";
import UserProfileApplicationWidgetIconDefault from "UserProfileApplicationWidgetIcon.tsx";
import BoardWidgetUtils from "BoardWidgetUtils.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const UserProfileWidgetDraggableCardDefault = UserProfileWidgetDraggableCard;

require = fn;
function CompactGameWidgetContent(userId) {
  userId = userId.userId;
  const widget = userId.widget;
  ({ columns, coverWidth } = userId);
  items = [widget];
  let memo = noop.useMemo(() => WidgetUtils.getUniqueWidgetGames(widget), items);
  if (0 === memo.length) {
    const obj2 = { widgetType: widget.type };
    let tmp10 = closure_7(widget(coverWidth[8]), obj2);
  } else {
    tmp10 = null;
    if (userId.isMeasured) {
      let tmp3 = widget;
      let obj = coverWidth;
      if (widgetShowsGameDetails(widget.type)) {
        tmp3 = tmp3(obj[9]);
        obj = { userId, game: null, coverWidth: null, compact: true, disableInteraction: true };
        memo = memo[0];
        obj.game = memo;
        obj.coverWidth = coverWidth;
        let tmp2Result = closure_7(tmp3, obj);
      } else {
        const obj3 = {
          games: memo.slice(0, columns),
          columns,
          renderCover(game) {
            return metroImportDefault(
              UserProfileWidgetGameCoverDefault,
              { userId, game, coverWidth, disableInteraction: true },
              game.gameId,
            );
          },
          disableInteraction: true,
        };
        tmp2Result = closure_7(tmp3(obj[10]), obj3);
        const tmp3Result = tmp3(obj[10]);
      }
    }
  }
  return tmp10;
}
function CompactGameWidget(userId) {
  const widget = userId.widget;
  const tmp2 = useGameCoverLayoutDefault();
  const obj = { ref: tmp2.ref, onLayout: tmp2.onLayout, style: closure_9().gameWidget, children: null };
  ({ isMeasured, columns, coverWidth } = tmp2);
  const obj2 = { title: null };
  const tmp = closure_9();
  const tmp3 = UserProfileCardTitleDefault;
  obj2.title = WidgetUtils.getWidgetTitle(widget);
  items = [
    metroImportDefault(tmp3, obj2),
    metroImportDefault(CompactGameWidgetContent, { userId: userId.userId, widget, isMeasured, columns, coverWidth }),
  ];
  obj.children = items;
  return React5(View, obj);
}
function CompactApplicationWidget(widget) {
  widget = widget.widget;
  let locale;
  const getOrFetchApplication = locale(7575).useGetOrFetchApplication(widget.applicationId);
  const tmp5 = useApplicationWidgetLayoutRendererPropsDefault(widget.userId, widget.applicationId);
  locale = tmp5.locale;
  [][0] = locale;
  ({ surfaceConfigs, resolutionContext } = tmp5);
  if (null == getOrFetchApplication) {
    return null;
  } else {
    const obj2 = { title: getOrFetchApplication.name, leadingIcon: null };
    const obj3 = { application: getOrFetchApplication };
    obj2.leadingIcon = closure_7(UserProfileApplicationWidgetIconDefault, obj3);
    const tmp11 = closure_7(UserProfileCardTitleDefault, obj2);
    const tmp12 = surfaceConfigs[tmp(undefined, 14792).ApplicationWidgetConfigSurface.WIDGET_TOP];
    const tmp4Result = UserProfileCardTitleDefault;
    let layout;
    if (tmp12 != null) {
      layout = tmp12.layout;
    }
    const obj4 = {
      layoutName: layout,
      header: tmp11,
      topConfig: tmp12,
      resolveFieldValue: null,
      numberFormat: null,
      compact: true,
      disableInteraction: true,
    };
    const tmpResult = tmp(14750);
    obj4.resolveFieldValue = tmp(14753).bindResolveFieldValue(resolutionContext);
    obj4.numberFormat = tmp6;
    let renderTopLayoutResult = tmpResult.renderTopLayout(obj4);
    if (renderTopLayoutResult == null) {
      renderTopLayoutResult = tmp11;
    }
    return renderTopLayoutResult;
  }
  const obj = locale(7575);
}
const View = fn(17).View;
const widgetShowsGameDetails = fn(7753).widgetShowsGameDetails;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5154);
let obj = { gameWidget: { gap: nativeDefault.space.PX_12 } };
let closure_9 = createStyles.createStyles(obj);
let closure_13 = noop.memo(function CompactWidgetRenderer(arg0) {
  ({ userId, widget } = arg0);
  if (obj.isGameWidget(widget)) {
    const obj2 = { userId, widget };
    let tmpResult = metroImportDefault(CompactGameWidget, obj2);
  } else {
    const obj3 = { userId, widget };
    tmpResult = metroImportDefault(CompactApplicationWidget, obj3);
  }
  return tmpResult;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetReorderActionSheet.tsx");

export default function UserProfileWidgetReorderActionSheet(returnFocusRef) {
  let stateFromStores;
  let memo;
  items = [AuthenticationStore];
  stateFromStores = stateFromStores(memo[21]).useStateFromStores(items, () => id.getId());
  let obj = stateFromStores(memo[21]);
  const boardWidgets = stateFromStores(memo[22]).useBoardWidgets(stateFromStores);
  const items1 = [boardWidgets];
  memo = noop.useMemo(() => boardWidgets.map((getUniqueKey) => getUniqueKey.getUniqueKey()), items1);
  const items2 = [boardWidgets, stateFromStores];
  const items3 = [memo];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    const found = boardWidgets.find((getUniqueKey) => getUniqueKey.getUniqueKey() === closure_0);
    let tmp2 = null;
    if (null != found) {
      const obj = { children: null };
      const obj2 = { userId: stateFromStores, widget: found };
      obj.children = metroImportDefault(closure_13, obj2);
      tmp2 = metroImportDefault(UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase, obj);
    }
    return tmp2;
  }, items2);
  const callback1 = noop.useCallback((canceled) => {
    const sortableReorderIndices = getSortableReorderIndices.getSortableReorderIndices(memo, canceled);
    if (null != sortableReorderIndices) {
      BoardWidgetUtils.reorderBoardWidgets(sortableReorderIndices.dragIndex, sortableReorderIndices.dropIndex);
      const tmpResult = BoardWidgetUtils;
    }
  }, items3);
  const obj3 = {
    dismissAccessibilityLabel: null,
    returnFocusRef: null,
    renderDragPreview: null,
    onDragEnd: null,
    children: null,
  };
  let obj2 = stateFromStores(memo[22]);
  const intl = stateFromStores(memo[27]).intl;
  obj3.dismissAccessibilityLabel = intl.string(stateFromStores(memo[27]).t["+uBSeT"]);
  obj3.returnFocusRef = returnFocusRef.returnFocusRef;
  obj3.renderDragPreview = callback;
  obj3.onDragEnd = callback1;
  obj3.children = boardWidgets.map((getUniqueKey) => {
    const obj = {
      id: getUniqueKey.getUniqueKey(),
      children: metroImportDefault(closure_13, { userId: stateFromStores, widget: getUniqueKey }),
    };
    return metroImportDefault(UserProfileWidgetDraggableCardDefault, obj, getUniqueKey.getUniqueKey());
  });
  return closure_7(boardWidgets(memo[26]), obj3);
}
