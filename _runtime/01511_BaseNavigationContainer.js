// _runtime/01511_BaseNavigationContainer.js
import _mod1524 from "metro/01524__.js";
import _mod1526 from "metro/01526__.js";
import NOT_INITIALIZED_ERROR from "01534_NOT_INITIALIZED_ERROR.js";
import findFocusedRoute from "01535_findFocusedRoute.js";
import NavigationContainerRefContext from "01539_NavigationContainerRefContext.js";
import ThemeProvider from "01544_ThemeProvider.js";
import _mod1545 from "metro/01545__.js";
import _mod1546 from "metro/01546__.js";
import _mod1547 from "metro/01547__.js";
import _mod1548 from "metro/01548__.js";
import _mod1549 from "metro/01549__.js";
import context1 from "01550_context1.js";
import _mod1551 from "metro/01551__.js";
import NavigationContext from "01552_NavigationContext.js";
import CurrentRenderContext from "01557_CurrentRenderContext.js";
import _mod1558 from "metro/01558__.js";
import CHILD_STATE from "01559_CHILD_STATE.js";
import serializeParamValue from "01562_serializeParamValue.js";
import prepareConfigResources from "01570_prepareConfigResources.js";
import NavigationHelpersContext from "01574_NavigationHelpersContext.js";
import NavigationIndependentTree from "01575_NavigationIndependentTree.js";
import NavigationMetaContext from "01577_NavigationMetaContext.js";
import PreventRemoveContext from "01578_PreventRemoveContext.js";
import transformPreventedRoutes from "01579_transformPreventedRoutes.js";
import _mod1580 from "metro/01580__.js";
import _mod1581 from "metro/01581__.js";
import _mod1582 from "metro/01582__.js";
import NavigationStateListenerProvider from "01600_NavigationStateListenerProvider.js";
import _mod1601 from "metro/01601__.js";
import _mod1602 from "metro/01602__.js";
import _mod1603 from "metro/01603__.js";
import _mod1604 from "metro/01604__.js";
import _mod1605 from "metro/01605__.js";

const require = globalThis.__r;

for (const key10013 in require("PrivateValueStore")) {
  arg5[key10013] = require("PrivateValueStore")[key10013];
  continue;
}
for (const key10017 in require("CommonActions")) {
  arg5[key10017] = require("CommonActions")[key10017];
  continue;
}

export const BaseNavigationContainer = _mod1524.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1546.createNavigatorFactory;
export const CurrentRenderContext = CurrentRenderContext.CurrentRenderContext;
export const findFocusedRoute = findFocusedRoute.findFocusedRoute;
export const getActionFromState = _mod1558.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = serializeParamValue.getPathFromState;
export const getStateFromPath = prepareConfigResources.getStateFromPath;
export const NavigationContainerRefContext = NavigationContainerRefContext.NavigationContainerRefContext;
export const NavigationContext = NavigationContext.NavigationContext;
export const NavigationHelpersContext = NavigationHelpersContext.NavigationHelpersContext;
export const NavigationIndependentTree = NavigationIndependentTree.NavigationIndependentTree;
export const NavigationMetaContext = NavigationMetaContext.NavigationMetaContext;
export const NavigationProvider = _mod1549.NavigationProvider;
export const NavigationRouteContext = _mod1549.NavigationRouteContext;
export const PreventRemoveContext = PreventRemoveContext.PreventRemoveContext;
export const PreventRemoveProvider = transformPreventedRoutes.PreventRemoveProvider;
export const createComponentForStaticNavigation = _mod1547.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1547.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1547.createScreenFactory;
export const ThemeContext = _mod1545.ThemeContext;
export const ThemeProvider = ThemeProvider.ThemeProvider;
export const useTheme = _mod1580.useTheme;
export const useFocusEffect = _mod1581.useFocusEffect;
export const useIsFocused = context1.useIsFocused;
export const useNavigation = _mod1551.useNavigation;
export const useNavigationBuilder = _mod1582.useNavigationBuilder;
export const useNavigationContainerRef = _mod1601.useNavigationContainerRef;
export const useNavigationIndependentTree = _mod1526.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1602.usePreventRemove;
export const usePreventRemoveContext = _mod1603.usePreventRemoveContext;
export const useRoute = _mod1548.useRoute;
export const useStateForPath = _mod1604.useStateForPath;
export const validatePathConfig = _mod1605.validatePathConfig;
