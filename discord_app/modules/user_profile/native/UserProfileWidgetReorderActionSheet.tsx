// discord_app/modules/user_profile/native/UserProfileWidgetReorderActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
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
    let tmp10 = closure_7(widget(15021), obj2);
  } else {
    tmp10 = null;
    if (userId.isMeasured) {
      let tmp3 = widget;
      let obj = dependencyMap;
      if (widgetShowsGameDetails(widget.type)) {
        tmp3 = tmp3(14992);
        obj = { userId, game: null, coverWidth: null, compact: true, disableInteraction: true };
        memo = memo[0];
        obj.game = memo;
        obj.coverWidth = coverWidth;
        let tmp2Result = closure_7(tmp3, obj);
      } else {
        const obj3 = {
          games: memo.slice(0, columns),
          columns,
          coverWidth,
          renderCover(game) {
            return metroImportDefault(UserProfileWidgetGameCoverDefault, { userId, game, disableInteraction: true });
          },
          disableInteraction: true,
        };
        tmp2Result = closure_7(tmp3(15024), obj3);
        const tmp3Result = tmp3(15024);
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
  const getOrFetchApplication = locale(7672).useGetOrFetchApplication(widget.applicationId);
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
    const tmp12 = surfaceConfigs[tmp(undefined, 15071).ApplicationWidgetConfigSurface.WIDGET_TOP];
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
    const tmpResult = tmp(15029);
    obj4.resolveFieldValue = tmp(15032).bindResolveFieldValue(resolutionContext);
    obj4.numberFormat = tmp6;
    let renderTopLayoutResult = tmpResult.renderTopLayout(obj4);
    if (renderTopLayoutResult == null) {
      renderTopLayoutResult = tmp11;
    }
    return renderTopLayoutResult;
  }
  const obj = locale(7672);
}
function getWidgetMovedAnnouncement(from, to) {
  const intl = util.intl;
  return intl.formatToPlainString(util.t["FkWR/p"], { from, to });
}
function CustomDragAndDropWidgetReorderActionSheet(currentUserId) {
  currentUserId = currentUserId.currentUserId;
  const widgets = currentUserId.widgets;
  let memo;
  ({ widgetKeys, returnFocusRef } = currentUserId);
  const animatedRef = currentUserId(memo[22]).useAnimatedRef();
  items = [widgets];
  memo = noop.useMemo(
    () =>
      new Map(
        widgets.map((getUniqueKey) => {
          items = [getUniqueKey.getUniqueKey(), getUniqueKey];
          return items;
        }),
      ),
    items,
  );
  const items1 = [memo, currentUserId];
  const callback = noop.useCallback((arg0, handleGesture) => {
    value = memo.get(arg0);
    let tmp2 = null;
    if (null != value) {
      const obj = { handleGesture, children: null };
      const obj2 = { userId: currentUserId, widget: value };
      obj.children = metroImportDefault(closure_13, obj2);
      tmp2 = metroImportDefault(UserProfileWidgetDraggableCard.UserProfileWidgetHandleDraggableCard, obj);
    }
    return tmp2;
  }, items1);
  let obj2 = { dismissAccessibilityLabel: null, returnFocusRef: null, scrollRef: null, children: null };
  let obj = currentUserId(memo[22]);
  const intl = currentUserId(memo[21]).intl;
  obj2.dismissAccessibilityLabel = intl.string(currentUserId(memo[21]).t["+uBSeT"]);
  obj2.returnFocusRef = returnFocusRef;
  obj2.scrollRef = animatedRef;
  const obj3 = { userId: currentUserId, variant: null };
  const tmp4 = widgets(memo[24]);
  obj3.variant = currentUserId(memo[25]).ClipsWidgetNoticeVariant.REORDER;
  const items2 = [closure_7(widgets(memo[25]), obj3)];
  const obj4 = {
    ids: widgetKeys,
    gap: null,
    scrollRef: null,
    onMove: null,
    getMovedAnnouncement: null,
    renderItem: null,
  };
  const tmp5 = widgets(memo[25]);
  obj4.gap = widgets(memo[6]).space.PX_16;
  obj4.scrollRef = animatedRef;
  obj4.onMove = currentUserId(memo[27]).reorderBoardWidgets;
  obj4.getMovedAnnouncement = getWidgetMovedAnnouncement;
  obj4.renderItem = callback;
  items2[1] = closure_7(widgets(memo[26]), obj4);
  obj2.children = items2;
  return closure_8(tmp4, obj2);
}
function ManaDragAndDropWidgetReorderActionSheet(currentUserId) {
  currentUserId = currentUserId.currentUserId;
  const widgets = currentUserId.widgets;
  const widgetKeys = currentUserId.widgetKeys;
  items = [widgets, currentUserId];
  const items1 = [widgetKeys];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    const found = widgets.find((getUniqueKey) => getUniqueKey.getUniqueKey() === closure_0);
    let tmp2 = null;
    if (null != found) {
      const obj = { isPreview: true, children: null };
      const obj2 = { userId: currentUserId, widget: found };
      obj.children = metroImportDefault(closure_13, obj2);
      tmp2 = metroImportDefault(UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase, obj);
    }
    return tmp2;
  }, items);
  const callback1 = noop.useCallback((canceled) => {
    const sortableReorderIndices = getSortableReorderIndices.getSortableReorderIndices(widgetKeys, canceled);
    if (null != sortableReorderIndices) {
      BoardWidgetUtils.reorderBoardWidgets(sortableReorderIndices.dragIndex, sortableReorderIndices.dropIndex);
      const tmpResult = BoardWidgetUtils;
    }
  }, items1);
  let obj = {
    dismissAccessibilityLabel: null,
    returnFocusRef: null,
    renderDragPreview: null,
    onDragEnd: null,
    children: null,
  };
  const intl = currentUserId(widgetKeys[21]).intl;
  obj.dismissAccessibilityLabel = intl.string(currentUserId(widgetKeys[21]).t["+uBSeT"]);
  obj.returnFocusRef = currentUserId.returnFocusRef;
  obj.renderDragPreview = callback;
  obj.onDragEnd = callback1;
  let obj2 = { userId: currentUserId, variant: null };
  const tmp3 = widgets(widgetKeys[29]);
  obj2.variant = currentUserId(widgetKeys[25]).ClipsWidgetNoticeVariant.REORDER;
  const items2 = [
    closure_7(widgets(widgetKeys[25]), obj2),
    widgets.map((getUniqueKey) => {
      const obj = { id: getUniqueKey.getUniqueKey(), accessibilityLabel: null, children: null };
      const tmp = UserProfileWidgetDraggableCardDefault;
      obj.accessibilityLabel = WidgetUtils.getWidgetTitle(getUniqueKey);
      obj.children = metroImportDefault(closure_13, { userId: currentUserId, widget: getUniqueKey });
      return metroImportDefault(tmp, obj, getUniqueKey.getUniqueKey());
    }),
  ];
  obj.children = items2;
  return closure_8(tmp3, obj);
}
const View = fn(17).View;
const widgetShowsGameDetails = fn(7850).widgetShowsGameDetails;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5242);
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
  let widgets;
  items = [AuthenticationStore];
  const currentUserId = widgets(504).useStateFromStores(items, () => id.getId());
  const obj = widgets(504);
  widgets = widgets(15096).useBoardWidgets(currentUserId);
  const items1 = [widgets];
  const widgetKeys = noop.useMemo(() => widgets.map((getUniqueKey) => getUniqueKey.getUniqueKey()), items1);
  const obj2 = widgets(15096);
  return closure_7(
    widgets(15017).useIsMobileWidgetManaDragAndDropEnabled("UserProfileWidgetReorderActionSheet")
      ? ManaDragAndDropWidgetReorderActionSheet
      : CustomDragAndDropWidgetReorderActionSheet,
    { currentUserId, widgets, widgetKeys, returnFocusRef: returnFocusRef.returnFocusRef },
  );
}
