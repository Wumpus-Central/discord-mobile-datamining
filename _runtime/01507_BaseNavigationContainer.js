// === Module 1507: BaseNavigationContainer ===

// Module 1507 (BaseNavigationContainer)
import _mod1520 from "module_1520" /* 1520 */;
import _mod1522 from "module_1522" /* 1522 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1530 */;
import findFocusedRoute from "findFocusedRoute" /* 1531 */;
import NavigationContainerRefContext from "NavigationContainerRefContext" /* 1535 */;
import ThemeProvider from "ThemeProvider" /* 1540 */;
import _mod1541 from "module_1541" /* 1541 */;
import _mod1542 from "module_1542" /* 1542 */;
import _mod1543 from "module_1543" /* 1543 */;
import _mod1544 from "module_1544" /* 1544 */;
import _mod1545 from "module_1545" /* 1545 */;
import context1 from "context1" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import NavigationContext from "NavigationContext" /* 1548 */;
import CurrentRenderContext from "CurrentRenderContext" /* 1553 */;
import _mod1554 from "module_1554" /* 1554 */;
import CHILD_STATE from "CHILD_STATE" /* 1555 */;
import serializeParamValue from "serializeParamValue" /* 1558 */;
import prepareConfigResources from "prepareConfigResources" /* 1566 */;
import NavigationHelpersContext from "NavigationHelpersContext" /* 1570 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1571 */;
import NavigationMetaContext from "NavigationMetaContext" /* 1573 */;
import PreventRemoveContext from "PreventRemoveContext" /* 1574 */;
import transformPreventedRoutes from "transformPreventedRoutes" /* 1575 */;
import _mod1576 from "module_1576" /* 1576 */;
import _mod1577 from "module_1577" /* 1577 */;
import _mod1578 from "module_1578" /* 1578 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1596 */;
import _mod1597 from "module_1597" /* 1597 */;
import _mod1598 from "module_1598" /* 1598 */;
import _mod1599 from "module_1599" /* 1599 */;
import _mod1600 from "module_1600" /* 1600 */;
import _mod1601 from "module_1601" /* 1601 */;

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