// _runtime/01507_BaseNavigationContainer.js
import _mod1520 from "metro/01520__.js";
import _mod1522 from "metro/01522__.js";
import NOT_INITIALIZED_ERROR from "01530_NOT_INITIALIZED_ERROR.js";
import findFocusedRoute from "01531_findFocusedRoute.js";
import NavigationContainerRefContext from "01535_NavigationContainerRefContext.js";
import ThemeProvider from "01540_ThemeProvider.js";
import _mod1541 from "metro/01541__.js";
import _mod1542 from "metro/01542__.js";
import _mod1543 from "metro/01543__.js";
import _mod1544 from "metro/01544__.js";
import _mod1545 from "metro/01545__.js";
import context1 from "01546_context1.js";
import _mod1547 from "metro/01547__.js";
import NavigationContext from "01548_NavigationContext.js";
import CurrentRenderContext from "01553_CurrentRenderContext.js";
import _mod1554 from "metro/01554__.js";
import CHILD_STATE from "01555_CHILD_STATE.js";
import serializeParamValue from "01558_serializeParamValue.js";
import prepareConfigResources from "01566_prepareConfigResources.js";
import NavigationHelpersContext from "01570_NavigationHelpersContext.js";
import NavigationIndependentTree from "01571_NavigationIndependentTree.js";
import NavigationMetaContext from "01573_NavigationMetaContext.js";
import PreventRemoveContext from "01574_PreventRemoveContext.js";
import transformPreventedRoutes from "01575_transformPreventedRoutes.js";
import _mod1576 from "metro/01576__.js";
import _mod1577 from "metro/01577__.js";
import _mod1578 from "metro/01578__.js";
import NavigationStateListenerProvider from "01596_NavigationStateListenerProvider.js";
import _mod1597 from "metro/01597__.js";
import _mod1598 from "metro/01598__.js";
import _mod1599 from "metro/01599__.js";
import _mod1600 from "metro/01600__.js";
import _mod1601 from "metro/01601__.js";

const require = globalThis.__r;

for (const key10013 in require("PrivateValueStore")) {
  arg5[key10013] = require("PrivateValueStore")[key10013];
  continue;
}
for (const key10017 in require("CommonActions")) {
  arg5[key10017] = require("CommonActions")[key10017];
  continue;
}

export const BaseNavigationContainer = _mod1520.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1542.createNavigatorFactory;
export const CurrentRenderContext = CurrentRenderContext.CurrentRenderContext;
export const findFocusedRoute = findFocusedRoute.findFocusedRoute;
export const getActionFromState = _mod1554.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = serializeParamValue.getPathFromState;
export const getStateFromPath = prepareConfigResources.getStateFromPath;
export const NavigationContainerRefContext = NavigationContainerRefContext.NavigationContainerRefContext;
export const NavigationContext = NavigationContext.NavigationContext;
export const NavigationHelpersContext = NavigationHelpersContext.NavigationHelpersContext;
export const NavigationIndependentTree = NavigationIndependentTree.NavigationIndependentTree;
export const NavigationMetaContext = NavigationMetaContext.NavigationMetaContext;
export const NavigationProvider = _mod1545.NavigationProvider;
export const NavigationRouteContext = _mod1545.NavigationRouteContext;
export const PreventRemoveContext = PreventRemoveContext.PreventRemoveContext;
export const PreventRemoveProvider = transformPreventedRoutes.PreventRemoveProvider;
export const createComponentForStaticNavigation = _mod1543.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1543.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1543.createScreenFactory;
export const ThemeContext = _mod1541.ThemeContext;
export const ThemeProvider = ThemeProvider.ThemeProvider;
export const useTheme = _mod1576.useTheme;
export const useFocusEffect = _mod1577.useFocusEffect;
export const useIsFocused = context1.useIsFocused;
export const useNavigation = _mod1547.useNavigation;
export const useNavigationBuilder = _mod1578.useNavigationBuilder;
export const useNavigationContainerRef = _mod1597.useNavigationContainerRef;
export const useNavigationIndependentTree = _mod1522.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1598.usePreventRemove;
export const usePreventRemoveContext = _mod1599.usePreventRemoveContext;
export const useRoute = _mod1544.useRoute;
export const useStateForPath = _mod1600.useStateForPath;
export const validatePathConfig = _mod1601.validatePathConfig;
