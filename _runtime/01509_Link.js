// _runtime/01509_Link.js
import _mod1606 from "metro/01606__.js";
import _mod1607 from "metro/01607__.js";
import get_options from "01608_get_options.js";
import _mod1610 from "metro/01610__.js";
import _mod1611 from "metro/01611__.js";
import DefaultTheme from "01612_DefaultTheme.js";
import _mod1619 from "metro/01619__.js";
import _mod1620 from "metro/01620__.js";
import clone from "01621_clone.js";
import ServerContainer from "01623_ServerContainer.js";
import DarkTheme from "01625_DarkTheme.js";
import _mod1626 from "metro/01626__.js";
import _mod1627 from "metro/01627__.js";
import _mod1628 from "metro/01628__.js";
import _mod1629 from "metro/01629__.js";
import _mod1630 from "metro/01630__.js";

const require = globalThis.__r;

for (const key10013 in require("metro/01510__.js")) {
  arg5[key10013] = require("metro/01510__.js")[key10013];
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
