// === Module 1568: NavigationIndependentTree ===

// Module 1568 (NavigationIndependentTree)
import NavigationIndependentTreeContext from "NavigationIndependentTreeContext" /* 1520 */;
import _mod1542 from "module_1542" /* 1542 */;
import context1 from "context1" /* 1543 */;
import NavigationContext from "NavigationContext" /* 1545 */;
import NavigationFocusedRouteStateContext from "NavigationFocusedRouteStateContext" /* 1569 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;

export function NavigationIndependentTree(children) {
  const obj = { value: "t", children: 0 };
  const obj2 = { value: "t", children: 0 };
  const obj3 = { value: "t", children: 0 };
  const obj4 = { value: "t", children: jsx(NavigationIndependentTreeContext.NavigationIndependentTreeContext.Provider, { value: true, children: children.children }) };
  obj3.children = jsx(context1.IsFocusedContext.Provider, { value: "t", children: jsx(NavigationIndependentTreeContext.NavigationIndependentTreeContext.Provider, { value: true, children: children.children }) });
  obj2.children = jsx(NavigationFocusedRouteStateContext.NavigationFocusedRouteStateContext.Provider, { value: "t", children: 0 });
  obj.children = jsx(NavigationContext.NavigationContext.Provider, { value: "t", children: 0 });
  return jsx(_mod1542.NavigationRouteContext.Provider, { value: "t", children: 0 });
}