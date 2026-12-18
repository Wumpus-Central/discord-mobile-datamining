// === Module 16810: ThemedStatusBar ===

// Module 16810 (ThemedStatusBar)
import initialize from "initialize" /* 504 */;
import AppEntryKeyContext from "AppEntryKeyContext" /* 1505 */;
import shared from "shared" /* 5334 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import StatusBarDefault from "StatusBar" /* 10045 */;
import useGlobalStatusIndicatorState from "useGlobalStatusIndicatorState" /* 14555 */;
import noop from "module_19" /* 19 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/status_bar/native/components/ThemedStatusBar.tsx");

export default function ThemedStatusBar() {
  const appEntryKey = AppEntryKeyContext.useAppEntryKey();
  items = [AuthenticationStore];
  const stateFromStores = initialize.useStateFromStores(items, () => authenticated.isAuthenticated());
  const isModalOpen = NavigationRouteUtils.useIsModalOpen();
  const items1 = [ThemeStore];
  const stateFromStores1 = initialize.useStateFromStores(items1, () => shared.isThemeDark(theme.theme));
  const globalStatusIndicatorState = useGlobalStatusIndicatorState.useGlobalStatusIndicatorState();
  let str = "dark-content";
  if (stateFromStores1) {
    str = "light-content";
  }
  let barStyle = str;
  if ("share" !== appEntryKey) {
    let str2 = "light-content";
    let str3 = "light-content";
    if (stateFromStores) {
      let tmp8 = str;
      if (!isModalOpen) {
        if (!globalStatusIndicatorState.isVisible) {
          str2 = str;
        }
        tmp8 = str2;
      }
      str3 = tmp8;
    }
    barStyle = str3;
  }
  return jsx(StatusBarDefault, { barStyle });
};