// === Module 1512: BaseNavigationContainer ===

// Module 1512 (BaseNavigationContainer)
import _mod1525 from "module_1525" /* 1525 */;
import _mod1527 from "module_1527" /* 1527 */;
import NOT_INITIALIZED_ERROR from "NOT_INITIALIZED_ERROR" /* 1535 */;
import findFocusedRoute from "findFocusedRoute" /* 1536 */;
import NavigationContainerRefContext from "NavigationContainerRefContext" /* 1540 */;
import ThemeProvider from "ThemeProvider" /* 1545 */;
import _mod1546 from "module_1546" /* 1546 */;
import _mod1547 from "module_1547" /* 1547 */;
import _mod1548 from "module_1548" /* 1548 */;
import _mod1549 from "module_1549" /* 1549 */;
import _mod1550 from "module_1550" /* 1550 */;
import context1 from "context1" /* 1551 */;
import _mod1552 from "module_1552" /* 1552 */;
import NavigationContext from "NavigationContext" /* 1553 */;
import CurrentRenderContext from "CurrentRenderContext" /* 1558 */;
import _mod1559 from "module_1559" /* 1559 */;
import CHILD_STATE from "CHILD_STATE" /* 1560 */;
import serializeParamValue from "serializeParamValue" /* 1563 */;
import prepareConfigResources from "prepareConfigResources" /* 1571 */;
import NavigationHelpersContext from "NavigationHelpersContext" /* 1575 */;
import NavigationIndependentTree from "NavigationIndependentTree" /* 1576 */;
import NavigationMetaContext from "NavigationMetaContext" /* 1578 */;
import PreventRemoveContext from "PreventRemoveContext" /* 1579 */;
import transformPreventedRoutes from "transformPreventedRoutes" /* 1580 */;
import _mod1581 from "module_1581" /* 1581 */;
import _mod1582 from "module_1582" /* 1582 */;
import _mod1583 from "module_1583" /* 1583 */;
import NavigationStateListenerProvider from "NavigationStateListenerProvider" /* 1601 */;
import _mod1602 from "module_1602" /* 1602 */;
import _mod1603 from "module_1603" /* 1603 */;
import _mod1604 from "module_1604" /* 1604 */;
import _mod1605 from "module_1605" /* 1605 */;
import _mod1606 from "module_1606" /* 1606 */;

const require = globalThis.__r;

for (const key10013 in require("PrivateValueStore")) {
  arg5[key10013] = require("PrivateValueStore")[key10013];
  continue;
}
for (const key10017 in require("CommonActions")) {
  arg5[key10017] = require("CommonActions")[key10017];
  continue;
}

export const BaseNavigationContainer = _mod1525.BaseNavigationContainer;
export const createNavigationContainerRef = NOT_INITIALIZED_ERROR.createNavigationContainerRef;
export const createNavigatorFactory = _mod1547.createNavigatorFactory;
export const CurrentRenderContext = CurrentRenderContext.CurrentRenderContext;
export const findFocusedRoute = findFocusedRoute.findFocusedRoute;
export const getActionFromState = _mod1559.getActionFromState;
export const getFocusedRouteNameFromRoute = CHILD_STATE.getFocusedRouteNameFromRoute;
export const getPathFromState = serializeParamValue.getPathFromState;
export const getStateFromPath = prepareConfigResources.getStateFromPath;
export const NavigationContainerRefContext = NavigationContainerRefContext.NavigationContainerRefContext;
export const NavigationContext = NavigationContext.NavigationContext;
export const NavigationHelpersContext = NavigationHelpersContext.NavigationHelpersContext;
export const NavigationIndependentTree = NavigationIndependentTree.NavigationIndependentTree;
export const NavigationMetaContext = NavigationMetaContext.NavigationMetaContext;
export const NavigationProvider = _mod1550.NavigationProvider;
export const NavigationRouteContext = _mod1550.NavigationRouteContext;
export const PreventRemoveContext = PreventRemoveContext.PreventRemoveContext;
export const PreventRemoveProvider = transformPreventedRoutes.PreventRemoveProvider;
export const createComponentForStaticNavigation = _mod1548.createComponentForStaticNavigationDeprecated;
export const createPathConfigForStaticNavigation = _mod1548.createPathConfigForStaticNavigation;
export const createScreenFactory = _mod1548.createScreenFactory;
export const ThemeContext = _mod1546.ThemeContext;
export const ThemeProvider = ThemeProvider.ThemeProvider;
export const useTheme = _mod1581.useTheme;
export const useFocusEffect = _mod1582.useFocusEffect;
export const useIsFocused = context1.useIsFocused;
export const useNavigation = _mod1552.useNavigation;
export const useNavigationBuilder = _mod1583.useNavigationBuilder;
export const useNavigationContainerRef = _mod1602.useNavigationContainerRef;
export const useNavigationIndependentTree = _mod1527.useNavigationIndependentTree;
export const useNavigationState = NavigationStateListenerProvider.useNavigationState;
export const usePreventRemove = _mod1603.usePreventRemove;
export const usePreventRemoveContext = _mod1604.usePreventRemoveContext;
export const useRoute = _mod1549.useRoute;
export const useStateForPath = _mod1605.useStateForPath;
export const validatePathConfig = _mod1606.validatePathConfig;