// === Module 19021: GuildsBarWaterwheelsButton ===

// Module 19021 (GuildsBarWaterwheelsButton)
import initialize from "initialize" /* 504 */;
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1114 */;
import _modDef2710 from "module_2710" /* 2710 */;
import useToken from "useToken" /* 5818 */;
import Text_Text from "Text/Text" /* 5827 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 15585 */;
import CompassIcon from "CompassIcon" /* 18108 */;
import GuildsBarAnimatedItemWrapper from "GuildsBarAnimatedItemWrapper" /* 18965 */;
import HomeDrawerShared from "HomeDrawerShared" /* 18977 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 18980 */;
import GuildsBarSeparatorDefault from "GuildsBarSeparator" /* 19014 */;
import noop from "module_19" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;

const GuildsBarAnimatedItemWrapperDefault = GuildsBarAnimatedItemWrapper;

require = fn;
function GuildsBarWaterwheelsExpandedChildren() {
  const obj = { title: null, subtitle: null };
  const obj2 = { variant: "body-md/medium", color: "text-default", children: null };
  const intl = util.intl;
  obj2.children = intl.string(_modDef2710.zFl2A4);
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
const createStyles = fn(5299);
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
  const items1 = [metroImportDefault(GuildsBarSeparatorDefault, {}), ];
  const obj5 = { selected: stateFromStores, circle: false, unread: false, styles: guildsBarAnimatedWrapperStyles, overState: "y", config: memo, label: null, expandedChildren: false, children: null };
  const intl = util.intl;
  obj5.label = intl.string(_modDef2710.zFl2A4);
  obj5.expandedChildren = metroImportDefault(GuildsBarWaterwheelsExpandedChildren, {});
  colors = nativeDefault.colors;
  obj5.children = metroImportDefault(CompassIcon.CompassIcon, { size: "md", color: stateFromStores ? colors.WHITE : colors.MOBILE_GUILDBAR_ICON_DEFAULT });
  items1[1] = metroImportDefault(GuildsBarAnimatedItemWrapperDefault, obj5);
  obj4.children = items1;
  return React5(View, obj4);
});