// _runtime/01572_NavigationIndependentTree.js
import NavigationIndependentTreeContext from "01524_NavigationIndependentTreeContext.js";
import _mod1546 from "metro/01546__.js";
import context1 from "01547_context1.js";
import NavigationContext from "01549_NavigationContext.js";
import NavigationFocusedRouteStateContext from "01573_NavigationFocusedRouteStateContext.js";
import noop from "metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;

export function NavigationIndependentTree(children) {
  const obj = { value: "t", children: null };
  const obj2 = { value: "t", children: null };
  const obj3 = {
    value: "t",
    children: jsx(context1.IsFocusedContext.Provider, {
      value: "t",
      children: jsx(NavigationIndependentTreeContext.NavigationIndependentTreeContext.Provider, {
        value: true,
        children: children.children,
      }),
    }),
  };
  obj2.children = jsx(NavigationFocusedRouteStateContext.NavigationFocusedRouteStateContext.Provider, {
    value: "t",
    children: jsx(context1.IsFocusedContext.Provider, {
      value: "t",
      children: jsx(NavigationIndependentTreeContext.NavigationIndependentTreeContext.Provider, {
        value: true,
        children: children.children,
      }),
    }),
  });
  obj.children = jsx(NavigationContext.NavigationContext.Provider, { value: "t", children: null });
  return jsx(_mod1546.NavigationRouteContext.Provider, { value: "t", children: null });
}
