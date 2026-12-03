// _runtime/01571_NavigationIndependentTree.js
import NavigationIndependentTreeContext from "01523_NavigationIndependentTreeContext.js";
import _mod1545 from "metro/01545__.js";
import context1 from "01546_context1.js";
import NavigationContext from "01548_NavigationContext.js";
import NavigationFocusedRouteStateContext from "01572_NavigationFocusedRouteStateContext.js";
import noop from "metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;

export function NavigationIndependentTree(children) {
  const obj = { value: "t", children: 0 };
  const obj2 = { value: "t", children: 0 };
  const obj3 = { value: "t", children: 0 };
  const obj4 = {
    value: "t",
    children: jsx(NavigationIndependentTreeContext.NavigationIndependentTreeContext.Provider, {
      value: true,
      children: children.children,
    }),
  };
  obj3.children = jsx(context1.IsFocusedContext.Provider, {
    value: "t",
    children: jsx(NavigationIndependentTreeContext.NavigationIndependentTreeContext.Provider, {
      value: true,
      children: children.children,
    }),
  });
  obj2.children = jsx(NavigationFocusedRouteStateContext.NavigationFocusedRouteStateContext.Provider, {
    value: "t",
    children: 0,
  });
  obj.children = jsx(NavigationContext.NavigationContext.Provider, { value: "t", children: 0 });
  return jsx(_mod1545.NavigationRouteContext.Provider, { value: "t", children: 0 });
}
