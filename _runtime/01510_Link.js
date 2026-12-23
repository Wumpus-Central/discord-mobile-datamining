// === Module 1510: Link ===

// Module 1510 (Link)
import _mod1607 from "module_1607" /* 1607 */;
import _mod1608 from "module_1608" /* 1608 */;
import get_options from "get options" /* 1609 */;
import _mod1611 from "module_1611" /* 1611 */;
import _mod1612 from "module_1612" /* 1612 */;
import DefaultTheme from "DefaultTheme" /* 1613 */;
import _mod1620 from "module_1620" /* 1620 */;
import _mod1621 from "module_1621" /* 1621 */;
import clone from "clone" /* 1622 */;
import ServerContainer from "ServerContainer" /* 1624 */;
import DarkTheme from "DarkTheme" /* 1626 */;
import _mod1627 from "module_1627" /* 1627 */;
import _mod1628 from "module_1628" /* 1628 */;
import _mod1629 from "module_1629" /* 1629 */;
import _mod1630 from "module_1630" /* 1630 */;
import _mod1631 from "module_1631" /* 1631 */;

const require = globalThis.__r;

for (const key10013 in require("module_1511")) {
  arg5[key10013] = require("module_1511")[key10013];
  continue;
}
for (const key10017 in require("BaseNavigationContainer")) {
  arg5[key10017] = require("BaseNavigationContainer")[key10017];
  continue;
}

export const createStandardNavigationFactories = _mod1607.createStandardNavigationFactories;
export const createStaticNavigation = _mod1611.createStaticNavigation;
export const Link = _mod1621.Link;
export const LinkingContext = get_options.LinkingContext;
export const LocaleDirContext = _mod1620.LocaleDirContext;
export const NavigationContainer = _mod1612.NavigationContainer;
export const ServerContainer = ServerContainer.ServerContainer;
export const DarkTheme = DarkTheme.DarkTheme;
export const DefaultTheme = DefaultTheme.DefaultTheme;
export const UNSTABLE_UnhandledLinkingContext = _mod1627.UnhandledLinkingContext;
export const useLinkBuilder = _mod1608.useLinkBuilder;
export const useLinkProps = clone.useLinkProps;
export const useLinkTo = _mod1628.useLinkTo;
export const useLocale = _mod1629.useLocale;
export const useRoutePath = _mod1630.useRoutePath;
export const useScrollToTop = _mod1631.useScrollToTop;