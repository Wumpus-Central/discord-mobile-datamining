// === Module 1510: BaseNavigationContainer ===

// Module 1510 (BaseNavigationContainer)
import _mod1523 from "module_1523" /* 1523 */;
import _mod1525 from "module_1525" /* 1525 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1533 */;
import findFocusedRoute from "findFocusedRoute" /* 1534 */;
import NavigationContainerRefContext from "NavigationContainerRefContext" /* 1538 */;
import ThemeProvider from "ThemeProvider" /* 1543 */;
import _mod1544 from "module_1544" /* 1544 */;
import _mod1545 from "module_1545" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import _mod1548 from "module_1548" /* 1548 */;
import context1 from "context1" /* 1549 */;
import _mod1550 from "module_1550" /* 1550 */;
import NavigationContext from "NavigationContext" /* 1551 */;
import CurrentRenderContext from "CurrentRenderContext" /* 1556 */;
import _mod1557 from "module_1557" /* 1557 */;
import CHILD_STATE from "CHILD_STATE" /* 1558 */;
import serializeParamValue from "serializeParamValue" /* 1561 */;
import prepareConfigResources from "prepareConfigResources" /* 1569 */;
import NavigationHelpersContext from "NavigationHelpersContext" /* 1573 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1574 */;
import NavigationMetaContext from "NavigationMetaContext" /* 1576 */;
import PreventRemoveContext from "PreventRemoveContext" /* 1577 */;
import transformPreventedRoutes from "transformPreventedRoutes" /* 1578 */;
import _mod1579 from "module_1579" /* 1579 */;
import _mod1580 from "module_1580" /* 1580 */;
import _mod1581 from "module_1581" /* 1581 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1599 */;
import _mod1600 from "module_1600" /* 1600 */;
import _mod1601 from "module_1601" /* 1601 */;
import _mod1602 from "module_1602" /* 1602 */;
import _mod1603 from "module_1603" /* 1603 */;
import _mod1604 from "module_1604" /* 1604 */;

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