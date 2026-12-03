// === Module 1505: Link ===

// Module 1505 (Link)
import _mod1602 from "module_1602" /* 1602 */;
import _mod1603 from "module_1603" /* 1603 */;
import get_options from "get options" /* 1604 */;
import _mod1606 from "module_1606" /* 1606 */;
import _mod1607 from "module_1607" /* 1607 */;
import DefaultTheme from "DefaultTheme" /* 1608 */;
import _mod1615 from "module_1615" /* 1615 */;
import _mod1616 from "module_1616" /* 1616 */;
import clone from "clone" /* 1617 */;
import ServerContainer from "ServerContainer" /* 1619 */;
import DarkTheme from "DarkTheme" /* 1621 */;
import _mod1622 from "module_1622" /* 1622 */;
import _mod1623 from "module_1623" /* 1623 */;
import _mod1624 from "module_1624" /* 1624 */;
import _mod1625 from "module_1625" /* 1625 */;
import _mod1626 from "module_1626" /* 1626 */;

const require = globalThis.__r;

for (const key10013 in require("module_1506")) {
  arg5[key10013] = require("module_1506")[key10013];
  continue;
}
for (const key10017 in require("BaseNavigationContainer")) {
  arg5[key10017] = require("BaseNavigationContainer")[key10017];
  continue;
}

export const createStandardNavigationFactories = _mod1602.createStandardNavigationFactories;
export const createStaticNavigation = _mod1606.createStaticNavigation;
export const Link = _mod1616.Link;
export const LinkingContext = get_options.LinkingContext;
export const LocaleDirContext = _mod1615.LocaleDirContext;
export const NavigationContainer = _mod1607.NavigationContainer;
export const ServerContainer = ServerContainer.ServerContainer;
export const DarkTheme = DarkTheme.DarkTheme;
export const DefaultTheme = DefaultTheme.DefaultTheme;
export const UNSTABLE_UnhandledLinkingContext = _mod1622.UnhandledLinkingContext;
export const useLinkBuilder = _mod1603.useLinkBuilder;
export const useLinkProps = clone.useLinkProps;
export const useLinkTo = _mod1623.useLinkTo;
export const useLocale = _mod1624.useLocale;
export const useRoutePath = _mod1625.useRoutePath;
export const useScrollToTop = _mod1626.useScrollToTop;