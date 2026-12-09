// === Module 1509: BaseNavigationContainer ===

// Module 1509 (BaseNavigationContainer)
import _mod1522 from "module_1522" /* 1522 */;
import _mod1524 from "module_1524" /* 1524 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1532 */;
import findFocusedRoute from "findFocusedRoute" /* 1533 */;
import NavigationContainerRefContext from "NavigationContainerRefContext" /* 1537 */;
import ThemeProvider from "ThemeProvider" /* 1542 */;
import _mod1543 from "module_1543" /* 1543 */;
import _mod1544 from "module_1544" /* 1544 */;
import _mod1545 from "module_1545" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import context1 from "context1" /* 1548 */;
import _mod1549 from "module_1549" /* 1549 */;
import NavigationContext from "NavigationContext" /* 1550 */;
import CurrentRenderContext from "CurrentRenderContext" /* 1555 */;
import _mod1556 from "module_1556" /* 1556 */;
import CHILD_STATE from "CHILD_STATE" /* 1557 */;
import serializeParamValue from "serializeParamValue" /* 1560 */;
import prepareConfigResources from "prepareConfigResources" /* 1568 */;
import NavigationHelpersContext from "NavigationHelpersContext" /* 1572 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1573 */;
import NavigationMetaContext from "NavigationMetaContext" /* 1575 */;
import PreventRemoveContext from "PreventRemoveContext" /* 1576 */;
import transformPreventedRoutes from "transformPreventedRoutes" /* 1577 */;
import _mod1578 from "module_1578" /* 1578 */;
import _mod1579 from "module_1579" /* 1579 */;
import _mod1580 from "module_1580" /* 1580 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1598 */;
import _mod1599 from "module_1599" /* 1599 */;
import _mod1600 from "module_1600" /* 1600 */;
import _mod1601 from "module_1601" /* 1601 */;
import _mod1602 from "module_1602" /* 1602 */;
import _mod1603 from "module_1603" /* 1603 */;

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