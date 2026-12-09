// === Module 1521: ? ===

// Module 1521
import nanoid from "nanoid" /* 1515 */;
import _mod1519 from "module_1519" /* 1519 */;

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1519.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}