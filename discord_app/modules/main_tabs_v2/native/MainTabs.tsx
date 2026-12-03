// discord_app/modules/main_tabs_v2/native/MainTabs.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import native from "../../../../discord_common/js/packages/design/native.tsx";
import useColorThemeBackgroundDefault from "../../client_themes/native/useColorThemeBackground.tsx";
import useToken from "../../../design/tokens/native/useToken.tsx";
import useActiveTheme from "../../client_themes/native/useActiveTheme.tsx";
import ThemedGradientDefault from "../../client_themes/native/ThemedGradient.tsx";
import useAppFrameDefault from "useAppFrame.tsx";
import MainTabsNavigatorPanelDefault from "panels/MainTabsNavigatorPanel.tsx";
import AccountSwitcherRailDefault from "../../multi_account/native/AccountSwitcherRail.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const GUILD_LIST_WIDTH = fn(17903).GUILD_LIST_WIDTH;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5151);
let closure_8 = createStyles.createStyles((paddingLeft, paddingRight, top, marginTop) => {
  const obj = {
    container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, paddingLeft, paddingRight },
    content: { flex: 1 },
    edgeToEdgeContent: { marginTop: -marginTop, paddingTop: marginTop },
    gradient: { top: marginTop },
    gapCover: null,
    frameBorderClip: null,
    frameBorderOffset: null,
  };
  const rect = {
    position: "absolute",
    top: 0,
    left: GUILD_LIST_WIDTH,
    right: -marginTop,
    height: nativeDefault.radii.md + marginTop,
    borderTopWidth: marginTop,
    borderRightWidth: marginTop,
    borderTopRightRadius: nativeDefault.radii.md + marginTop,
    borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  };
  obj.gapCover = rect;
  const obj3 = {};
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  obj3.top = marginTop + top;
  obj3.left = undefined;
  obj3.width = nativeDefault.radii.md;
  obj3.overflow = "hidden";
  obj.frameBorderClip = obj3;
  obj.frameBorderOffset = { top: -top };
  return obj;
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/MainTabs.tsx");

export default noop.memo(function MainTabs() {
  const tmp3 = useColorThemeBackgroundDefault();
  const isCustomThemeActive = useActiveTheme.useIsCustomThemeActive();
  const tmp5 = useAppFrameDefault();
  ({ left, right } = tmp5.insets);
  ({ topGap, styles } = tmp5);
  const tmp6 = closure_8(
    left,
    right,
    useToken.useToken(nativeDefault.modules.mobile.CHANNEL_DRAWER_DIVIDER_WIDTH),
    topGap,
  );
  const obj3 = { style: null, children: null };
  items = [tmp6.container, styles.container];
  obj3.style = items;
  const obj4 = { gradient: tmp3, children: null };
  if (left > 0) {
    let tmp10 = null;
    if (!tmp7) {
      tmp10 = timestampProducer(ThemedGradientDefault, { absolute: true, mix: true });
    }
  } else {
    tmp10 = null;
  }
  const items1 = [tmp10];
  const items2 = [tmp6.content, styles.content];
  let edgeToEdgeContent;
  if (topGap > 0) {
    edgeToEdgeContent = tmp6.edgeToEdgeContent;
  }
  const obj5 = { style: items2, children: null };
  items2[2] = edgeToEdgeContent;
  const items3 = [
    timestampProducer(ThemedGradientDefault, {
      absolute: true,
      mix: isCustomThemeActive,
      componentStyles: tmp6.gradient,
    }),
    ,
    ,
  ];
  const obj7 = {
    style: null,
    children: timestampProducer(MainTabsNavigatorPanelDefault, { showHeaderGradient: null == styles.container }),
  };
  const items4 = [tmp6.content, styles.body];
  obj7.style = items4;
  items3[1] = timestampProducer(React4, obj7);
  let tmp13Result = null;
  if (topGap > 0) {
    const obj9 = { style: tmp6.gapCover, pointerEvents: "none" };
    tmp13Result = timestampProducer(React4, obj9);
  }
  items3[2] = tmp13Result;
  let tmp13Result3 = null;
  if (null != styles.container) {
    const obj10 = { style: tmp6.frameBorderClip, pointerEvents: "none", children: null };
    const obj11 = { style: null };
    const items5 = [styles.border, tmp6.frameBorderOffset];
    obj11.style = items5;
    obj10.children = timestampProducer(React4, obj11);
    tmp13Result3 = timestampProducer(React4, obj10);
  }
  items3[3] = tmp13Result3;
  obj5.children = items3;
  items1[1] = metroImportDefault(React4, obj5);
  obj4.children = items1;
  const items6 = [metroImportDefault(native.ThemeContextProvider, obj4)];
  let tmp13Result4 = null;
  if (null != styles.container) {
    tmp13Result4 = timestampProducer(AccountSwitcherRailDefault, {});
  }
  items6[1] = tmp13Result4;
  obj3.children = items6;
  return metroImportDefault(React4, obj3);
});
