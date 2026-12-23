// === Module 1524: ? ===

// Module 1524
import nanoid from "nanoid" /* 1518 */;
import _mod1522 from "module_1522" /* 1522 */;

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1522.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}