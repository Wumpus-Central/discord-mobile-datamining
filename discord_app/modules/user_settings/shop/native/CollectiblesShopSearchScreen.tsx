// discord_app/modules/user_settings/shop/native/CollectiblesShopSearchScreen.tsx
import Link from "../../../../../_runtime/01507_Link.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_settings/shop/native/CollectiblesShopSearchScreen.tsx");

export default function _default() {
  nativeStackNavigation = nativeStackNavigation(isMobileShopSearchEnabled[2]).useNativeStackNavigation();
  const obj = nativeStackNavigation(isMobileShopSearchEnabled[2]);
  const tmp = isMobileShopSearchEnabled;
  const settingNavigationRoute = nativeStackNavigation(isMobileShopSearchEnabled[3]).useSettingNavigationRoute();
  let obj2 = nativeStackNavigation(isMobileShopSearchEnabled[3]);
  isMobileShopSearchEnabled = nativeStackNavigation(isMobileShopSearchEnabled[4]).useIsMobileShopSearchEnabled(
    "collectibles_shop_search_screen",
    { autoTrackExposure: false },
  );
  items = [isMobileShopSearchEnabled, nativeStackNavigation, settingNavigationRoute.key];
  const effect = noop.useEffect(() => {
    if (!isMobileShopSearchEnabled) {
      state = nativeStackNavigation.getState();
      const routes = state.routes;
      const found = routes.filter((key) => key.key !== key.key);
      if (found.length !== state.routes.length) {
        if (0 !== found.length) {
          const CommonActions = Link.CommonActions;
          const obj2 = {};
          const merged = Object.assign(state);
          obj2.routes = found;
          obj2.index = found.length - 1;
          nativeStackNavigation.dispatch(CommonActions.reset(obj2));
        } else {
          nativeStackNavigation.goBack();
        }
      }
    }
  }, items);
  const items1 = [nativeStackNavigation];
  const layoutEffect = noop.useLayoutEffect(() => {
    nativeStackNavigation.setOptions({ headerShown: false });
  }, items1);
  let tmp7 = null;
  if (isMobileShopSearchEnabled) {
    tmp7 = jsx(settingNavigationRoute(tmp[6]), {});
  }
  return tmp7;
}
