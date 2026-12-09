// === Module 1507: Link ===

// Module 1507 (Link)
import _mod1604 from "module_1604" /* 1604 */;
import _mod1605 from "module_1605" /* 1605 */;
import get_options from "get options" /* 1606 */;
import _mod1608 from "module_1608" /* 1608 */;
import _mod1609 from "module_1609" /* 1609 */;
import DefaultTheme from "DefaultTheme" /* 1610 */;
import _mod1617 from "module_1617" /* 1617 */;
import _mod1618 from "module_1618" /* 1618 */;
import clone from "clone" /* 1619 */;
import ServerContainer from "ServerContainer" /* 1621 */;
import DarkTheme from "DarkTheme" /* 1623 */;
import _mod1624 from "module_1624" /* 1624 */;
import _mod1625 from "module_1625" /* 1625 */;
import _mod1626 from "module_1626" /* 1626 */;
import _mod1627 from "module_1627" /* 1627 */;
import _mod1628 from "module_1628" /* 1628 */;

const require = globalThis.__r;

for (const key10013 in require("module_1508")) {
  arg5[key10013] = require("module_1508")[key10013];
  continue;
}
for (const key10017 in require("BaseNavigationContainer")) {
  arg5[key10017] = require("BaseNavigationContainer")[key10017];
  continue;
}

export const createStandardNavigationFactories = _mod1604.createStandardNavigationFactories;
export const createStaticNavigation = _mod1608.createStaticNavigation;
export const Link = _mod1618.Link;
export const LinkingContext = get_options.LinkingContext;
export const LocaleDirContext = _mod1617.LocaleDirContext;
export const NavigationContainer = _mod1609.NavigationContainer;
export const ServerContainer = ServerContainer.ServerContainer;
export const DarkTheme = DarkTheme.DarkTheme;
export const DefaultTheme = DefaultTheme.DefaultTheme;
export const UNSTABLE_UnhandledLinkingContext = _mod1624.UnhandledLinkingContext;
export const useLinkBuilder = _mod1605.useLinkBuilder;
export const useLinkProps = clone.useLinkProps;
export const useLinkTo = _mod1625.useLinkTo;
export const useLocale = _mod1626.useLocale;
export const useRoutePath = _mod1627.useRoutePath;
export const useScrollToTop = _mod1628.useScrollToTop;