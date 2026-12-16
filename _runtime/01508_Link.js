// _runtime/01508_Link.js
import _mod1605 from "metro/01605__.js";
import _mod1606 from "metro/01606__.js";
import get_options from "01607_get_options.js";
import _mod1609 from "metro/01609__.js";
import _mod1610 from "metro/01610__.js";
import DefaultTheme from "01611_DefaultTheme.js";
import _mod1618 from "metro/01618__.js";
import _mod1619 from "metro/01619__.js";
import clone from "01620_clone.js";
import ServerContainer from "01622_ServerContainer.js";
import DarkTheme from "01624_DarkTheme.js";
import _mod1625 from "metro/01625__.js";
import _mod1626 from "metro/01626__.js";
import _mod1627 from "metro/01627__.js";
import _mod1628 from "metro/01628__.js";
import _mod1629 from "metro/01629__.js";

const require = globalThis.__r;

for (const key10013 in require("metro/01509__.js")) {
  arg5[key10013] = require("metro/01509__.js")[key10013];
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
