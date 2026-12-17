// === Module 1511: BaseNavigationContainer ===

// Module 1511 (BaseNavigationContainer)
import _mod1524 from "module_1524" /* 1524 */;
import _mod1526 from "module_1526" /* 1526 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1534 */;
import findFocusedRoute from "findFocusedRoute" /* 1535 */;
import NavigationContainerRefContext from "NavigationContainerRefContext" /* 1539 */;
import ThemeProvider from "ThemeProvider" /* 1544 */;
import _mod1545 from "module_1545" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import _mod1548 from "module_1548" /* 1548 */;
import _mod1549 from "module_1549" /* 1549 */;
import context1 from "context1" /* 1550 */;
import _mod1551 from "module_1551" /* 1551 */;
import NavigationContext from "NavigationContext" /* 1552 */;
import CurrentRenderContext from "CurrentRenderContext" /* 1557 */;
import _mod1558 from "module_1558" /* 1558 */;
import CHILD_STATE from "CHILD_STATE" /* 1559 */;
import serializeParamValue from "serializeParamValue" /* 1562 */;
import prepareConfigResources from "prepareConfigResources" /* 1570 */;
import NavigationHelpersContext from "NavigationHelpersContext" /* 1574 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1575 */;
import NavigationMetaContext from "NavigationMetaContext" /* 1577 */;
import PreventRemoveContext from "PreventRemoveContext" /* 1578 */;
import transformPreventedRoutes from "transformPreventedRoutes" /* 1579 */;
import _mod1580 from "module_1580" /* 1580 */;
import _mod1581 from "module_1581" /* 1581 */;
import _mod1582 from "module_1582" /* 1582 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1600 */;
import _mod1601 from "module_1601" /* 1601 */;
import _mod1602 from "module_1602" /* 1602 */;
import _mod1603 from "module_1603" /* 1603 */;
import _mod1604 from "module_1604" /* 1604 */;
import _mod1605 from "module_1605" /* 1605 */;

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