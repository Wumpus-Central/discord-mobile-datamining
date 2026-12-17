// _runtime/metro/01523__.js
import nanoid from "../01517_nanoid.js";
import _mod1521 from "01521__.js";

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1521.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}
