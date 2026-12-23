// _runtime/01512_BaseNavigationContainer.js
import _mod1525 from "metro/01525__.js";
import _mod1527 from "metro/01527__.js";
import NOT_INITIALIZED_ERROR from "01535_NOT_INITIALIZED_ERROR.js";
import findFocusedRoute from "01536_findFocusedRoute.js";
import NavigationContainerRefContext from "01540_NavigationContainerRefContext.js";
import ThemeProvider from "01545_ThemeProvider.js";
import _mod1546 from "metro/01546__.js";
import _mod1547 from "metro/01547__.js";
import _mod1548 from "metro/01548__.js";
import _mod1549 from "metro/01549__.js";
import _mod1550 from "metro/01550__.js";
import context1 from "01551_context1.js";
import _mod1552 from "metro/01552__.js";
import NavigationContext from "01553_NavigationContext.js";
import CurrentRenderContext from "01558_CurrentRenderContext.js";
import _mod1559 from "metro/01559__.js";
import CHILD_STATE from "01560_CHILD_STATE.js";
import serializeParamValue from "01563_serializeParamValue.js";
import prepareConfigResources from "01571_prepareConfigResources.js";
import NavigationHelpersContext from "01575_NavigationHelpersContext.js";
import NavigationIndependentTree from "01576_NavigationIndependentTree.js";
import NavigationMetaContext from "01578_NavigationMetaContext.js";
import PreventRemoveContext from "01579_PreventRemoveContext.js";
import transformPreventedRoutes from "01580_transformPreventedRoutes.js";
import _mod1581 from "metro/01581__.js";
import _mod1582 from "metro/01582__.js";
import _mod1583 from "metro/01583__.js";
import NavigationStateListenerProvider from "01601_NavigationStateListenerProvider.js";
import _mod1602 from "metro/01602__.js";
import _mod1603 from "metro/01603__.js";
import _mod1604 from "metro/01604__.js";
import _mod1605 from "metro/01605__.js";
import _mod1606 from "metro/01606__.js";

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
