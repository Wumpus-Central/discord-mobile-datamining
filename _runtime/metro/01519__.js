// _runtime/metro/01519__.js
import nanoid from "../01513_nanoid.js";
import _mod1517 from "01517__.js";

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1517.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}
