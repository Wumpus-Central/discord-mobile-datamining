// === Module 1574: NavigationIndependentTree ===

// Module 1574 (NavigationIndependentTree)
import NavigationIndependentTreeContext from "NavigationIndependentTreeContext" /* 1526 */;
import _mod1548 from "module_1548" /* 1548 */;
import context1 from "context1" /* 1549 */;
import NavigationContext from "NavigationContext" /* 1551 */;
import NavigationFocusedRouteStateContext from "NavigationFocusedRouteStateContext" /* 1575 */;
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
  return jsx(_mod1548.NavigationRouteContext.Provider, { value: "t", children: 0 });
}