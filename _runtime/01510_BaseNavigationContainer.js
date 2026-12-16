// _runtime/01510_BaseNavigationContainer.js
import _mod1523 from "metro/01523__.js";
import _mod1525 from "metro/01525__.js";
import NOT_INITIALIZED_ERROR from "01533_NOT_INITIALIZED_ERROR.js";
import findFocusedRoute from "01534_findFocusedRoute.js";
import NavigationContainerRefContext from "01538_NavigationContainerRefContext.js";
import ThemeProvider from "01543_ThemeProvider.js";
import _mod1544 from "metro/01544__.js";
import _mod1545 from "metro/01545__.js";
import _mod1546 from "metro/01546__.js";
import _mod1547 from "metro/01547__.js";
import _mod1548 from "metro/01548__.js";
import context1 from "01549_context1.js";
import _mod1550 from "metro/01550__.js";
import NavigationContext from "01551_NavigationContext.js";
import CurrentRenderContext from "01556_CurrentRenderContext.js";
import _mod1557 from "metro/01557__.js";
import CHILD_STATE from "01558_CHILD_STATE.js";
import serializeParamValue from "01561_serializeParamValue.js";
import prepareConfigResources from "01569_prepareConfigResources.js";
import NavigationHelpersContext from "01573_NavigationHelpersContext.js";
import NavigationIndependentTree from "01574_NavigationIndependentTree.js";
import NavigationMetaContext from "01576_NavigationMetaContext.js";
import PreventRemoveContext from "01577_PreventRemoveContext.js";
import transformPreventedRoutes from "01578_transformPreventedRoutes.js";
import _mod1579 from "metro/01579__.js";
import _mod1580 from "metro/01580__.js";
import _mod1581 from "metro/01581__.js";
import NavigationStateListenerProvider from "01599_NavigationStateListenerProvider.js";
import _mod1600 from "metro/01600__.js";
import _mod1601 from "metro/01601__.js";
import _mod1602 from "metro/01602__.js";
import _mod1603 from "metro/01603__.js";
import _mod1604 from "metro/01604__.js";

const require = globalThis.__r;

for (const key10013 in require("PrivateValueStore")) {
  arg5[key10013] = require("PrivateValueStore")[key10013];
  continue;
}
for (const key10017 in require("CommonActions")) {
  arg5[key10017] = require("CommonActions")[key10017];
  continue;
}

export const BaseNavigationContainer = _mod1523.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1545.createNavigatorFactory;
export const CurrentRenderContext = CurrentRenderContext.CurrentRenderContext;
export const findFocusedRoute = findFocusedRoute.findFocusedRoute;
export const getActionFromState = _mod1557.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = serializeParamValue.getPathFromState;
export const getStateFromPath = prepareConfigResources.getStateFromPath;
export const NavigationContainerRefContext = NavigationContainerRefContext.NavigationContainerRefContext;
export const NavigationContext = NavigationContext.NavigationContext;
export const NavigationHelpersContext = NavigationHelpersContext.NavigationHelpersContext;
export const NavigationIndependentTree = NavigationIndependentTree.NavigationIndependentTree;
export const NavigationMetaContext = NavigationMetaContext.NavigationMetaContext;
export const NavigationProvider = _mod1548.NavigationProvider;
export const NavigationRouteContext = _mod1548.NavigationRouteContext;
export const PreventRemoveContext = PreventRemoveContext.PreventRemoveContext;
export const PreventRemoveProvider = transformPreventedRoutes.PreventRemoveProvider;
export const createComponentForStaticNavigation = _mod1546.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1546.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1546.createScreenFactory;
export const ThemeContext = _mod1544.ThemeContext;
export const ThemeProvider = ThemeProvider.ThemeProvider;
export const useTheme = _mod1579.useTheme;
export const useFocusEffect = _mod1580.useFocusEffect;
export const useIsFocused = context1.useIsFocused;
export const useNavigation = _mod1550.useNavigation;
export const useNavigationBuilder = _mod1581.useNavigationBuilder;
export const useNavigationContainerRef = _mod1600.useNavigationContainerRef;
export const useNavigationIndependentTree = _mod1525.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1601.usePreventRemove;
export const usePreventRemoveContext = _mod1602.usePreventRemoveContext;
export const useRoute = _mod1547.useRoute;
export const useStateForPath = _mod1603.useStateForPath;
export const validatePathConfig = _mod1604.validatePathConfig;
