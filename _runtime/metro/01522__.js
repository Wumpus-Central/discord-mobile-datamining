// === Module 1522: ? ===

// Module 1522
import nanoid from "nanoid" /* 1516 */;
import _mod1520 from "module_1520" /* 1520 */;

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1520.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}