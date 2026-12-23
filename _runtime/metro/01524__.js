// _runtime/metro/01524__.js
import nanoid from "../01518_nanoid.js";
import _mod1522 from "01522__.js";

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1522.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}
