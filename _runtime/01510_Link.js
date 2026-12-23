// _runtime/01510_Link.js
import _mod1607 from "metro/01607__.js";
import _mod1608 from "metro/01608__.js";
import get_options from "01609_get_options.js";
import _mod1611 from "metro/01611__.js";
import _mod1612 from "metro/01612__.js";
import DefaultTheme from "01613_DefaultTheme.js";
import _mod1620 from "metro/01620__.js";
import _mod1621 from "metro/01621__.js";
import clone from "01622_clone.js";
import ServerContainer from "01624_ServerContainer.js";
import DarkTheme from "01626_DarkTheme.js";
import _mod1627 from "metro/01627__.js";
import _mod1628 from "metro/01628__.js";
import _mod1629 from "metro/01629__.js";
import _mod1630 from "metro/01630__.js";
import _mod1631 from "metro/01631__.js";

const require = globalThis.__r;

for (const key10013 in require("metro/01511__.js")) {
  arg5[key10013] = require("metro/01511__.js")[key10013];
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
