// _runtime/01509_BaseNavigationContainer.js
import _mod1522 from "metro/01522__.js";
import _mod1524 from "metro/01524__.js";
import NOT_INITIALIZED_ERROR from "01532_NOT_INITIALIZED_ERROR.js";
import findFocusedRoute from "01533_findFocusedRoute.js";
import NavigationContainerRefContext from "01537_NavigationContainerRefContext.js";
import ThemeProvider from "01542_ThemeProvider.js";
import _mod1543 from "metro/01543__.js";
import _mod1544 from "metro/01544__.js";
import _mod1545 from "metro/01545__.js";
import _mod1546 from "metro/01546__.js";
import _mod1547 from "metro/01547__.js";
import context1 from "01548_context1.js";
import _mod1549 from "metro/01549__.js";
import NavigationContext from "01550_NavigationContext.js";
import CurrentRenderContext from "01555_CurrentRenderContext.js";
import _mod1556 from "metro/01556__.js";
import CHILD_STATE from "01557_CHILD_STATE.js";
import serializeParamValue from "01560_serializeParamValue.js";
import prepareConfigResources from "01568_prepareConfigResources.js";
import NavigationHelpersContext from "01572_NavigationHelpersContext.js";
import NavigationIndependentTree from "01573_NavigationIndependentTree.js";
import NavigationMetaContext from "01575_NavigationMetaContext.js";
import PreventRemoveContext from "01576_PreventRemoveContext.js";
import transformPreventedRoutes from "01577_transformPreventedRoutes.js";
import _mod1578 from "metro/01578__.js";
import _mod1579 from "metro/01579__.js";
import _mod1580 from "metro/01580__.js";
import NavigationStateListenerProvider from "01598_NavigationStateListenerProvider.js";
import _mod1599 from "metro/01599__.js";
import _mod1600 from "metro/01600__.js";
import _mod1601 from "metro/01601__.js";
import _mod1602 from "metro/01602__.js";
import _mod1603 from "metro/01603__.js";

const require = globalThis.__r;

for (const key10013 in require("PrivateValueStore")) {
  arg5[key10013] = require("PrivateValueStore")[key10013];
  continue;
}
for (const key10017 in require("CommonActions")) {
  arg5[key10017] = require("CommonActions")[key10017];
  continue;
}

export const BaseNavigationContainer = _mod1522.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1544.createNavigatorFactory;
export const CurrentRenderContext = CurrentRenderContext.CurrentRenderContext;
export const findFocusedRoute = findFocusedRoute.findFocusedRoute;
export const getActionFromState = _mod1556.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = serializeParamValue.getPathFromState;
export const getStateFromPath = prepareConfigResources.getStateFromPath;
export const NavigationContainerRefContext = NavigationContainerRefContext.NavigationContainerRefContext;
export const NavigationContext = NavigationContext.NavigationContext;
export const NavigationHelpersContext = NavigationHelpersContext.NavigationHelpersContext;
export const NavigationIndependentTree = NavigationIndependentTree.NavigationIndependentTree;
export const NavigationMetaContext = NavigationMetaContext.NavigationMetaContext;
export const NavigationProvider = _mod1547.NavigationProvider;
export const NavigationRouteContext = _mod1547.NavigationRouteContext;
export const PreventRemoveContext = PreventRemoveContext.PreventRemoveContext;
export const PreventRemoveProvider = transformPreventedRoutes.PreventRemoveProvider;
export const createComponentForStaticNavigation = _mod1545.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1545.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1545.createScreenFactory;
export const ThemeContext = _mod1543.ThemeContext;
export const ThemeProvider = ThemeProvider.ThemeProvider;
export const useTheme = _mod1578.useTheme;
export const useFocusEffect = _mod1579.useFocusEffect;
export const useIsFocused = context1.useIsFocused;
export const useNavigation = _mod1549.useNavigation;
export const useNavigationBuilder = _mod1580.useNavigationBuilder;
export const useNavigationContainerRef = _mod1599.useNavigationContainerRef;
export const useNavigationIndependentTree = _mod1524.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1600.usePreventRemove;
export const usePreventRemoveContext = _mod1601.usePreventRemoveContext;
export const useRoute = _mod1546.useRoute;
export const useStateForPath = _mod1602.useStateForPath;
export const validatePathConfig = _mod1603.validatePathConfig;
