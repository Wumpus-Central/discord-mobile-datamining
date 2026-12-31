// discord_app/modules/guilds_bar/native/GuildsBarWaterwheelsButton.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2773 from "../../waterwheels/Waterwheels.messages.js";
import useToken from "../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import CompassIcon from "../../../design/components/Icon/native/redesign/generated/CompassIcon.tsx";
import WaterwheelsDiscoverNavigation from "../../waterwheels/discover/native/WaterwheelsDiscoverNavigation.tsx";
import GuildsBarAnimatedItemWrapper from "GuildsBarAnimatedItemWrapper.tsx";
import HomeDrawerShared from "../../home_drawer/native/HomeDrawerShared.tsx";
import trackNavButtonClickedDefault from "../../main_tabs_v2/native/utils/trackNavButtonClicked.tsx";
import GuildsBarSeparatorDefault from "GuildsBarSeparator.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import SelectedGuildStore from "../../../stores/SelectedGuildStore.tsx";

const GuildsBarAnimatedItemWrapperDefault = GuildsBarAnimatedItemWrapper;

require = fn;
function GuildsBarWaterwheelsExpandedChildren() {
  const obj = { title: null, subtitle: null };
  const obj2 = { variant: "body-md/medium", color: "text-default", children: null };
  const intl = util.intl;
  obj2.children = intl.string(_modDef2773.zFl2A4);
  obj.title = metroImportDefault(Text_Text.Text, obj2);
  return metroImportDefault(HomeDrawerShared.HomeDrawerSharedItem, obj);
}
function handleWaterwheelsPress() {
  const obj = { location: AnalyticsLocationDefault.GUILDS_LIST, button: "discover" };
  trackNavButtonClickedDefault(obj);
  const waterwheelsDiscoverFromGuildsBar = WaterwheelsDiscoverNavigation.selectWaterwheelsDiscoverFromGuildsBar();
}
const View = fn(17).View;
const WATERWHEELS = fn(1071).WATERWHEELS;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let closure_9 = createStyles.createStyles((marginBottom) => {
  const obj = { stretch: { alignSelf: "stretch", marginBottom: -marginBottom } };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBarWaterwheelsButton.tsx");

export default noop.memo(function GuildsBarWaterwheelsButton() {
  const tmp = closure_9(useToken.useToken(nativeDefault.modules.mobile.GUILD_BAR_ITEM_PADDING));
  const guildsBarAnimatedWrapperStyles = GuildsBarAnimatedItemWrapper.useGuildsBarAnimatedWrapperStyles();
  items = [SelectedGuildStore];
  const stateFromStores = initialize.useStateFromStores(items, () => guildId.getGuildId() === WATERWHEELS);
  const obj4 = { style: tmp.stretch, children: null };
  const memo = noop.useMemo(() => ({ onPress }), []);
  const items1 = [metroImportDefault(GuildsBarSeparatorDefault, {})];
  const obj5 = {
    selected: stateFromStores,
    circle: false,
    unread: false,
    styles: guildsBarAnimatedWrapperStyles,
    overState: "Array",
    config: memo,
    label: null,
    expandedChildren: false,
    children: null,
  };
  const intl = util.intl;
  obj5.label = intl.string(_modDef2773.zFl2A4);
  obj5.expandedChildren = metroImportDefault(GuildsBarWaterwheelsExpandedChildren, {});
  colors = nativeDefault.colors;
  obj5.children = metroImportDefault(CompassIcon.CompassIcon, {
    size: "md",
    color: stateFromStores ? colors.WHITE : colors.MOBILE_GUILDBAR_ICON_DEFAULT,
  });
  items1[1] = metroImportDefault(GuildsBarAnimatedItemWrapperDefault, obj5);
  obj4.children = items1;
  return React5(View, obj4);
});
