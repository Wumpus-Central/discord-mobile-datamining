// === Module 1509: Link ===

// Module 1509 (Link)
import _mod1606 from "module_1606" /* 1606 */;
import _mod1607 from "module_1607" /* 1607 */;
import get_options from "get options" /* 1608 */;
import _mod1610 from "module_1610" /* 1610 */;
import _mod1611 from "module_1611" /* 1611 */;
import DefaultTheme from "DefaultTheme" /* 1612 */;
import _mod1619 from "module_1619" /* 1619 */;
import _mod1620 from "module_1620" /* 1620 */;
import clone from "clone" /* 1621 */;
import ServerContainer from "ServerContainer" /* 1623 */;
import DarkTheme from "DarkTheme" /* 1625 */;
import _mod1626 from "module_1626" /* 1626 */;
import _mod1627 from "module_1627" /* 1627 */;
import _mod1628 from "module_1628" /* 1628 */;
import _mod1629 from "module_1629" /* 1629 */;
import _mod1630 from "module_1630" /* 1630 */;

const require = globalThis.__r;

for (const key10013 in require("module_1510")) {
  arg5[key10013] = require("module_1510")[key10013];
  continue;
}
for (const key10017 in require("BaseNavigationContainer")) {
  arg5[key10017] = require("BaseNavigationContainer")[key10017];
  continue;
}

export const createStandardNavigationFactories = _mod1606.createStandardNavigationFactories;
export const createStaticNavigation = _mod1610.createStaticNavigation;
export const Link = _mod1620.Link;
export const LinkingContext = get_options.LinkingContext;
export const LocaleDirContext = _mod1619.LocaleDirContext;
export const NavigationContainer = _mod1611.NavigationContainer;
export const ServerContainer = ServerContainer.ServerContainer;
export const DarkTheme = DarkTheme.DarkTheme;
export const DefaultTheme = DefaultTheme.DefaultTheme;
export const UNSTABLE_UnhandledLinkingContext = _mod1626.UnhandledLinkingContext;
export const useLinkBuilder = _mod1607.useLinkBuilder;
export const useLinkProps = clone.useLinkProps;
export const useLinkTo = _mod1627.useLinkTo;
export const useLocale = _mod1628.useLocale;
export const useRoutePath = _mod1629.useRoutePath;
export const useScrollToTop = _mod1630.useScrollToTop;