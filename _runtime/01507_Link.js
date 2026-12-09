// _runtime/01507_Link.js
import _mod1604 from "metro/01604__.js";
import _mod1605 from "metro/01605__.js";
import get_options from "01606_get_options.js";
import _mod1608 from "metro/01608__.js";
import _mod1609 from "metro/01609__.js";
import DefaultTheme from "01610_DefaultTheme.js";
import _mod1617 from "metro/01617__.js";
import _mod1618 from "metro/01618__.js";
import clone from "01619_clone.js";
import ServerContainer from "01621_ServerContainer.js";
import DarkTheme from "01623_DarkTheme.js";
import _mod1624 from "metro/01624__.js";
import _mod1625 from "metro/01625__.js";
import _mod1626 from "metro/01626__.js";
import _mod1627 from "metro/01627__.js";
import _mod1628 from "metro/01628__.js";

const require = globalThis.__r;

for (const key10013 in require("metro/01508__.js")) {
  arg5[key10013] = require("metro/01508__.js")[key10013];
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
