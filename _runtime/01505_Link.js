// _runtime/01505_Link.js
import _mod1602 from "metro/01602__.js";
import _mod1603 from "metro/01603__.js";
import get_options from "01604_get_options.js";
import _mod1606 from "metro/01606__.js";
import _mod1607 from "metro/01607__.js";
import DefaultTheme from "01608_DefaultTheme.js";
import _mod1615 from "metro/01615__.js";
import _mod1616 from "metro/01616__.js";
import clone from "01617_clone.js";
import ServerContainer from "01619_ServerContainer.js";
import DarkTheme from "01621_DarkTheme.js";
import _mod1622 from "metro/01622__.js";
import _mod1623 from "metro/01623__.js";
import _mod1624 from "metro/01624__.js";
import _mod1625 from "metro/01625__.js";
import _mod1626 from "metro/01626__.js";

const require = globalThis.__r;

for (const key10013 in require("metro/01506__.js")) {
  arg5[key10013] = require("metro/01506__.js")[key10013];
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
