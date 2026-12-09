// _runtime/metro/01521__.js
import nanoid from "../01515_nanoid.js";
import _mod1519 from "01519__.js";

require = arg1;
const dependencyMap = arg6;

export function createRouteFromAction(routeParamList) {
  const action = routeParamList.action;
  const name = action.payload.name;
  const obj = { key: "" + name + "-" + nanoid.nanoid(), name, params: null };
  obj.params = _mod1519.createParamsFromAction({ action, routeParamList: routeParamList.routeParamList });
  return obj;
}
