// discord_app/modules/guilds_bar/native/GuildsBarPendingGuildFolder.tsx
import usePendingFolderGuildIdsDefault from "../usePendingFolderGuildIds.tsx";
import GuildsBarFolderMenuItems from "GuildsBarFolderMenuItems.tsx";
import GuildsBarAnimatedItemWrapperDefault from "GuildsBarAnimatedItemWrapper.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import SelectedGuildStore from "../../../stores/SelectedGuildStore.tsx";

require = fn;
const EMPTY_STRING_SNOWFLAKE_ID = fn(1071).EMPTY_STRING_SNOWFLAKE_ID;
const jsx = fn(21).jsx;
const size = fn(2);
let result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBarPendingGuildFolder.tsx");

export default noop.memo(function GuildsBarPendingGuildFolder(id) {
  id = id.id;
  ({ expanded, childNodes } = id);
  let obj = id(18525);
  importDefault = usePendingFolderGuildIdsDefault();
  const guildsBarAnimatedWrapperStyles = id(18525).useGuildsBarAnimatedWrapperStyles({
    disableSelectedColor: true,
    disableBGColor: false,
  });
  items = [SelectedGuildStore];
  const items1 = [id];
  const stateFromStores = id(504).useStateFromStores(items, () => {
    let guildId = SelectedGuildStore.getGuildId();
    if (guildId == null) {
      guildId = EMPTY_STRING_SNOWFLAKE_ID;
    }
    return closure_1.includes(guildId);
  });
  const memo = noop.useMemo(() => {
    const guildFolderMenuItems = GuildsBarFolderMenuItems.getGuildFolderMenuItems(id);
    return {
      accessibilityActions: guildFolderMenuItems.map((label) => ({ name: label.label, label: label.label })),
      onAccessibilityAction(arg0) {
        const nativeEvent = arg0;
        const found = guildFolderMenuItems.find((label) => label.label === nativeEvent.nativeEvent.actionName);
        if (found != null) {
          const action = found.action;
          if (action != null) {
            action();
          }
        }
      },
    };
  }, items1);
  ({ accessibilityActions, onAccessibilityAction } = memo);
  const obj2 = id(504);
  const items2 = [id];
  const sharedValue = id(1658).useSharedValue("" + id);
  const memo1 = noop.useMemo(
    () => ({
      onPress() {
        const result = id(5619).triggerHapticFeedback(id(5619).HapticFeedbackTypes.IMPACT_LIGHT);
        const obj = id(5619);
        const result1 = closure_1(6580).toggleGuildFolderExpand(closure_1_0);
      },
    }),
    items2,
  );
  const obj4 = {
    id: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    selected: null,
    unread: false,
    circle: false,
    styles: null,
    label: null,
    sharedId: null,
    cutouts: "JSON",
    overState: "Array",
    preventClipping:
      "M99.2224 67.095C103.136 67.095 106.31 63.8872 106.31 59.9303C106.31 55.9734 103.136 52.7656 99.2224 52.7656C95.3082 52.7656 92.1351 55.9734 92.1351 59.9303C92.1351 63.8872 95.3082 67.095 99.2224 67.095Z",
    config: "white",
    externalChildren: null,
    children: null,
  };
  const obj3 = id(1658);
  obj4.id = "" + id;
  obj4.accessibilityActions = accessibilityActions;
  obj4.onAccessibilityAction = onAccessibilityAction;
  obj4.selected = stateFromStores;
  obj4.styles = guildsBarAnimatedWrapperStyles;
  const intl = id(1113).intl;
  obj4.label = intl.string(id(1113).t["scsU+l"]);
  obj4.sharedId = sharedValue;
  obj4.config = memo1;
  let tmp8Result = null;
  if (expanded) {
    const obj5 = { folderId: id, totalItems: childNodes.length };
    tmp8Result = jsx(tmp(18524).GuildsBarGuildFolderBG, { folderId: id, totalItems: childNodes.length });
  }
  obj4.externalChildren = tmp8Result;
  obj4.children = jsx(id(14996).HourglassIcon, {});
  return jsx(GuildsBarAnimatedItemWrapperDefault, {
    id: null,
    accessibilityActions: null,
    onAccessibilityAction: null,
    selected: null,
    unread: false,
    circle: false,
    styles: null,
    label: null,
    sharedId: null,
    cutouts: "JSON",
    overState: "Array",
    preventClipping:
      "M99.2224 67.095C103.136 67.095 106.31 63.8872 106.31 59.9303C106.31 55.9734 103.136 52.7656 99.2224 52.7656C95.3082 52.7656 92.1351 55.9734 92.1351 59.9303C92.1351 63.8872 95.3082 67.095 99.2224 67.095Z",
    config: "white",
    externalChildren: null,
    children: null,
  });
});
