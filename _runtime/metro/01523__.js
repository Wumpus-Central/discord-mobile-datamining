// === Module 1523: ? ===

// Module 1523
import nanoid from "nanoid" /* 1517 */;
import _mod1521 from "module_1521" /* 1521 */;

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1521.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}