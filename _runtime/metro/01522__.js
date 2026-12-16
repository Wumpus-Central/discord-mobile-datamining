// _runtime/metro/01522__.js
import nanoid from "../01516_nanoid.js";
import _mod1520 from "01520__.js";

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1520.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}
