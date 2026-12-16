// === Module 1508: Link ===

// Module 1508 (Link)
import _mod1605 from "module_1605" /* 1605 */;
import _mod1606 from "module_1606" /* 1606 */;
import get_options from "get options" /* 1607 */;
import _mod1609 from "module_1609" /* 1609 */;
import _mod1610 from "module_1610" /* 1610 */;
import DefaultTheme from "DefaultTheme" /* 1611 */;
import _mod1618 from "module_1618" /* 1618 */;
import _mod1619 from "module_1619" /* 1619 */;
import clone from "clone" /* 1620 */;
import ServerContainer from "ServerContainer" /* 1622 */;
import DarkTheme from "DarkTheme" /* 1624 */;
import _mod1625 from "module_1625" /* 1625 */;
import _mod1626 from "module_1626" /* 1626 */;
import _mod1627 from "module_1627" /* 1627 */;
import _mod1628 from "module_1628" /* 1628 */;
import _mod1629 from "module_1629" /* 1629 */;

const require = globalThis.__r;

for (const key10013 in require("module_1509")) {
  arg5[key10013] = require("module_1509")[key10013];
  continue;
}
for (const key10017 in require("BaseNavigationContainer")) {
  arg5[key10017] = require("BaseNavigationContainer")[key10017];
  continue;
}

export const createStandardNavigationFactories = _mod1605.createStandardNavigationFactories;
export const createStaticNavigation = _mod1609.createStaticNavigation;
export const Link = _mod1619.Link;
export const LinkingContext = get_options.LinkingContext;
export const LocaleDirContext = _mod1618.LocaleDirContext;
export const NavigationContainer = _mod1610.NavigationContainer;
export const ServerContainer = ServerContainer.ServerContainer;
export const DarkTheme = DarkTheme.DarkTheme;
export const DefaultTheme = DefaultTheme.DefaultTheme;
export const UNSTABLE_UnhandledLinkingContext = _mod1625.UnhandledLinkingContext;
export const useLinkBuilder = _mod1606.useLinkBuilder;
export const useLinkProps = clone.useLinkProps;
export const useLinkTo = _mod1626.useLinkTo;
export const useLocale = _mod1627.useLocale;
export const useRoutePath = _mod1628.useRoutePath;
export const useScrollToTop = _mod1629.useScrollToTop;