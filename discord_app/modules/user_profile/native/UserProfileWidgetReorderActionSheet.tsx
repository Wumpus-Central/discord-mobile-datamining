// discord_app/modules/user_profile/native/UserProfileWidgetReorderActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import UserProfileCardTitleDefault from "UserProfileCardTitle.tsx";
import WidgetUtils from "../WidgetUtils.tsx";
import useGameCoverLayoutDefault from "useGameCoverLayout.tsx";
import UserProfileWidgetDraggableCardDefault from "UserProfileWidgetDraggableCard.tsx";
import UserProfileWidgetGameCoverDefault from "UserProfileWidgetGameCover.tsx";
import UserProfileReorderActionSheetDefault from "UserProfileReorderActionSheet.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import useApplicationWidgetLayoutRendererPropsDefault from "../../application_widget/hooks/useApplicationWidgetLayoutRendererProps.tsx";
import UserProfileApplicationWidgetIconDefault from "UserProfileApplicationWidgetIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

require = fn;
function CompactGameWidgetContent(userId) {
  userId = userId.userId;
  const widget = userId.widget;
  ({ columns, coverWidth } = userId);
  items = [widget];
  let memo = noop.useMemo(() => WidgetUtils.getUniqueWidgetGames(widget), items);
  if (0 === memo.length) {
    const obj2 = { widgetType: widget.type };
    let tmp10 = jsx(widget(coverWidth[8]), { widgetType: widget.type });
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
        let tmp2Result = <tmp3 userId={userId} game={null} coverWidth={null} compact disableInteraction />;
      } else {
        const obj3 = {
          games: memo.slice(0, columns),
          columns,
          renderCover(game) {
            return jsx(
              UserProfileWidgetGameCoverDefault,
              { userId, game, coverWidth, disableInteraction: true },
              game.gameId,
            );
          },
          disableInteraction: true,
        };
        tmp2Result = jsx(tmp3(obj[10]), {
          games: memo.slice(0, columns),
          columns,
          renderCover(game) {
            return jsx(
              UserProfileWidgetGameCoverDefault,
              { userId, game, coverWidth, disableInteraction: true },
              game.gameId,
            );
          },
          disableInteraction: true,
        });
        const tmp3Result = tmp3(obj[10]);
      }
    }
  }
  return tmp10;
}
function CompactGameWidget(userId) {
  const widget = userId.widget;
  ({ ref, onLayout, isMeasured, columns, coverWidth } = useGameCoverLayoutDefault());
  const obj = { title: null, contentRef: null, onContentLayout: null, children: null };
  const tmp = useGameCoverLayoutDefault();
  obj.title = WidgetUtils.getWidgetTitle(widget);
  obj.contentRef = ref;
  obj.onContentLayout = onLayout;
  obj.children = (
    <CompactGameWidgetContent
      userId={userId.userId}
      widget={widget}
      isMeasured={isMeasured}
      columns={columns}
      coverWidth={coverWidth}
    />
  );
  return (
    <tmp2 title={null} contentRef={null} onContentLayout={null}>
      {null}
    </tmp2>
  );
}
function CompactApplicationWidget(widget) {
  widget = widget.widget;
  let locale;
  const getOrFetchApplication = locale(7572).useGetOrFetchApplication(widget.applicationId);
  const tmp5 = useApplicationWidgetLayoutRendererPropsDefault(widget.userId, widget.applicationId);
  locale = tmp5.locale;
  items = [locale];
  ({ surfaceConfigs, resolutionContext } = tmp5);
  const memo = noop.useMemo(
    () => resolvedValuesFromUserApplicationIdentityProfile.createCompactNumberFormat(locale),
    items,
  );
  const tmp8 = jsx(UserProfileApplicationWidgetIconDefault, { application: getOrFetchApplication });
  const tmp9 = surfaceConfigs[locale(undefined, 14749).ApplicationWidgetConfigSurface.WIDGET_TOP];
  let renderTopLayoutResult = null;
  if (null != getOrFetchApplication) {
    let layout;
    if (tmp9 != null) {
      layout = tmp9.layout;
    }
    const obj2 = {
      layoutName: layout,
      header: null,
      topConfig: null,
      resolveFieldValue: null,
      numberFormat: null,
      compact: true,
      disableInteraction: true,
    };
    const obj3 = { title: getOrFetchApplication.name, leadingIcon: tmp8 };
    obj2.header = jsx(UserProfileCardTitleDefault, { title: getOrFetchApplication.name, leadingIcon: tmp8 });
    obj2.topConfig = tmp9;
    const tmpResult = tmp(14707);
    obj2.resolveFieldValue = tmp(14710).bindResolveFieldValue(resolutionContext);
    obj2.numberFormat = memo;
    renderTopLayoutResult = tmpResult.renderTopLayout(obj2);
    const tmpResult2 = tmp(14710);
  }
  const obj = locale(7572);
  if (null == renderTopLayoutResult) {
    let name;
    if (getOrFetchApplication != null) {
      name = getOrFetchApplication.name;
    }
    const obj4 = { title: name, titleLeadingIcon: tmp8 };
    let obj5 = obj4;
  } else {
    obj5 = { children: renderTopLayoutResult };
  }
  return jsx(UserProfileWidgetDraggableCardDefault, obj5);
}
const View = fn(17).View;
const widgetShowsGameDetails = fn(7751).widgetShowsGameDetails;
const jsx = fn(21).jsx;
const createStyles = fn(5151);
let obj = { list: { gap: nativeDefault.space.PX_16 } };
let closure_8 = createStyles.createStyles(obj);
let closure_12 = noop.memo(function CompactWidgetRenderer(arg0) {
  ({ userId, widget } = arg0);
  if (obj.isGameWidget(widget)) {
    const obj2 = { userId, widget };
    let tmpResult = <CompactGameWidget userId={userId} widget={widget} />;
  } else {
    const obj3 = { userId, widget };
    tmpResult = <CompactApplicationWidget userId={userId} widget={widget} />;
  }
  return tmpResult;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetReorderActionSheet.tsx");

export default function UserProfileWidgetReorderActionSheet(returnFocusRef) {
  let stateFromStores;
  const tmp = closure_8();
  items = [AuthenticationStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => id.getId());
  const obj = stateFromStores(504);
  const boardWidgets = stateFromStores(14776).useBoardWidgets(stateFromStores);
  const obj3 = { dismissAccessibilityLabel: null, returnFocusRef: null, children: null };
  const obj2 = stateFromStores(14776);
  const intl = stateFromStores(1112).intl;
  obj3.dismissAccessibilityLabel = intl.string(stateFromStores(1112).t["+uBSeT"]);
  obj3.returnFocusRef = returnFocusRef.returnFocusRef;
  obj3.children = (
    <View accessibilityRole="list" style={tmp.list}>
      {boardWidgets.map((widget) => (
        <closure_12 key={widget.getUniqueKey()} userId={stateFromStores} widget={widget} />
      ))}
    </View>
  );
  return (
    <tmp3 dismissAccessibilityLabel={null} returnFocusRef={null}>
      {null}
    </tmp3>
  );
}
