// === Module 1519: ? ===

// Module 1519
import nanoid from "nanoid" /* 1513 */;
import _mod1517 from "module_1517" /* 1517 */;

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1517.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}